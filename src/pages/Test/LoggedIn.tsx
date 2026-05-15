import { useState, useEffect } from "react";

// interface UserProp {
//   displayName: string;
// }

const WhoIsLoggedIn = () => {
  const [user, setUser] = useState<string>("");

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/users/current-user`,
        {
          credentials: "include", // Allow session cookie to be sent
        }
      );
      const data = await res.json();
      setUser(data);
    };
    fetchUser();
  }, []);

  return (
    <div>
      {user ? (
        <div>
          <h1>Welcome, {user}</h1>
        </div>
      ) : (
        <h1>Loading...</h1>
      )}
    </div>
  );
};

export default WhoIsLoggedIn;
