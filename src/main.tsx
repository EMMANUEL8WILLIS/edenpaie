
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Import des pages
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import GammesPage from "./pages/GammesPage";
import LogicielsPage from "./pages/LogicielsPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import SettingsPage from "./pages/settings/SettingsPage";
import VariablesPage from "./pages/variables/VariablesPage";
import PlansPage from "./pages/plans/PlansPage";
import CumulsPage from "./pages/cumuls/CumulsPage";
import CongesPage from "./pages/conges/CongesPage";
import EmployeesPage from "./pages/employees/EmployeesPage";
import EmployeeDetailPage from "./pages/employees/EmployeeDetailPage";
import BulletinsPage from "./pages/bulletins/BulletinsPage";
import PayslipDetailPage from "./pages/bulletins/PayslipDetailPage";
import GrandLivrePage from "./pages/grand-livre/GrandLivrePage";
import JournalPaiePage from "./pages/journal/JournalPaiePage";
import NotFound from "./pages/NotFound";
import Homepage from "./pages/Homepage";
