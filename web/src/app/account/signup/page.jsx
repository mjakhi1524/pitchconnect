import { useState } from "react";
import useAuth from "@/utils/useAuth";
import CustomDropdown from "@/components/CustomDropdown";

export default function SignUpPage() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [userType, setUserType] = useState("");

  const { signUpWithCredentials } = useAuth();

  const userTypeOptions = [
    { value: "founder", label: "Founder" },
    { value: "investor", label: "Investor" },
  ];

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email || !password || !name || !userType) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      // Store user type in localStorage for onboarding
      localStorage.setItem("pendingUserType", userType);

      await signUpWithCredentials({
        email,
        password,
        name,
        callbackUrl: "/onboarding",
        redirect: true,
      });
    } catch (err) {
      const errorMessages = {
        OAuthSignin:
          "Couldn't start sign-up. Please try again or use a different method.",
        OAuthCallback: "Sign-up failed after redirecting. Please try again.",
        OAuthCreateAccount:
          "Couldn't create an account with this sign-up option. Try another one.",
        EmailCreateAccount:
          "This email can't be used. It may already be registered.",
        Callback: "Something went wrong during sign-up. Please try again.",
        OAuthAccountNotLinked:
          "This account is linked to a different sign-in method. Try using that instead.",
        CredentialsSignin:
          "Invalid email or password. If you already have an account, try signing in instead.",
        AccessDenied: "You don't have permission to sign up.",
        Configuration:
          "Sign-up isn't working right now. Please try again later.",
        Verification: "Your sign-up link has expired. Request a new one.",
      };

      setError(
        errorMessages[err.message] || "Something went wrong. Please try again.",
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F4241] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#C2EA97] rounded-lg flex items-center justify-center mx-auto mb-4">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#0F4241]"
            >
              <path
                d="M12 2L22 8.5L12 15L2 8.5L12 2Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.3"
              />
              <path
                d="M12 15L22 21.5L12 28L2 21.5L12 15Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.3"
                transform="translate(0, -6)"
              />
            </svg>
          </div>
          <h1 className="text-white font-instrument-sans font-semibold text-2xl">
            PitchConnect
          </h1>
        </div>

        <form
          noValidate
          onSubmit={onSubmit}
          className="bg-white rounded-2xl p-8 shadow-xl"
        >
          <h2 className="text-center text-[#0F4241] font-instrument-sans font-medium text-2xl mb-8">
            Create Account
          </h2>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                Full Name
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <input
                  required
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-transparent text-lg outline-none font-inter"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                Email
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <input
                  required
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent text-lg outline-none font-inter"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                Password
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <input
                  required
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg bg-transparent text-lg outline-none font-inter"
                  placeholder="Create a password"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                I am a... *
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <CustomDropdown
                  options={userTypeOptions}
                  value={userType}
                  onChange={setUserType}
                  placeholder="Select your role"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-500 font-inter">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#C2EA97] text-[#0F4241] px-4 py-3 text-base font-semibold font-inter transition-all duration-150 hover:bg-[#B8E085] focus:outline-none focus:ring-2 focus:ring-[#C2EA97] focus:ring-offset-2 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            <p className="text-center text-sm text-gray-600 font-inter">
              Already have an account?{" "}
              <a
                href={`/account/signin${
                  typeof window !== "undefined" ? window.location.search : ""
                }`}
                className="text-[#0F4241] hover:underline font-medium"
              >
                Sign in
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
