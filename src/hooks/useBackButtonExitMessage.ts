import { useEffect } from "react";
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from "@capacitor/core";

export const useBackButtonExitMessage = () => {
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
}