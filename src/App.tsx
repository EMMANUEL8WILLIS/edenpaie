
import { Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import DashboardPage from "./pages/dashboard/DashboardPage";
import EmployeesPage from "./pages/employees/EmployeesPage";
import EmployeeDetailPage from "./pages/employees/EmployeeDetailPage";
import PlansPage from "./pages/plans/PlansPage";
import ProfilsPage from "./pages/profils/ProfilsPage";
import SettingsPage from "./pages/settings/SettingsPage";
import VariablesPage from "./pages/variables/VariablesPage";
import RubriquesPage from "./pages/rubriques/RubriquesPage";
import BulletinsPage from "./pages/bulletins/BulletinsPage";
import PayslipDetailPage from "./pages/bulletins/PayslipDetailPage";
import Homepage from "./pages/Homepage";
import DemoPage from "./pages/DemoPage";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route
          path="/dashboard"
          element={
            <AppLayout>
              <DashboardPage />
            </AppLayout>
          }
        />
        <Route
          path="/employees"
          element={
            <AppLayout>
              <EmployeesPage />
            </AppLayout>
          }
        />
        <Route
          path="/employees/:id"
          element={
            <AppLayout>
              <EmployeeDetailPage />
            </AppLayout>
          }
        />
        <Route
          path="/bulletins"
          element={
            <AppLayout>
              <BulletinsPage />
            </AppLayout>
          }
        />
        <Route
          path="/bulletins/:id"
          element={
            <AppLayout>
              <PayslipDetailPage />
            </AppLayout>
          }
        />
        <Route
          path="/plans"
          element={
            <AppLayout>
              <PlansPage />
            </AppLayout>
          }
        />
        <Route
          path="/profils"
          element={
            <AppLayout>
              <ProfilsPage />
            </AppLayout>
          }
        />
        <Route
          path="/variables"
          element={
            <AppLayout>
              <VariablesPage />
            </AppLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <AppLayout>
              <SettingsPage />
            </AppLayout>
          }
        />
        <Route
          path="/rubriques"
          element={
            <AppLayout>
              <RubriquesPage />
            </AppLayout>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
