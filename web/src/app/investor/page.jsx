import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import { Play, Filter, MessageSquare, User, Search, MapPin, DollarSign, Target } from "lucide-react";

export default function InvestorDashboard() {
  const { data: user, loading } = useUser();
  const [pitches, setPitches] = useState([]);
  const [filteredPitches, setFilteredPitches] = useState([]);
  const [loadingPitches, setLoadingPitches] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [industryFilter, setIndustryFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [searchFilter, setSearchFilter] = useState("");
  const [minFundingFilter, setMinFundingFilter] = useState("");
  const [maxFundingFilter, setMaxFundingFilter] = useState("");

  useEffect(() => {
    const fetchPitches = async () => {
      try {
        const response = await fetch("/api/pitches");
        if (response.ok) {
          const data = await response.json();
          setPitches(data.pitches || []);
          setFilteredPitches(data.pitches || []);
        }
      } catch (err) {
        console.error("Failed to fetch pitches:", err);
      } finally {
        setLoadingPitches(false);
      }
    };

    fetchPitches();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = pitches;

    if (searchFilter) {
      filtered = filtered.filter(pitch => 
        pitch.company_name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        pitch.description?.toLowerCase().includes(searchFilter.toLowerCase())
      );
    }

    if (industryFilter) {
      filtered = filtered.filter(pitch => pitch.industry === industryFilter);
    }

    if (locationFilter) {
      filtered = filtered.filter(pitch => 
        pitch.location?.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    if (stageFilter) {
      filtered = filtered.filter(pitch => pitch.investment_stage === stageFilter);
    }

    if (minFundingFilter) {
      filtered = filtered.filter(pitch => 
        pitch.funding_amount >= parseInt(minFundingFilter)
      );
    }

    if (maxFundingFilter) {
      filtered = filtered.filter(pitch => 
        pitch.funding_amount <= parseInt(maxFundingFilter)
      );
    }

    setFilteredPitches(filtered);
  }, [pitches, searchFilter, industryFilter, locationFilter, stageFilter, minFundingFilter, maxFundingFilter]);

  const handleMessageFounder = async (founderId) => {
    try {
      const response = await fetch("/api/messages/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipient_id: founderId })
      });
      
      if (response.ok) {
        const data = await response.json();
        window.location.href = `/chat?conversation=${data.conversation_id}`;
      }
    } catch (err) {
      console.error("Failed to start conversation:", err);
    }
  };

  const formatCurrency = (amount) => {
    if (!amount) return "N/A";
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount}`;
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
              <a href="/investor" className="text-[#0F4241] font-inter font-medium border-b-2 border-[#C2EA97] pb-1">
                Pitches
              </a>
              <a href="/investor/discover" className="text-gray-600 font-inter hover:text-[#0F4241]">
                Discover Founders
              </a>
              <a href="/chat" className="text-gray-600 font-inter hover:text-[#0F4241]">
                Messages
              </a>
              <a href="/investor/profile" className="text-gray-600 font-inter hover:text-[#0F4241]">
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

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-[#0F4241] font-instrument-sans font-medium text-3xl mb-2">
            Startup Pitches
          </h1>
          <p className="text-gray-600 font-inter">
            Discover promising startups looking for investment
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search startups..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F4241] font-inter"
            />
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 font-inter"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
            
            {(industryFilter || locationFilter || stageFilter || minFundingFilter || maxFundingFilter) && (
              <button
                onClick={() => {
                  setIndustryFilter("");
                  setLocationFilter("");
                  setStageFilter("");
                  setMinFundingFilter("");
                  setMaxFundingFilter("");
                }}
                className="text-sm text-gray-600 hover:text-[#0F4241] font-inter"
              >
                Clear all filters
              </button>
            )}

            <span className="text-sm text-gray-600 font-inter">
              {filteredPitches.length} startups found
            </span>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="bg-gray-50 rounded-lg p-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-inter">Industry</label>
                <select
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 font-inter"
                >
                  <option value="">All Industries</option>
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
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-inter">Location</label>
                <input
                  type="text"
                  placeholder="City, Country"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 font-inter"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-inter">Stage</label>
                <select
                  value={stageFilter}
                  onChange={(e) => setStageFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 font-inter"
                >
                  <option value="">All Stages</option>
                  <option value="Pre-Seed">Pre-Seed</option>
                  <option value="Seed">Seed</option>
                  <option value="Series A">Series A</option>
                  <option value="Series B">Series B</option>
                  <option value="Series C+">Series C+</option>
                  <option value="Growth">Growth</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-inter">Min Funding</label>
                <input
                  type="number"
                  placeholder="50000"
                  value={minFundingFilter}
                  onChange={(e) => setMinFundingFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 font-inter"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-inter">Max Funding</label>
                <input
                  type="number"
                  placeholder="1000000"
                  value={maxFundingFilter}
                  onChange={(e) => setMaxFundingFilter(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 font-inter"
                />
              </div>
            </div>
          )}
        </div>

        {/* Pitches Grid */}
        {loadingPitches ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 animate-pulse">
                <div className="bg-gray-200 rounded-lg h-48 mb-4"></div>
                <div className="bg-gray-200 h-4 rounded mb-2"></div>
                <div className="bg-gray-200 h-3 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : filteredPitches.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2 font-inter">No startups found</h3>
            <p className="text-gray-600 font-inter">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPitches.map((pitch) => (
              <div key={pitch.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                {/* Pitch Video/Thumbnail */}
                <div className="relative bg-gray-100 rounded-lg h-48 mb-4 overflow-hidden">
                  {pitch.pitch_video_url ? (
                    <video
                      src={pitch.pitch_video_url}
                      className="w-full h-full object-cover"
                      poster="/api/placeholder/400/200"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Play className="w-12 h-12 text-gray-400" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <button className="bg-white bg-opacity-90 rounded-full p-3 hover:bg-opacity-100 transition-all">
                      <Play className="w-6 h-6 text-[#0F4241]" />
                    </button>
                  </div>
                </div>

                {/* Company Info */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-[#0F4241] mb-2 font-inter">
                    {pitch.company_name}
                  </h3>
                  
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                    {pitch.industry && (
                      <div className="flex items-center gap-1">
                        <Target className="w-4 h-4" />
                        {pitch.industry}
                      </div>
                    )}
                    {pitch.location && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {pitch.location}
                      </div>
                    )}
                  </div>

                  <p className="text-gray-700 text-sm font-inter line-clamp-3 mb-3">
                    {pitch.description || "No description available"}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      <span>Seeking: {formatCurrency(pitch.funding_amount)}</span>
                    </div>
                    {pitch.investment_stage && (
                      <span className="bg-[#0F4241] text-white px-2 py-1 rounded text-xs font-medium">
                        {pitch.investment_stage}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{pitch.views_count || 0} views</span>
                    <span>{pitch.likes_count || 0} likes</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button 
                    onClick={() => window.location.href = `/pitch/${pitch.id}`}
                    className="flex-1 bg-[#0F4241] text-white px-4 py-2 rounded-lg hover:bg-[#0A3736] transition-colors font-inter text-sm font-medium"
                  >
                    View Pitch
                  </button>
                  <button
                    onClick={() => handleMessageFounder(pitch.founder_id)}
                    className="bg-[#C2EA97] text-[#0F4241] px-4 py-2 rounded-lg hover:bg-[#B8E085] transition-colors font-inter text-sm font-medium flex items-center gap-1"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Message
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}