import { ReactNode, useEffect } from "react";
import { App as CapacitorApp } from '@capacitor/app';
import { UserContext } from "./UserContext";
import useFetchUserDetails from "@/hooks/useFetchUserDetails";

interface Props {
  children: ReactNode;
}

export function UserContextProvider(props: Props) {
  const { userInfo,
    transactionsPending,
    transactionsRecent,
    rewardsRedeemed,
    rewardsAvailable,
    refetch
  } = useFetchUserDetails()

  useEffect(() => {
    // refetch();
    CapacitorApp.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        refetch()
      }
    });
  }, []);

  return (
    <UserContext.Provider value={{
      userInfo,
      transactionsPending,
      transactionsRecent,
      rewardsRedeemed,
      rewardsAvailable,
      refetch: () => refetch()
    }}>
      {props.children}
    </UserContext.Provider>
  );
}
