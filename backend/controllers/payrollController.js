const PayrollProfile = require("../models/PayrollProfile");
const StatutoryConfig = require("../models/StatutoryConfig");
const TaxSlab = require("../models/TaxSlab");
const Payroll = require("../models/Payroll");

const { getAttendance, calculateLOP } = require("../services/attendanceService");
const { calculateOvertime } = require("../services/overtimeService");

exports.calculatePayroll = async (req, res) => {
  try {
    const { employeeCode, country, state, startDate, endDate } = req.body;

    /* ===============================
       1️⃣ FETCH PAYROLL PROFILE (Module 3)
    =============================== */
    const profile = await PayrollProfile.findOne({ employeeCode });
    if (!profile) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    const { basic, hra, allowances } = profile.salaryStructure;

    /* ===============================
       2️⃣ BASE SALARY CALCULATIONS
    =============================== */
    const dailySalary = basic / 30;
    const hourlyRate = dailySalary / 8;

    /* ===============================
       3️⃣ MODULE 5: ATTENDANCE + LOP
    =============================== */
    const attendanceRecords = await getAttendance(
      employeeCode,
      startDate,
      endDate
    );

    const lopData = await calculateLOP(
      employeeCode,
      attendanceRecords,
      startDate,
      endDate,
      dailySalary
    );

    /* ===============================
       4️⃣ MODULE 5: OVERTIME
    =============================== */
    const overtimeData = calculateOvertime(
      attendanceRecords,
      hourlyRate
    );

    /* ===============================
       5️⃣ GROSS SALARY
    =============================== */
    const grossSalary =
      basic +
      hra +
      allowances +
      overtimeData.overtimePay -
      lopData.lopAmount;

    /* ===============================
       6️⃣ MODULE 4: STATUTORY DEDUCTIONS
    =============================== */
    const statutory = await StatutoryConfig.findOne({ country, state });

    const pf = statutory ? (basic * statutory.pfPercentage) / 100 : 0;
    const esi = statutory ? (grossSalary * statutory.esiPercentage) / 100 : 0;
    const professionalTax = statutory ? statutory.professionalTax : 0;

    /* ===============================
       7️⃣ MODULE 4: TAX CALCULATION
    =============================== */
    const slab = await TaxSlab.findOne({
      country,
      state,
      minIncome: { $lte: grossSalary },
      maxIncome: { $gte: grossSalary },
    });

    const tax = slab
      ? (grossSalary * slab.taxPercentage) / 100
      : 0;

    /* ===============================
       8️⃣ NET SALARY
    =============================== */
    const netSalary =
      grossSalary - (pf + esi + professionalTax + tax);

    /* ===============================
       9️⃣ SAVE PAYROLL (Module 6 ready)
    =============================== */
    const payroll = await Payroll.create({
      employeeCode,
      periodStart: startDate,
      periodEnd: endDate,
      basic,
      hra,
      allowances,
      overtimeHours: overtimeData.overtimeHours,
      overtimePay: overtimeData.overtimePay,
      lopDays: lopData.lopDays,
      lopAmount: lopData.lopAmount,
      grossSalary: Number(grossSalary.toFixed(2)),
      pf: Number(pf.toFixed(2)),
      esi: Number(esi.toFixed(2)),
      professionalTax,
      tax: Number(tax.toFixed(2)),
      netSalary: Number(netSalary.toFixed(2)),
    });

    return res.status(201).json({
      message: "Payroll calculated successfully",
      payroll,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};
