import useAuth from "@/utils/useAuth";

export default function LogoutPage() {
  const { signOut } = useAuth();
  
  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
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
          <h1 className="text-white font-instrument-sans font-semibold text-2xl">PitchConnect</h1>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl text-center">
          <h2 className="text-[#0F4241] font-instrument-sans font-medium text-2xl mb-6">
            Sign Out
          </h2>
          
          <p className="text-gray-600 font-inter mb-8">
            Are you sure you want to sign out?
          </p>

          <button
            onClick={handleSignOut}
            className="w-full rounded-lg bg-[#C2EA97] text-[#0F4241] px-4 py-3 text-base font-semibold font-inter transition-all duration-150 hover:bg-[#B8E085] focus:outline-none focus:ring-2 focus:ring-[#C2EA97] focus:ring-offset-2"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}