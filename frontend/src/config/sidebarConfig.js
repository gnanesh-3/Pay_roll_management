export const sidebarItems = {
  SUPER_ADMIN: [
    { path: "/dashboard", label: "Dashboard", icon: "MdDashboard" },
    { path: "/users", label: "Employees", icon: "MdPeople" },
    { path: "/add-employee", label: "Add Employee", icon: "MdPersonAdd" },
    { path: "/payroll-profiles", label: "Payroll Profiles", icon: "MdListAlt" }, // <-- Module-3
    { path: "/tax-slab", label: "Tax Slab", icon: "MdPayments" },
    { path: "/statutory", label: "Statutory Config", icon: "MdGavel" },
    { path: "/run-payroll", label: "Run Payroll", icon: "MdAttachMoney" },
    { path: "/salary-template", label: "Salary Templates", icon: "MdCalculate" }
  ],

  HR_ADMIN: [
    { path: "/dashboard", label: "Dashboard", icon: "MdDashboard" },
    { path: "/payroll-profiles", label: "Payroll Profiles", icon: "MdListAlt" }, // <-- Module-3
    { path: "/run-payroll", label: "Run Payroll", icon: "MdAttachMoney" },
    { path: "/salary-template", label: "Salary Templates", icon: "MdCalculate" }
  ],
  EMPLOYEE: [
    { path: "/dashboard", label: "Dashboard", icon: "MdDashboard" },
    { path: "/payroll-history", label: "Payroll History", icon: "MdHistory" }
  ]
};
