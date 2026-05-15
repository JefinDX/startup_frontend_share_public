import { HashRouter as Router, Routes, Route } from "react-router-dom";
import AdminPage from "./pages/Admin/Home";
import LoginPage4 from "./pages/User/Login/LoginPage4";
import AdminPayoutRequests from "./pages/Admin/PayoutReview";
import { Capacitor } from "@capacitor/core";
// import { LoginNativePage } from "./pages/User/Login/LoginNativePage";
import AdminPageLayout from "./layouts/AdminPageLayout";
import AdminPartnersPage from "./pages/Admin/PartnersPage";
import AdminUsersPage from "./pages/Admin/Users";
import AdminReceiptsReviewPage from "./pages/Admin/ReceiptsReviewPage";
import AdminFraudPage from "./pages/Admin/FraudPage2";
import AdminAnalyticsPage from "./pages/Admin/AnalyticsPage";
import AdminSupportPage from "./pages/Admin/SupportPage";
import AdminFinancePage from "./pages/Admin/FinancePage";
import AdminAnalystPage from "./pages/Admin/AnalystPage";
import AdminTechAdminPage from "./pages/Admin/TechAdminPage";
import AdminSettingsPage from "./pages/Admin/SettingsPage";
import SpecificPartnerManage from "./features/Admin/partners/SpecificPartnerManage";
import OffersPage from "./pages/Admin/OffersPublishPage";
import { Toaster } from "./components/ui/toaster";
import SpecificUserManage from "./features/Admin/users/SpecificUserManage";
import FraudPage from "./pages/Admin/FraudPage";
import { ProtectedRoutesAdmin } from "./auth/ProtectedRoutesAdmin";
import { useBackButtonExitMessage } from "./hooks/useBackButtonExitMessage";
import { LoginNativePage1 } from "./pages/User/Login/LoginNativePage1";

export default function App() {
  useBackButtonExitMessage();

  return (
    <>
      <Router>
        <Routes>

          <Route element={<ProtectedRoutesAdmin />}>
            <Route path="/" element={<AdminPageLayout />}>
              {/* <Route index element={<AdminDashboardPage />} /> */}
              <Route index element={<AdminPartnersPage />} />
              <Route path="merchants">
                <Route index element={<AdminPartnersPage />} />
                <Route path=":mId" element={<SpecificPartnerManage />} />
              </Route>
              <Route path="users">
                <Route index element={<AdminUsersPage />} />
                <Route path=":uId" element={<SpecificUserManage />} />
              </Route>
              <Route path="receipts" element={<AdminReceiptsReviewPage />} />
              {/* <Route path="offers" element={<OffersPage />} />
              <Route path="fraud" element={<AdminFraudPage />} />
              <Route path="fraud2" element={<FraudPage />} />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
              <Route path="support" element={<AdminSupportPage />} />
              <Route path="finance" element={<AdminFinancePage />} />
              <Route path="analyst" element={<AdminAnalystPage />} />
              <Route path="tech" element={<AdminTechAdminPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
              <Route path="dashboard1" element={<AdminPage />} />
              <Route path="payoutrequest" element={<AdminPayoutRequests />} /> */}
            </Route>
          </Route>

          {Capacitor.isNativePlatform() ? (
            <Route path="/login" element={<LoginNativePage1 />} />
          ) : (
            <Route path="/login" element={<LoginPage4 />} />
          )}

        </Routes>
      </Router>
      <Toaster />
    </>
  );
}
