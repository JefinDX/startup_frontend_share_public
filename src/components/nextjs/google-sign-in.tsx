import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

interface GoogleSignInProps {
  className?: string;
}

export function GoogleSignIn({ className = "" }: GoogleSignInProps) {
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClientComponentClient();

  useEffect(() => {
    // Load the Google Identity Services library
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Define the callback function for Google Sign-In
    window.handleSignInWithGoogle = async (response: any) => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: response.credential,
        });

        if (error) {
          console.error("Error signing in with Google:", error);
        } else {
          // Redirect to dashboard or show success message
          console.log("Signed in successfully:", data);
          window.location.href = "/dashboard";
        }
      } catch (error) {
        console.error("Error during sign in:", error);
      } finally {
        setIsLoading(false);
      }
    };

    return () => {
      // Clean up
      document.body.removeChild(script);
      /**
       * Jefin commented - was giving error
       */
      // delete window.handleSignInWithGoogle
    };
  }, [supabase.auth]);

  return (
    <div className={className}>
      {/* Google Sign-In Button Container */}
      <div
        id="g_id_onload"
        data-client_id="YOUR_GOOGLE_CLIENT_ID"
        data-context="signin"
        data-ux_mode="popup"
        data-callback="handleSignInWithGoogle"
        data-auto_select="true"
        data-itp_support="true"
        data-use_fedcm_for_prompt="true"
      ></div>

      {/* Custom button that will trigger the Google Sign-In */}
      <Button
        className={`w-full ${className}`}
        onClick={() => {
          // The Google library will handle the click on any element with the g_id_signin class
          document
            .querySelector(".g_id_signin")
            ?.dispatchEvent(new Event("click"));
        }}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Signing in...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <svg
              width="18"
              height="18"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
            >
              <path
                fill="#FFC107"
                d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
              />
              <path
                fill="#FF3D00"
                d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
              />
              <path
                fill="#4CAF50"
                d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
              />
              <path
                fill="#1976D2"
                d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
              />
            </svg>
            Sign in with Google
          </span>
        )}
      </Button>

      {/* Hidden Google Sign-In button that will be triggered by our custom button */}
      <div
        className="g_id_signin hidden"
        data-type="standard"
        data-shape="rectangular"
        data-theme="outline"
        data-text="signin_with"
        data-size="large"
        data-logo_alignment="left"
      ></div>
    </div>
  );
}

// Add the global type declaration for the Google callback
declare global {
  interface Window {
    handleSignInWithGoogle: (response: any) => void;
  }
}

// V0 original code
// "use client"

// import { Button } from "@/components/ui/button"
// import { useEffect, useState } from "react"
// import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"

// interface GoogleSignInProps {
//   className?: string
// }

// export function GoogleSignIn({ className = "" }: GoogleSignInProps) {
//   const [isLoading, setIsLoading] = useState(false)
//   const supabase = createClientComponentClient()

//   useEffect(() => {
//     // Load the Google Identity Services library
//     const script = document.createElement("script")
//     script.src = "https://accounts.google.com/gsi/client"
//     script.async = true
//     script.defer = true
//     document.body.appendChild(script)

//     // Define the callback function for Google Sign-In
//     window.handleSignInWithGoogle = async (response: any) => {
//       setIsLoading(true)
//       try {
//         const { data, error } = await supabase.auth.signInWithIdToken({
//           provider: "google",
//           token: response.credential,
//         })

//         if (error) {
//           console.error("Error signing in with Google:", error)
//         } else {
//           // Redirect to dashboard or show success message
//           console.log("Signed in successfully:", data)
//           window.location.href = "/dashboard"
//         }
//       } catch (error) {
//         console.error("Error during sign in:", error)
//       } finally {
//         setIsLoading(false)
//       }
//     }

//     return () => {
//       // Clean up
//       document.body.removeChild(script)
//       delete window.handleSignInWithGoogle
//     }
//   }, [supabase.auth])

//   return (
//     <div className={className}>
//       {/* Google Sign-In Button Container */}
//       <div
//         id="g_id_onload"
//         data-client_id="YOUR_GOOGLE_CLIENT_ID"
//         data-context="signin"
//         data-ux_mode="popup"
//         data-callback="handleSignInWithGoogle"
//         data-auto_select="true"
//         data-itp_support="true"
//         data-use_fedcm_for_prompt="true"
//       ></div>

//       {/* Custom button that will trigger the Google Sign-In */}
//       <Button
//         className={`w-full ${className}`}
//         onClick={() => {
//           // The Google library will handle the click on any element with the g_id_signin class
//           document.querySelector(".g_id_signin")?.dispatchEvent(new Event("click"))
//         }}
//         disabled={isLoading}
//       >
//         {isLoading ? (
//           <span className="flex items-center gap-2">
//             <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//               <path
//                 className="opacity-75"
//                 fill="currentColor"
//                 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//               ></path>
//             </svg>
//             Signing in...
//           </span>
//         ) : (
//           <span className="flex items-center gap-2">
//             <svg width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
//               <path
//                 fill="#FFC107"
//                 d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
//               />
//               <path
//                 fill="#FF3D00"
//                 d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
//               />
//               <path
//                 fill="#4CAF50"
//                 d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
//               />
//               <path
//                 fill="#1976D2"
//                 d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
//               />
//             </svg>
//             Sign in with Google
//           </span>
//         )}
//       </Button>

//       {/* Hidden Google Sign-In button that will be triggered by our custom button */}
//       <div
//         className="g_id_signin hidden"
//         data-type="standard"
//         data-shape="rectangular"
//         data-theme="outline"
//         data-text="signin_with"
//         data-size="large"
//         data-logo_alignment="left"
//       ></div>
//     </div>
//   )
// }

// // Add the global type declaration for the Google callback
// declare global {
//   interface Window {
//     handleSignInWithGoogle: (response: any) => void
//   }
// }
