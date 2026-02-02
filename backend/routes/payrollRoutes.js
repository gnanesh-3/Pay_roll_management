const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const checkPermission = require("../middleware/permission");
const payrollController = require("../controllers/payrollController");

router.post("/run", auth, calculatePayroll);

router.post(
  "/run",
  auth,
  checkPermission("run_payroll"),
  payrollController.runPayroll
);

router.get(
  "/history",
  auth,
  payrollController.getPayrollHistory
);

router.get(
  "/download/:id",
  auth,
  payrollController.downloadPayslip
);

router.get(
  "/export",
  auth,
  checkPermission("view_reports"),
  payrollController.exportPayrollHistory
);

module.exports = router;
