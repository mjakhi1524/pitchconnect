import { useEffect, useState } from "react";
import useUser from "@/utils/useUser";

export default function DashboardPage() {
  const { data: user, loading } = useUser();
  const [userProfile, setUserProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/profile");
        if (response.ok) {
          const data = await response.json();
          setUserProfile(data.user);
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setProfileLoading(false);
      }
    };

    if (!loading && user) {
      fetchProfile();
    }
  }, [user, loading]);

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = "/account/signin";
      return;
    }

    if (!profileLoading && userProfile) {
      if (!userProfile.onboarding_complete) {
        window.location.href = "/onboarding";
        return;
      }

      // Redirect to appropriate dashboard based on user type
      if (userProfile.user_type === "founder") {
        window.location.href = "/founder";
      } else if (userProfile.user_type === "investor") {
        window.location.href = "/investor";
      }
    }
  }, [loading, user, profileLoading, userProfile]);

  if (loading || profileLoading) {
    return (
      <div className="min-h-screen bg-[#0F4241] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-[#C2EA97] rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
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
          <h1 className="text-white font-instrument-sans font-semibold text-2xl mb-2">PitchConnect</h1>
          <p className="text-white/70 font-inter">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F4241] flex items-center justify-center">
      <div className="text-center">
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
        <h1 className="text-white font-instrument-sans font-semibold text-2xl mb-2">PitchConnect</h1>
        <p className="text-white/70 font-inter">Redirecting...</p>
      </div>
    </div>
  );
}