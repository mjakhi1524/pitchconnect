import { ArrowRight, Users, Video, MessageSquare, TrendingUp, Search, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0F4241] rounded-lg flex items-center justify-center">
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  className="text-[#C2EA97]"
                >
                  <path 
                    d="M12 2L22 8.5L12 15L2 8.5L12 2Z" 
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="text-[#0F4241] font-instrument-sans font-semibold text-lg">
                PitchConnect
              </span>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4">
              <a 
                href="/account/signin" 
                className="text-gray-600 font-inter hover:text-[#0F4241]"
              >
                Sign In
              </a>
              <a 
                href="/account/signup" 
                className="bg-[#C2EA97] text-[#0F4241] px-4 py-2 rounded-lg font-inter font-medium hover:bg-[#B8E085] transition-colors"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-instrument-sans font-medium text-[#0F4241] mb-6 leading-tight">
            Connect Startups
            <br />
            with Investors
          </h1>
          <p className="text-xl text-gray-600 font-inter mb-8 max-w-2xl mx-auto leading-relaxed">
            The platform where founders pitch their startups through video and investors discover the next big opportunity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="/account/signup" 
              className="bg-[#0F4241] text-white px-8 py-4 rounded-lg font-inter font-semibold text-lg hover:bg-[#0A3736] transition-colors flex items-center gap-2"
            >
              Start Pitching
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="/account/signup" 
              className="border-2 border-[#0F4241] text-[#0F4241] px-8 py-4 rounded-lg font-inter font-semibold text-lg hover:bg-[#0F4241] hover:text-white transition-colors"
            >
              Find Startups
            </a>
          </div>

          {/* Demo Video Placeholder */}
          <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center relative overflow-hidden">
            <div className="text-center">
              <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 font-inter">See PitchConnect in Action</p>
            </div>
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="bg-white bg-opacity-90 rounded-full p-4">
                <Video className="w-8 h-8 text-[#0F4241]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-instrument-sans font-medium text-[#0F4241] mb-4">
              Everything You Need to Connect
            </h2>
            <p className="text-xl text-gray-600 font-inter max-w-2xl mx-auto">
              Built for founders to showcase their vision and for investors to discover opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#0F4241] rounded-full flex items-center justify-center mx-auto mb-6">
                <Video className="w-8 h-8 text-[#C2EA97]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0F4241] mb-4 font-inter">
                Video Pitches
              </h3>
              <p className="text-gray-600 font-inter">
                Upload compelling video pitches that tell your startup's story and capture investor attention.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#0F4241] rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-[#C2EA97]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0F4241] mb-4 font-inter">
                Smart Filtering
              </h3>
              <p className="text-gray-600 font-inter">
                Advanced filters by industry, location, funding stage, and investment size to find perfect matches.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#0F4241] rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-8 h-8 text-[#C2EA97]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0F4241] mb-4 font-inter">
                Direct Messaging
              </h3>
              <p className="text-gray-600 font-inter">
                Connect directly with investors or founders through our built-in messaging system.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#0F4241] rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-[#C2EA97]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0F4241] mb-4 font-inter">
                Analytics
              </h3>
              <p className="text-gray-600 font-inter">
                Track views, likes, and engagement on your pitches to understand investor interest.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#0F4241] rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-[#C2EA97]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0F4241] mb-4 font-inter">
                Investor Discovery
              </h3>
              <p className="text-gray-600 font-inter">
                Find investors who match your industry, stage, and funding requirements.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-[#0F4241] rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-[#C2EA97]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0F4241] mb-4 font-inter">
                Secure Platform
              </h3>
              <p className="text-gray-600 font-inter">
                Your sensitive business information is protected with enterprise-grade security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-instrument-sans font-medium text-[#0F4241] mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 font-inter">
              Simple steps to connect startups with investors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* For Founders */}
            <div>
              <h3 className="text-2xl font-semibold text-[#0F4241] mb-8 font-inter text-center">
                For Founders
              </h3>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-[#C2EA97] rounded-full flex items-center justify-center flex-shrink-0 text-[#0F4241] font-semibold">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-[#0F4241] mb-2 font-inter">
                      Create Your Profile
                    </h4>
                    <p className="text-gray-600 font-inter">
                      Set up your founder profile with company details and background.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-[#C2EA97] rounded-full flex items-center justify-center flex-shrink-0 text-[#0F4241] font-semibold">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-[#0F4241] mb-2 font-inter">
                      Upload Your Pitch
                    </h4>
                    <p className="text-gray-600 font-inter">
                      Record and upload your video pitch with supporting materials.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-[#C2EA97] rounded-full flex items-center justify-center flex-shrink-0 text-[#0F4241] font-semibold">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-[#0F4241] mb-2 font-inter">
                      Connect with Investors
                    </h4>
                    <p className="text-gray-600 font-inter">
                      Get discovered by investors and engage in meaningful conversations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Investors */}
            <div>
              <h3 className="text-2xl font-semibold text-[#0F4241] mb-8 font-inter text-center">
                For Investors
              </h3>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-[#C2EA97] rounded-full flex items-center justify-center flex-shrink-0 text-[#0F4241] font-semibold">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-[#0F4241] mb-2 font-inter">
                      Set Investment Criteria
                    </h4>
                    <p className="text-gray-600 font-inter">
                      Define your investment focus, preferred stages, and portfolio interests.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-[#C2EA97] rounded-full flex items-center justify-center flex-shrink-0 text-[#0F4241] font-semibold">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-[#0F4241] mb-2 font-inter">
                      Discover Startups
                    </h4>
                    <p className="text-gray-600 font-inter">
                      Browse and filter startup pitches that match your investment thesis.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-[#C2EA97] rounded-full flex items-center justify-center flex-shrink-0 text-[#0F4241] font-semibold">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-[#0F4241] mb-2 font-inter">
                      Start Conversations
                    </h4>
                    <p className="text-gray-600 font-inter">
                      Reach out to promising founders and explore investment opportunities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0F4241]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-instrument-sans font-medium text-white mb-6">
            Ready to Connect?
          </h2>
          <p className="text-xl text-white/80 font-inter mb-8 max-w-2xl mx-auto">
            Join thousands of founders and investors making meaningful connections on PitchConnect.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/account/signup" 
              className="bg-[#C2EA97] text-[#0F4241] px-8 py-4 rounded-lg font-inter font-semibold text-lg hover:bg-[#B8E085] transition-colors inline-flex items-center justify-center gap-2"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-[#C2EA97] rounded-lg flex items-center justify-center">
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  className="text-[#0F4241]"
                >
                  <path 
                    d="M12 2L22 8.5L12 15L2 8.5L12 2Z" 
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="text-white font-instrument-sans font-semibold text-lg">
                PitchConnect
              </span>
            </div>
            
            <div className="text-sm text-gray-400 font-inter">
              © 2024 PitchConnect. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}