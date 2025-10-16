import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import useUpload from "@/utils/useUpload";
import { Upload, Video, Eye, Heart, MessageSquare, User, Calendar, Clock, ExternalLink } from "lucide-react";

export default function FounderDashboard() {
  const { data: user, loading } = useUser();
  const [upload, { loading: uploadLoading }] = useUpload();
  const [userPitch, setUserPitch] = useState(null);
  const [loadingPitch, setLoadingPitch] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [canEdit, setCanEdit] = useState(true);
  const [timeUntilEdit, setTimeUntilEdit] = useState(null);

  // Form states
  const [companyName, setCompanyName] = useState("");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");
  const [investmentStage, setInvestmentStage] = useState("");
  const [fundingAmount, setFundingAmount] = useState("");
  const [employeeCount, setEmployeeCount] = useState("");
  const [foundedYear, setFoundedYear] = useState("");
  const [pitchVideoUrl, setPitchVideoUrl] = useState("");
  const [pitchDeckUrl, setPitchDeckUrl] = useState("");

  useEffect(() => {
    const fetchUserPitch = async () => {
      try {
        const response = await fetch(`/api/pitches?founder_id=${user?.id}`);
        if (response.ok) {
          const data = await response.json();
          if (data.pitches && data.pitches.length > 0) {
            const pitch = data.pitches[0];
            setUserPitch(pitch);
            
            // Populate form with existing data
            setCompanyName(pitch.company_name || "");
            setWebsite(pitch.website || "");
            setDescription(pitch.description || "");
            setIndustry(pitch.industry || "");
            setLocation(pitch.location || "");
            setInvestmentStage(pitch.investment_stage || "");
            setFundingAmount(pitch.funding_amount || "");
            setEmployeeCount(pitch.employee_count || "");
            setFoundedYear(pitch.founded_year || "");
            setPitchVideoUrl(pitch.pitch_video_url || "");
            setPitchDeckUrl(pitch.pitch_deck_url || "");

            // Check if user can edit
            const canEditAfter = new Date(pitch.can_edit_after);
            const now = new Date();
            
            if (now < canEditAfter) {
              setCanEdit(false);
              setTimeUntilEdit(canEditAfter);
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch pitch:", err);
      } finally {
        setLoadingPitch(false);
      }
    };

    if (!loading && user) {
      fetchUserPitch();
    }
  }, [user, loading]);

  // Update countdown timer
  useEffect(() => {
    if (!canEdit && timeUntilEdit) {
      const interval = setInterval(() => {
        const now = new Date();
        if (now >= timeUntilEdit) {
          setCanEdit(true);
          setTimeUntilEdit(null);
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [canEdit, timeUntilEdit]);

  const handleVideoUpload = async (file) => {
    try {
      const result = await upload({ file });
      if (result.error) {
        setError(result.error);
      } else {
        setPitchVideoUrl(result.url);
        setSuccess("Video uploaded successfully!");
      }
    } catch (err) {
      setError("Failed to upload video");
    }
  };

  const handleDeckUpload = async (file) => {
    try {
      const result = await upload({ file });
      if (result.error) {
        setError(result.error);
      } else {
        setPitchDeckUrl(result.url);
        setSuccess("Pitch deck uploaded successfully!");
      }
    } catch (err) {
      setError("Failed to upload pitch deck");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const pitchData = {
        company_name: companyName,
        website,
        description,
        pitch_video_url: pitchVideoUrl,
        pitch_deck_url: pitchDeckUrl,
        industry,
        location,
        investment_stage: investmentStage,
        funding_amount: fundingAmount ? parseInt(fundingAmount) : null,
        employee_count: employeeCount ? parseInt(employeeCount) : null,
        founded_year: foundedYear ? parseInt(foundedYear) : null
      };

      const response = await fetch("/api/pitches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pitchData)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to save pitch");
      }

      const data = await response.json();
      setUserPitch(data.pitch);
      setSuccess("Pitch submitted successfully! You can edit again in 48 hours.");
      setCanEdit(false);
      
      const canEditAfter = new Date(data.pitch.can_edit_after);
      setTimeUntilEdit(canEditAfter);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const formatTimeLeft = () => {
    if (!timeUntilEdit) return "";
    
    const now = new Date();
    const diff = timeUntilEdit - now;
    
    if (diff <= 0) return "";
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-[#0F4241] font-inter">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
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
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/founder" className="text-[#0F4241] font-inter font-medium border-b-2 border-[#C2EA97] pb-1">
                Upload Pitch
              </a>
              <a href="/founder/investors" className="text-gray-600 font-inter hover:text-[#0F4241]">
                Find Investors
              </a>
              <a href="/chat" className="text-gray-600 font-inter hover:text-[#0F4241]">
                Messages
              </a>
              <a href="/founder/profile" className="text-gray-600 font-inter hover:text-[#0F4241]">
                Profile
              </a>
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <a href="/account/logout" className="text-gray-600 font-inter text-sm hover:text-[#0F4241]">
                Sign Out
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-[#0F4241] font-instrument-sans font-medium text-3xl mb-2">
            Upload Your Pitch
          </h1>
          <p className="text-gray-600 font-inter">
            Share your startup story with potential investors
          </p>
        </div>

        {/* Edit Restriction Notice */}
        {!canEdit && timeUntilEdit && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <div className="flex items-center gap-2 text-yellow-800">
              <Clock className="w-5 h-5" />
              <span className="font-medium font-inter">
                You can edit your pitch again in {formatTimeLeft()}
              </span>
            </div>
            <p className="text-yellow-700 text-sm mt-1 font-inter">
              Pitches can only be updated once every 48 hours to maintain quality and prevent spam.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Form */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  disabled={!canEdit}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                  placeholder="Enter your company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                  Website
                </label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  disabled={!canEdit}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                  placeholder="https://yourcompany.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                  Description *
                </label>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={!canEdit}
                  rows={4}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter resize-none disabled:bg-gray-50"
                  placeholder="Tell us about your startup, what problem you're solving, and why it matters..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                    Industry
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    disabled={!canEdit}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                  >
                    <option value="">Select industry</option>
                    <option value="Technology">Technology</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Fintech">Fintech</option>
                    <option value="E-commerce">E-commerce</option>
                    <option value="SaaS">SaaS</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="Biotech">Biotech</option>
                    <option value="Clean Energy">Clean Energy</option>
                    <option value="Education">Education</option>
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    disabled={!canEdit}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                    placeholder="City, Country"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                    Investment Stage
                  </label>
                  <select
                    value={investmentStage}
                    onChange={(e) => setInvestmentStage(e.target.value)}
                    disabled={!canEdit}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                  >
                    <option value="">Select stage</option>
                    <option value="Pre-Seed">Pre-Seed</option>
                    <option value="Seed">Seed</option>
                    <option value="Series A">Series A</option>
                    <option value="Series B">Series B</option>
                    <option value="Series C+">Series C+</option>
                    <option value="Growth">Growth</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                    Funding Amount ($)
                  </label>
                  <input
                    type="number"
                    value={fundingAmount}
                    onChange={(e) => setFundingAmount(e.target.value)}
                    disabled={!canEdit}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                    placeholder="1000000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                    Employee Count
                  </label>
                  <input
                    type="number"
                    value={employeeCount}
                    onChange={(e) => setEmployeeCount(e.target.value)}
                    disabled={!canEdit}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                    placeholder="10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                    Founded Year
                  </label>
                  <input
                    type="number"
                    value={foundedYear}
                    onChange={(e) => setFoundedYear(e.target.value)}
                    disabled={!canEdit}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter disabled:bg-gray-50"
                    placeholder="2023"
                    min="1900"
                    max={new Date().getFullYear()}
                  />
                </div>
              </div>

              {/* Video Upload */}
              <div>
                <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                  Pitch Video
                </label>
                {canEdit && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0F4241] transition-colors">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) handleVideoUpload(file);
                      }}
                      className="hidden"
                      id="video-upload"
                      disabled={uploadLoading}
                    />
                    <label htmlFor="video-upload" className="cursor-pointer">
                      <Video className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 font-inter">
                        {uploadLoading ? "Uploading..." : "Click to upload video"}
                      </p>
                    </label>
                  </div>
                )}
                {pitchVideoUrl && (
                  <div className="mt-3">
                    <video
                      src={pitchVideoUrl}
                      controls
                      className="w-full h-48 rounded-lg"
                    />
                  </div>
                )}
              </div>

              {/* Pitch Deck Upload */}
              <div>
                <label className="block text-sm font-medium text-[#0F4241] mb-2 font-inter">
                  Pitch Deck (PDF)
                </label>
                {canEdit && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0F4241] transition-colors">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) handleDeckUpload(file);
                      }}
                      className="hidden"
                      id="deck-upload"
                      disabled={uploadLoading}
                    />
                    <label htmlFor="deck-upload" className="cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 font-inter">
                        {uploadLoading ? "Uploading..." : "Click to upload PDF"}
                      </p>
                    </label>
                  </div>
                )}
                {pitchDeckUrl && (
                  <div className="mt-3 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-[#0F4241]" />
                    <a
                      href={pitchDeckUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F4241] hover:underline font-inter text-sm"
                    >
                      View Pitch Deck
                    </a>
                  </div>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-600 font-inter">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-600 font-inter">
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={saving || !canEdit || uploadLoading}
                className="w-full bg-[#0F4241] text-white px-6 py-3 rounded-lg hover:bg-[#0A3736] transition-colors font-inter font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? "Saving..." : userPitch ? "Update Pitch" : "Submit Pitch"}
              </button>
            </form>
          </div>

          {/* Analytics Panel */}
          <div className="space-y-6">
            {userPitch && (
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-[#0F4241] mb-4 font-inter">
                  Pitch Analytics
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Eye className="w-5 h-5 text-gray-600" />
                      <span className="font-inter text-gray-700">Views</span>
                    </div>
                    <span className="text-xl font-semibold text-[#0F4241] font-inter">
                      {userPitch.views_count || 0}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5 text-gray-600" />
                      <span className="font-inter text-gray-700">Likes</span>
                    </div>
                    <span className="text-xl font-semibold text-[#0F4241] font-inter">
                      {userPitch.likes_count || 0}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-gray-600" />
                      <span className="font-inter text-gray-700">Messages</span>
                    </div>
                    <span className="text-xl font-semibold text-[#0F4241] font-inter">
                      0
                    </span>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span className="font-inter">
                        Created: {new Date(userPitch.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tips */}
            <div className="bg-[#0F4241] text-white rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 font-inter">
                Tips for a Great Pitch
              </h3>
              <ul className="space-y-2 text-sm font-inter">
                <li>• Keep your video pitch under 3 minutes</li>
                <li>• Clearly explain the problem you're solving</li>
                <li>• Show your business model and traction</li>
                <li>• Include a compelling call to action</li>
                <li>• Make sure your pitch deck is concise (10-15 slides)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}