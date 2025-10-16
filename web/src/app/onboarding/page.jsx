import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import CustomDropdown from "@/components/CustomDropdown";

export default function OnboardingPage() {
  const { data: user, loading: userLoading, refetch } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userType, setUserType] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [bio, setBio] = useState("");
  const [website, setWebsite] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");

  // Investor specific fields
  const [firmName, setFirmName] = useState("");
  const [investmentFocus, setInvestmentFocus] = useState("");
  const [investmentSizeMin, setInvestmentSizeMin] = useState("");
  const [investmentSizeMax, setInvestmentSizeMax] = useState("");
  const [investmentStage, setInvestmentStage] = useState("");

  const userTypeOptions = [
    { value: "founder", label: "Founder" },
    { value: "investor", label: "Investor" },
  ];

  const industryOptions = [
    { value: "Technology", label: "Technology" },
    { value: "Healthcare", label: "Healthcare" },
    { value: "Fintech", label: "Fintech" },
    { value: "E-commerce", label: "E-commerce" },
    { value: "SaaS", label: "SaaS" },
    { value: "AI/ML", label: "AI/ML" },
    { value: "Biotech", label: "Biotech" },
    { value: "Clean Energy", label: "Clean Energy" },
    { value: "Education", label: "Education" },
    { value: "Food & Beverage", label: "Food & Beverage" },
    { value: "Other", label: "Other" },
  ];

  const investmentStageOptions = [
    { value: "Pre-Seed", label: "Pre-Seed" },
    { value: "Seed", label: "Seed" },
    { value: "Series A", label: "Series A" },
    { value: "Series B", label: "Series B" },
    { value: "Series C+", label: "Series C+" },
    { value: "Growth", label: "Growth" },
  ];

  useEffect(() => {
    // Load pending profile data from localStorage
    if (typeof window !== "undefined") {
      const pendingUserType = localStorage.getItem("pendingUserType");
      if (pendingUserType && !userType) {
        setUserType(pendingUserType);
      }
    }
  }, [user, userType]);

  // Redirect if already onboarded
  useEffect(() => {
    if (!userLoading && user?.onboarding_complete) {
      window.location.href = "/dashboard";
    }
  }, [user, userLoading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const profileData = {
        user_type: userType,
        company_name: userType === "founder" ? companyName : undefined,
        firm_name: userType === "investor" ? firmName : undefined,
        bio,
        website,
        location,
        industry,
        investment_focus: userType === "investor" ? investmentFocus : undefined,
        investment_size_min:
          userType === "investor" && investmentSizeMin
            ? parseInt(investmentSizeMin)
            : undefined,
        investment_size_max:
          userType === "investor" && investmentSizeMax
            ? parseInt(investmentSizeMax)
            : undefined,
        investment_stage: userType === "investor" ? investmentStage : undefined,
        onboarding_complete: true,
      };

      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
      });

      if (!response.ok) {
        throw new Error("Failed to save profile");
      }

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("pendingUserType");
      }

      // Refresh user data and redirect
      await refetch();
      window.location.href = "/dashboard";
    } catch (err) {
      console.error("Onboarding error:", err);
      setError("Failed to complete setup. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (userLoading) {
    return (
      <div className="min-h-screen bg-[#0F4241] flex items-center justify-center">
        <div className="text-white font-inter">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F4241] py-8 px-4">
      <div className="max-w-2xl mx-auto">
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
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-8 shadow-xl"
        >
          <h2 className="text-center text-[#0F4241] font-instrument-sans font-medium text-2xl mb-2">
            Complete Your Profile
          </h2>
          <p className="text-center text-gray-600 font-inter mb-8">
            Tell us more about yourself to get started
          </p>

          <div className="space-y-6">
            {/* User Type Selection */}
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

            {/* Company/Firm Name */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                {userType === "investor" ? "Firm Name" : "Company Name"} *
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <input
                  required
                  type="text"
                  value={userType === "investor" ? firmName : companyName}
                  onChange={(e) =>
                    userType === "investor"
                      ? setFirmName(e.target.value)
                      : setCompanyName(e.target.value)
                  }
                  placeholder={
                    userType === "investor"
                      ? "Enter your firm name"
                      : "Enter your company name"
                  }
                  className="w-full bg-transparent text-lg outline-none font-inter"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                Bio *
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <textarea
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  rows={4}
                  className="w-full bg-transparent text-lg outline-none font-inter resize-none"
                />
              </div>
            </div>

            {/* Website */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                Website
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full bg-transparent text-lg outline-none font-inter"
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                Location
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Country"
                  className="w-full bg-transparent text-lg outline-none font-inter"
                />
              </div>
            </div>

            {/* Industry */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#0F4241] font-inter">
                Industry
              </label>
              <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                <CustomDropdown
                  options={industryOptions}
                  value={industry}
                  onChange={setIndustry}
                  placeholder="Select industry"
                />
              </div>
            </div>

            {/* Investor-specific fields */}
            {userType === "investor" && (
              <>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#0F4241] font-inter">
                    Investment Focus
                  </label>
                  <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                    <textarea
                      value={investmentFocus}
                      onChange={(e) => setInvestmentFocus(e.target.value)}
                      placeholder="Describe your investment focus and criteria..."
                      rows={3}
                      className="w-full bg-transparent text-lg outline-none font-inter resize-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#0F4241] font-inter">
                      Min Investment Size ($)
                    </label>
                    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                      <input
                        type="number"
                        value={investmentSizeMin}
                        onChange={(e) => setInvestmentSizeMin(e.target.value)}
                        placeholder="50000"
                        className="w-full bg-transparent text-lg outline-none font-inter"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#0F4241] font-inter">
                      Max Investment Size ($)
                    </label>
                    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                      <input
                        type="number"
                        value={investmentSizeMax}
                        onChange={(e) => setInvestmentSizeMax(e.target.value)}
                        placeholder="1000000"
                        className="w-full bg-transparent text-lg outline-none font-inter"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#0F4241] font-inter">
                    Preferred Investment Stage
                  </label>
                  <div className="overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-3 focus-within:border-[#0F4241] focus-within:ring-1 focus-within:ring-[#0F4241]">
                    <CustomDropdown
                      options={investmentStageOptions}
                      value={investmentStage}
                      onChange={setInvestmentStage}
                      placeholder="Select stage"
                    />
                  </div>
                </div>
              </>
            )}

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
              {loading ? "Completing Setup..." : "Complete Setup"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
