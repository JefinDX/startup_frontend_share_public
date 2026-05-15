// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App-partner";
import { SafeArea, SystemBarsStyle } from '@capacitor-community/safe-area';
import { Capacitor } from "@capacitor/core";

if (Capacitor.getPlatform() === 'android') {
  SafeArea.setSystemBarsStyle({
    style: SystemBarsStyle.Default,
  }).catch(err => {
    console.error('Failed to set system bars style:', err);
  });
}

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <App />
  // </StrictMode>
);
