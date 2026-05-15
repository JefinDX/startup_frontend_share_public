import { HashRouter as Router, Routes, Route, } from "react-router-dom";
import LoginPage4 from "./pages/User/Login/LoginPage4";
import { Capacitor } from "@capacitor/core";
import { LoginNativePage } from "./pages/User/Login/LoginNativePage";
import PartnerHomePage from "./pages/Partner/PartnerHomePage";
// import PartnerAdminDashboardPage from "./pages/Partner/Admin/DashboardPage";
// import PartnerAdminLayout from "./layouts/PartnerAdminLayout";
// import CustomersPage from "./pages/Partner/Admin/CustomersPage";
// import TransactionsPage from "./pages/Partner/Admin/TransactionsPage";
// import RewardsConfigPage from "./pages/Partner/Admin/RewardsConfigPage";
// import CampaignsPage from "./pages/Partner/Admin/CampaignsPage";
// import TiersPage from "./pages/Partner/Admin/TiersPage";
// import BranchesPage from "./pages/Partner/Admin/BranchesPage";
// import StaffPage from "./pages/Partner/Admin/StaffPage";
// import AnalyticsPage from "./pages/Partner/Admin/AnalyticsPage";
// import CommunicationsPage from "./pages/Partner/Admin/CommunicationsPage";
// import InsightsPage from "./pages/Partner/Admin/InsightsPage";
// import AddOnsPage from "./pages/Partner/Admin/AddOnsPage";
// import BillingPage from "./pages/Partner/Admin/BillingPage";
// import SettingsPage from "./pages/Partner/Admin/SettingsPage";
// import AdminDashboardPage from "./pages/Partner/Admin/DashboardPage";
import { Toaster } from "./components/ui/toaster";
import AuthPartner from "./auth/AuthPartner";
import { useBackButtonExitMessage } from "./hooks/useBackButtonExitMessage";

export default function App() {
  useBackButtonExitMessage();

  return (
    <>
      <Router>
        <Routes>

          <Route path="/">
            <Route index element={
              <AuthPartner>
                <PartnerHomePage />
              </AuthPartner>
            } />
            {/* <Route path="admin" element={<PartnerAdminLayout />}>
              <Route index element={<PartnerAdminDashboardPage />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="customers" element={<CustomersPage />} />
              <Route path="transactions" element={<TransactionsPage />} />
              <Route path="rewards" element={<RewardsConfigPage />} />
              <Route path="campaigns" element={<CampaignsPage />} />
              <Route path="tiers" element={<TiersPage />} />
              <Route path="branches" element={<BranchesPage />} />
              <Route path="staff" element={<StaffPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="communications" element={<CommunicationsPage />} />
              <Route path="insights" element={<InsightsPage />} />
              <Route path="addons" element={<AddOnsPage />} />
              <Route path="billing" element={<BillingPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route> */}
          </Route>

          {Capacitor.isNativePlatform() ? (
            <Route path="/login" element={<LoginNativePage />} />
          ) : (
            <Route path="/login" element={<LoginPage4 />} />
          )}

        </Routes>
      </Router>
      <Toaster />
    </>
  );
}
