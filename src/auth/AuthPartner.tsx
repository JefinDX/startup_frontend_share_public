import { getPartnerLoginStatus } from "@/utils/BackendApi";
import { FC, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const AuthPartner: FC<{ children: React.ReactElement }> = ({ children }) => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsloggedIn] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPartnerLoginStatus()
        if (!data) navigate("/login");
        else setIsloggedIn(data.isLoggedin);
      } catch (error) {
        console.error(error);
        navigate("/login")
      }
    };
    fetchData();
  }, [])

  if (isLoggedIn == null) {
    return <></>;
  }
  if (!isLoggedIn) {
    return <Navigate replace={true} to="/login" />;
  }

  return children;
};

export default AuthPartner;

