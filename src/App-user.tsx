import { HashRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/User/Home/HomePage3";
import LoginPage4 from "./pages/User/Login/LoginPage4";
import { Capacitor } from "@capacitor/core";
// import { LoginNativePage } from "./pages/User/Login/LoginNativePage";
import RewardPointsPage from "./pages/User/RewardPoints/RewardPointsPage";
import { Toaster } from "./components/ui/toaster";
import ProtectedUser from "./auth/ProtectedRouteUser";
import { useBackButtonExitMessage } from "./hooks/useBackButtonExitMessage";
import { LoginNativePage1 } from "./pages/User/Login/LoginNativePage1";

export default function App() {
  useBackButtonExitMessage();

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
