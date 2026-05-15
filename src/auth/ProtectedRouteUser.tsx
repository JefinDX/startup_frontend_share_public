import { FC } from "react"
import AuthUser from "./AuthUser";
import { UserContextProvider } from "@/context/UserContextProvider";
// import { useNetworkStatus } from "@/hooks/useNetworkStatus";
// import { useNavigate } from "react-router-dom";

const ProtectedUser: FC<{ children: React.ReactElement }> = ({ children }) => {
  // Network status check needed only when the site assets are loaded locally.
  // Not when the site is hosted on a server.
  // So commenting out for now. Can be added back if needed in the future.
  // const navigate = useNavigate();
  // const { isConnected } = useNetworkStatus();
  // !isConnected && navigate('/dev/networkstatus');

  return (
    <AuthUser>
      <UserContextProvider>
        {children}
      </UserContextProvider>
    </AuthUser>
  )
};

export default ProtectedUser