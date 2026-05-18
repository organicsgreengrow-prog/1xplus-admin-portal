import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import ManageLabs from "./pages/ManageLabs";
import Announcements from "./pages/Announcements";
import SoftwareUpdates from "./pages/SoftwareUpdates";
import Branding from "./pages/Branding";
import Settings from "./pages/Settings";
import ManageApprovals from "./pages/ManageApprovals";

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<MainLayout />}
        >

          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="labs"
            element={<ManageLabs />}
          />

          <Route
            path="announcements"
            element={<Announcements />}
          />

          <Route
  path="software-updates"
  element={<SoftwareUpdates />}
/>

          <Route
            path="branding"
            element={<Branding />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

          <Route
  path="manage-approvals"
  element={<ManageApprovals />}
/>

        </Route>

      </Routes>

    </BrowserRouter>

  );

}