import { getAuthStatus } from "@/utils/BackendApi";
import { FC, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const AuthUser: FC<{ children: React.ReactElement }> = ({ children }) => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsloggedIn] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAuthStatus()
        if (!data) navigate("/login");
        else setIsloggedIn(data.isLoggedin);
      } catch (error) {
        console.error(error);
        navigate("/login")
      }
    };
    fetchData();
  }, [])

  if (isLoggedIn === null) {
    return <></>;
  }

  if (!isLoggedIn) {
    return <Navigate replace={true} to="/login" />;
  }

  return children;
};

export default AuthUser;


// below one is working - but due to localstorage some logical issue
// import { FC, useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";
// const RequireAuth: FC<{ children: React.ReactElement }> = ({ children }) => {
//   const [isLoggedIn, setIsloggedIn] = useState<boolean | null>(null);
//   useEffect(() => {
//     // Check login status from localStorage first
//     const storedStatus = localStorage.getItem("isLoggedIn");
//     if (storedStatus === null) {
//       // If there's no stored status, fetch it from the server
//       fetch(`${import.meta.env.VITE_BACKEND_URL}/loginstatus`, { credentials: "include" })
//         .then((response) => response.json())
//         .then((data) => {
//           // Store the status in localStorage for future sessions
//           localStorage.setItem("isLoggedIn", data.isLoggedin.toString());
//           setIsloggedIn(data.isLoggedin);
//         })
//         .catch((err) => {
//           console.error(err.message);
//           setIsloggedIn(false);
//         });
//     } else {
//       setIsloggedIn(storedStatus === "true");
//     }
//   }, []);
//   // While fetching login status, render loading state
//   if (isLoggedIn === null) {
//     return <div>Loading...</div>;
//   }
//   if (!isLoggedIn) {
//     return <Navigate replace to="/login" />;
//   }
//   return children;
// };
// export default RequireAuth;




// import { FC, useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";
// const RequireAuth: FC<{ children: React.ReactElement }> = ({ children }) => {
//   const [isLoggedIn, setIsloggedIn] = useState(false);
//   useEffect(() => {
//     fetch(`${import.meta.env.VITE_BACKEND_URL}/loginstatus`, { credentials: "include" })
//       .then((response) => {
//         return response.json();
//       })
//       .then((data) => {
//         setIsloggedIn(data.isLoggedin);
//       })
//       .catch((err) => {
//         console.error(err.message);
//       });
//   }, [isLoggedIn]);

//   if (!isLoggedIn) {
//     return (
//       <Navigate
//         replace={true}
//         to="/login"
//         // state={{ from: `${location.pathname}${location.search}` }}
//       />
//     );
//   }
//   return children;
// };
// export default RequireAuth;
