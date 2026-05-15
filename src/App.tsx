import { HashRouter as Router, Routes, Route, } from "react-router-dom";
import HomePage from "./pages/User/Home/HomePage3";
import AdminPage from "./pages/Admin/Home";
import PublisherPage from "./pages/Publisher/PublisherPage";
import AdSubmissionPage from "./pages/Publisher/PublisherPage02";
import PublisherDashboardPage from "./pages/Publisher/PublisherAdsDashboard";
import PayoutRequestSubmitForm from "./pages/User/PayoutRequest";
import UserTransactionDetails from "./pages/User/TransactionDetails";
import ItemDetails from "./features/User/ads/ItemDetails";
import LoginPage1 from "./pages/User/Login/LoginPage1";
import LoginPage2 from "./pages/User/Login/LoginPage2";
import LoginPage3 from "./pages/User/Login/LoginPage3";
import LoginPage4 from "./pages/User/Login/LoginPage4";
import ToastTest from "./pages/Test/ToastTest";
import { ToastProvider } from "./hooks/ui/use-toast2";
import AdminPayoutRequests from "./pages/Admin/PayoutReview";
import LandingPage from "./pages/Test/LandingPage";
import SurveyComponentsShowcase from "./pages/Test/AllSurveyTypes";
import SurveyFlowPage from "./pages/Test/SurveyFlowPage";
import { Capacitor } from "@capacitor/core";
import { App as CapacitorApp } from '@capacitor/app';
import { LoginNativePage } from "./pages/User/Login/LoginNativePage";
import PointsRedeemPage from "./pages/User/VoucherRedeemPage";
import RewardPointsPage from "./pages/User/RewardPoints/RewardPointsPage";
import PartnerHomePage from "./pages/Partner/PartnerHomePage";
import PartnerAdminDashboardPage from "./pages/Partner/Admin/DashboardPage";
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
import PartnerAdminLayout from "./layouts/PartnerAdminLayout";
import CustomersPage from "./pages/Partner/Admin/CustomersPage";
import TransactionsPage from "./pages/Partner/Admin/TransactionsPage";
import RewardsConfigPage from "./pages/Partner/Admin/RewardsConfigPage";
import CampaignsPage from "./pages/Partner/Admin/CampaignsPage";
import TiersPage from "./pages/Partner/Admin/TiersPage";
import BranchesPage from "./pages/Partner/Admin/BranchesPage";
import StaffPage from "./pages/Partner/Admin/StaffPage";
import AnalyticsPage from "./pages/Partner/Admin/AnalyticsPage";
import CommunicationsPage from "./pages/Partner/Admin/CommunicationsPage";
import InsightsPage from "./pages/Partner/Admin/InsightsPage";
import AddOnsPage from "./pages/Partner/Admin/AddOnsPage";
import BillingPage from "./pages/Partner/Admin/BillingPage";
import SettingsPage from "./pages/Partner/Admin/SettingsPage";
// import AdminDashboardPage from "./pages/Admin/DashboardPage";
import SpecificPartnerManage from "./features/Admin/partners/SpecificPartnerManage";
import OffersPage from "./pages/Admin/OffersPublishPage";
import { Toaster } from "./components/ui/toaster";
import AuthPartner from "./auth/AuthPartner";
import SpecificUserManage from "./features/Admin/users/SpecificUserManage";
import FraudPage from "./pages/Admin/FraudPage";
import LuckyDraw from "./pages/User/LuckyDraw";
import LoginPageMobile from "./pages/User/Login/LoginPageOTP";
import ProtectedUser from "./auth/ProtectedRouteUser";
import { ProtectedAdmin } from "./auth/ProtectedRoutesAdmin02";
import DevPage from "./pages/Test/DevPage";
import { useEffect } from "react";
import { NetworkStatus } from "./components/NetworkStatus";
import { LoginNativePage1 } from "./pages/User/Login/LoginNativePage1";

export default function App() {
  useEffect(() => {
    const handleBackButton = async () => {
      if (window.confirm('Are you sure you want to exit?')) {
        if (Capacitor.isNativePlatform()) {
          await CapacitorApp.exitApp();
        } else {
          window.close();
        }
      }
    };
    document.addEventListener('backbutton', handleBackButton);

    return () => {
      document.removeEventListener('backbutton', handleBackButton);
    };
  }, []);

  return (
    <>
      <Router>
        <Routes>

          <Route path="/">
            <Route index
              element={<ProtectedUser><HomePage /></ProtectedUser>} />
            <Route path="pointsredeem"
              element={<ProtectedUser><RewardPointsPage /></ProtectedUser>} />
          </Route>

          <Route path="/partner">
            <Route index element={
              <AuthPartner>
                <PartnerHomePage />
              </AuthPartner>
            } />
            <Route path="admin" element={<PartnerAdminLayout />}>
              <Route index element={<PartnerAdminDashboardPage />} />
              {/* <Route path="dashboard" element={<AdminDashboardPage />} /> */}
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
            </Route>
          </Route>

          <Route path="/publisher">
            <Route path="01" element={<PublisherPage />} />
            <Route path="02" element={<AdSubmissionPage />} />
            <Route path="03" element={<PublisherDashboardPage />} />
            <Route path="transactions" element={<UserTransactionDetails />} />
          </Route>

          <Route path="/admin" element={<ProtectedAdmin><AdminPageLayout /></ProtectedAdmin>}>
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
            <Route path="offers" element={<OffersPage />} />
            <Route path="fraud" element={<AdminFraudPage />} />
            <Route path="fraud2" element={<FraudPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="support" element={<AdminSupportPage />} />
            <Route path="finance" element={<AdminFinancePage />} />
            <Route path="analyst" element={<AdminAnalystPage />} />
            <Route path="tech" element={<AdminTechAdminPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="dashboard1" element={<AdminPage />} />
            <Route path="payoutrequest" element={<AdminPayoutRequests />} />
          </Route>

          <Route path="/dev">
            <Route index element={<DevPage />} />
            <Route path="toast" element={<ToastProvider><ToastTest /></ToastProvider>} />
            <Route path="pointsredeem1" element={<PointsRedeemPage />} />
            <Route path="payoutRequestSubmit" element={<PayoutRequestSubmitForm />} />
            <Route path="allsurveytypes" element={<SurveyComponentsShowcase />} />
            <Route path="surveyflow" element={<SurveyFlowPage />} />
            <Route path="landingpage" element={<LandingPage />} />
            <Route path="login-native" element={<LoginNativePage />} />
            <Route path="login-native1" element={<LoginNativePage1 />} />
            <Route path="login1" element={<LoginPage1 />} />
            <Route path="login2" element={<LoginPage2 />} />
            <Route path="login3" element={<LoginPage3 />} />
            <Route path="login4" element={<LoginPage4 />} />
            <Route path="loginmob" element={<LoginPageMobile />} />
            <Route path="itemdetails" element={<ItemDetails />} />
            <Route path="draw" element={<LuckyDraw />} />
            <Route path="networkstatus" element={<NetworkStatus />} />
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
