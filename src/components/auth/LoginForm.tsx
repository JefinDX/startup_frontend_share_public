import { HorizontalRule, HorizontalRule2 } from "../ui_custom/HorizontalRule";
import { LoginWithEmailPassword } from "./LoginWithEmailPassword";
import { GoogleLoginButton3 } from "@/components/auth/GoogleLoginButton3";

export default function LoginForm() {
  return (
    <div className="space-y-4">
      <GoogleLoginButton3 />
      <HorizontalRule />
      <HorizontalRule2 />
      <LoginWithEmailPassword />
    </div>
  );
}
