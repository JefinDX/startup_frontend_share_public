import { UserDataType } from "@/types/types";
import { createContext, useContext } from "react";

type UserContextType = UserDataType & {
    refetch: () => Promise<void>
};

export const UserContext = createContext<UserContextType | undefined>(undefined);

// custom hook to use the context values
export const useUserContext = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUserContext must be using with in a UserContext Provider')
    }
    return context
};
