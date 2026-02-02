import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Login from "./pages/Login";
import RegisterOrg from "./pages/RegisterOrg";
import VerifyOrgPage from "./pages/VerifyOrgPage";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

// Module 1 Pages
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import AddEmployee from "./pages/AddEmployee";
import Payroll from "./pages/Payroll";

// Module 2 Pages
import TaxSlab from "./pages/TaxSlab";
import StatutoryConfig from "./pages/StatutoryConfig";
import RunPayroll from "./pages/RunPayroll";

// Module 3 Pages
import PayrollProfileForm from "./pages/PayrollProfileForm";
import PayrollProfileList from "./pages/PayrollProfileList";
import PayrollProfileView from "./pages/PayrollProfileView";
import PayrollProfileEdit from "./pages/PayrollProfileEdit";

// Module 4 Pages
import SalaryTemplateList from "./pages/salary/SalaryTemplateList";
import SalaryTemplateForm from "./pages/salary/SalaryTemplateForm";
import SalaryTemplateEdit from "./pages/SalaryTemplateEdit";
import SalaryPreview from "./pages/salary/SalaryPreview";
import AssignTemplate from "./pages/salary/AssignTemplate";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />

        <Routes>
          {/* ========== PUBLIC ROUTES ========== */}
          <Route path="/login" element={<Login />} />
          <Route path="/register-org" element={<RegisterOrg />} />
          <Route path="/verify-org/:status" element={<VerifyOrgPage />} />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* ========== PROTECTED ROUTES ========== */}
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            {/* MODULE 1 */}
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/users" element={<UserManagement />} />

            <Route path="/add-employee" element={<AddEmployee />} />

            <Route path="/payroll" element={<Payroll />} />

            {/* MODULE 2 */}
            <Route path="/run-payroll" element={<RunPayroll />} />
            
            <Route path="/tax-slab" element={<TaxSlab />} />

            <Route path="/statutory" element={<StatutoryConfig />} />


            {/* MODULE 3 */}
            <Route path="/payroll-profile/create" element={<PayrollProfileForm />} />

            <Route path="/payroll-profiles" element={<PayrollProfileList />} />

            <Route
              path="/payroll-profile/:employeeCode"
              element={<PayrollProfileView />}
            />

            <Route
              path="/payroll-profile/edit/:employeeCode"
              element={<PayrollProfileEdit />}
            />

            {/* MODULE 4 */}
            <Route path="/salary-template" element={<SalaryTemplateList />} />

            <Route path="/salary-template/new" element={<SalaryTemplateForm />} />

            <Route
              path="/salary-template/edit/:id"
              element={<SalaryTemplateEdit />}
            />

            <Route
              path="/salary-preview/:id"
              element={<SalaryPreview />}
            />

            <Route
              path="/assign-template/:id"
              element={<AssignTemplate />}
            />
          </Route>

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
