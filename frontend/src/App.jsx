import { useState } from "react";
import Navbar from "./components/layout/Navbar.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import LiveRadar from "./pages/LiveRadar.jsx";
import Alerts from "./pages/Alerts.jsx";
import Analytics from "./pages/Analytics.jsx";
import Settings from "./pages/Settings.jsx";

const PAGES = {
  dashboard: Dashboard,
  radar: LiveRadar,
  alerts: Alerts,
  analytics: Analytics,
  settings: Settings,
};

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const Page = PAGES[activePage] || Dashboard;

  return (
    <div className="appShell">
      <div className="ambientLayer" aria-hidden="true" />
      <Navbar />
      <div className="appBody">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
        <Page />
      </div>
    </div>
  );
}
