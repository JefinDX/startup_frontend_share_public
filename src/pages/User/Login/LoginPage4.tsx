import { GoogleLoginButton2 } from "@/components/auth/GoogleLoginButton2";

export default function LoginPage() {
  const loginFunction = () => {
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/auth/google`;
  };

  return (
    <>
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <div className="flex flex-col w-full max-w-md gap-6 m-10">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 tracking-tight">
              Rewardsgram
            </h1>
            <p className="text-muted-foreground text-sm md:text-base">
              Earn rewards, redeem points, and enjoy exclusive offers.
            </p>
          </div>
          <GoogleLoginButton2 onClick={loginFunction} />
          {/* <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary  ">
            By clicking continue, you agree to our{" "}
            <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
          </div> */}
          <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary  ">
            Contact: <a href="mailto:rewardsgram@gmail.com">rewardsgram@gmail.com</a>
          </div>
        </div>
      </main>
    </>
  );
}
