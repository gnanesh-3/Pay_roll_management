const Attendance = require("../models/Attendance");

exports.markAttendance = async (req, res) => {
  try {
    const { employeeCode, date, status, hoursWorked } = req.body;

    const attendance = await Attendance.create({
      employeeCode,
      date,
      status,
      hoursWorked,
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
