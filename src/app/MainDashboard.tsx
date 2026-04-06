"use client";

import React, { useState, useMemo } from 'react';
import { 
  Search, Briefcase, Clock, Users, Building, 
  CheckCircle2, HelpCircle, X, Sparkles,
  ChevronDown, DollarSign, Handshake, Filter, Plus, Trash2, User, 
  SlidersHorizontal, Banknote, Info, ShieldCheck, Zap, Coins, EyeOff, Target, 
  Star, Award, Video, FileText, CheckCircle, CircleDashed,
  Lock, Activity, MessageSquare, Play, Heart, Timer, Mic, TrendingUp, Grid, BookOpen, BarChart3,
  MapPin, Sparkles as SparkleIcon, ShoppingCart, ThumbsUp, ArrowRight, ShieldAlert, Cpu, Bell, Code
} from 'lucide-react';

import ReviewQueue from './ReviewQueue';

// --- NEW ADVANCED SKILL TAXONOMY ---
const SKILL_CATEGORIES = {
  "AI / Agentic": ["LangChain", "LLM Integration", "RAG Pipelines", "Prompt Engineering", "OpenAI API", "Agentic Workflows"],
  "Software Engineering": ["Frontend", "Backend", "Full Stack", "React", "Python", "Node.js", "TypeScript", "Mobile App"],
  "Design": ["UI/UX Design", "Graphic Design", "Product Design", "Brand Identity"],
  "Data & Cloud": ["Data Science", "DevOps", "AWS/Cloud", "Database Architecture", "Machine Learning"],
  "Growth & Marketing": ["Growth Hacking", "SEO", "Social Media", "Copywriting", "Performance Marketing"],
  "Product & Operations": ["Project Management", "Product Management", "Scrum Master", "Operations", "Strategy"],
  "Advisory": ["Mentor", "Startup Advisor", "Fractional CXO", "Fundraising Strategy"]
};

// Flattened skills for quick lookup
const ALL_SKILLS = Object.values(SKILL_CATEGORIES).flat();

const INDUSTRIES = ["Healthcare", "FinTech", "EdTech", "E-commerce", "AI/ML"];
const PROJECT_TYPES = ["SaaS", "Mobile App", "Hardware", "API/Infrastructure", "Marketplace"];
const SIZES = ["Single Founder", "2-4 people", "5-10 people", "10+ people"];
const HOUR_OPTIONS = [5, 10, 15, 20, 30, 40];
const FUNDING_STAGES = ["Bootstrapped", "Pre-Seed", "Seed", "Series A", "Series B+", "Not Seeking Funding"];
const PARTNERSHIP_NEEDS = ["API Integration", "B2B Distribution", "Co-marketing", "Data Sharing", "White-labeling", "Clinical Trials"];
const PARTNERSHIP_OFFERS = ["API Access", "Audience/Userbase", "Shared Infrastructure", "Revenue Share", "Joint Product", "Mentorship"];
const SENIORITY_LEVELS = ["Intern", "Junior", "Mid-Level", "Senior / Lead", "CXO / Co-founder"];
const COMPENSATION_TYPES = ["Equity", "Revenue Share", "Salary / Hourly", "Paid Internship", "Unpaid Internship"];

const CANDIDATES = [
  {
    id: "1",
    name: "Alex Rivera",
    title: "Senior Technical Product Manager",
    hoursAvailable: 15,
    seniority: "Senior / Lead",
    compensation: ["Salary / Hourly", "Equity"],
    skills: ["Project Management", "Scrum Master", "Product Management", "Strategy"],
    industryInterests: ["Healthcare", "FinTech"],
    bio: "Certified Scrum Master with 5 years experience managing SaaS product lifecycles. Looking to help an early-stage team get organized.",
    portfolio: "alexrivera.com",
    isPremium: true,
    isResident: true,
    belt: "Black",
    reviews: 14,
    completionRate: 100,
    productizedServices: [
      { title: "Agile Sprint Setup & Jira Audit", price: "$600", delivery: "72 hrs" },
      { title: "Weekly fractional PM (10 hrs)", price: "$1,200/wk", delivery: "Ongoing" }
    ]
  },
  {
    id: "2",
    name: "Sarah Chen",
    title: "AI Architect & Mentor",
    hoursAvailable: 10,
    seniority: "CXO / Co-founder",
    compensation: ["Equity", "Salary / Hourly"],
    skills: ["React", "Python", "RAG Pipelines", "LLM Integration", "Agentic Workflows"],
    industryInterests: ["EdTech", "AI/ML"],
    bio: "Ex-FAANG engineer offering architecture design, AI integration, and code-reviews for early stage companies.",
    portfolio: "github.com/schen",
    isPremium: true,
    isResident: false,
    belt: "Blue",
    reviews: 5,
    completionRate: 98,
    productizedServices: [
      { title: "System Architecture Review (2 hrs)", price: "$400", delivery: "48 hrs" },
      { title: "Customer Support RAG Bot Deployment", price: "$1,500", delivery: "5 Days" }
    ]
  },
  {
    id: "3",
    name: "Jordan Lee",
    title: "Growth Hacker Intern",
    hoursAvailable: 20,
    seniority: "Intern",
    compensation: ["Paid Internship", "Unpaid Internship"],
    skills: ["Social Media", "Graphic Design", "Copywriting", "Growth Hacking"],
    industryInterests: ["EdTech", "Healthcare"],
    bio: "Current senior looking to gain real-world experience completing micro-contracts and internships.",
    portfolio: "jordanlee.me",
    isPremium: false,
    isResident: false,
    belt: "White",
    reviews: 2,
    completionRate: 100,
    productizedServices: [] 
  }
];

// Mock user skills based on their registration profile
const CURRENT_USER_SKILLS = ["Growth Hacking", "Copywriting", "SEO", "Graphic Design", "Social Media", "Python"];

function VibrantPill({ label, isSelected, onClick, className = "" }: { label: string, isSelected: boolean, onClick: () => void, className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-sm font-semibold border transition-all shadow-sm flex items-center gap-1.5 ${
        isSelected 
          ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 border-transparent text-white shadow-md shadow-violet-500/30' 
          : 'bg-white border-slate-200 text-slate-700 hover:border-violet-300 hover:bg-violet-50'
      } ${className}`}
    >
      {label}
    </button>
  );
}

const HDLogo = () => (
  <div className="flex items-center gap-3 mb-8 px-4 mt-2">
    <div className="bg-[#E53935] p-1.5 rounded-2xl flex items-center justify-center w-11 h-11 shrink-0 shadow-sm border border-red-700/20">
      <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-white stroke-current stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 5v14" />
        <path d="M17 5v14" />
        <path d="M4 9h16" />
        <path d="M5 15h14" />
      </svg>
    </div>
    <div className="flex flex-col">
      <span className="text-lg font-extrabold tracking-widest text-slate-100 whitespace-nowrap leading-tight">
        HACKER DOJO
      </span>
      <span className="text-xs font-bold text-violet-400 tracking-wider">
        CoCreate OS
      </span>
    </div>
  </div>
);

const PaywallState = ({ title, featureName }: { title: string, featureName?: string }) => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8 max-w-5xl mx-auto mt-6">
    <div className="mb-8">
      <div className="w-16 h-16 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-violet-200">
        <Lock className="w-8 h-8" />
      </div>
      <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Unlock {title}</h2>
      <p className="text-slate-600 text-lg max-w-2xl mx-auto">
        This is a premium OS module. Upgrade your Hacker Dojo membership to instantly unlock the entire Career OS suite, claim cash contracts, and bypass the ATS.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full text-left">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl relative flex flex-col">
        <h3 className="text-xl font-bold text-slate-900 mb-1">Community Member</h3>
        <div className="mb-6">
          <span className="text-4xl font-black text-slate-900">$49</span><span className="text-slate-500 font-medium">/mo</span>
        </div>
        <p className="text-sm text-slate-600 mb-6 pb-6 border-b border-slate-100 min-h-[60px]">
          For remote builders who need digital leverage, network access, and the ability to claim remote contracts.
        </p>
        <ul className="space-y-4 mb-8 flex-1">
          <li className="flex items-start text-slate-700 font-medium text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" /> Full access to all Career OS Tools
          </li>
          <li className="flex items-start text-slate-700 font-medium text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" /> Ability to claim Remote Micro-Contracts
          </li>
          <li className="flex items-start text-slate-700 font-medium text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" /> Verified Profile + Video Pitch upload
          </li>
          <li className="flex items-start text-slate-700 font-medium text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" /> 20% discount on Accelerator Cohorts
          </li>
        </ul>
        <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-all shadow-md">
          Join Digital Community
        </button>
      </div>

      <div className="bg-gradient-to-b from-indigo-900 to-slate-900 rounded-3xl p-8 border border-indigo-700 shadow-2xl relative flex flex-col text-white transform md:-translate-y-4">
        <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
          The Ultimate Advantage
        </div>
        <h3 className="text-xl font-bold text-white mb-1">Resident Member</h3>
        <div className="mb-6">
          <span className="text-4xl font-black text-white">$150</span><span className="text-indigo-300 font-medium">/mo</span>
        </div>
        <p className="text-sm text-indigo-200 mb-6 pb-6 border-b border-indigo-800 min-h-[60px]">
          For serious founders and engineers who need a physical HQ, War Rooms, and priority "Local" directory status.
        </p>
        <ul className="space-y-4 mb-8 flex-1">
          <li className="flex items-start text-slate-200 font-medium text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 shrink-0 mt-0.5" /> Everything in Community, plus:
          </li>
          <li className="flex items-start text-white font-bold text-sm">
            <MapPin className="w-5 h-5 text-fuchsia-400 mr-3 shrink-0 mt-0.5" /> Claim exclusive [On-Site] Micro-Contracts
          </li>
          <li className="flex items-start text-white font-bold text-sm">
            <Building className="w-5 h-5 text-fuchsia-400 mr-3 shrink-0 mt-0.5" /> 24/7 Physical Access & Hardware Lab entry
          </li>
          <li className="flex items-start text-white font-bold text-sm">
            <Award className="w-5 h-5 text-fuchsia-400 mr-3 shrink-0 mt-0.5" /> Glowing [📍 Hacker Dojo Resident] profile badge
          </li>
        </ul>
        <button className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-violet-900/50">
          Become a Resident
        </button>
      </div>

    </div>
  </div>
);

export default function MainDashboard({ initialData, initialDrafts }: { initialData?: any[], initialDrafts?: any[] }) {
  const [activeTab, setActiveTab] = useState('projects');
  
  // Use live data from props if available, otherwise fallback
  const [startups, setStartups] = useState<any[]>(initialData || []);
  const [drafts, setDrafts] = useState<any[]>(initialDrafts || []);

  // Independent Dev Toggles for Sub Tier vs Belt Rank (Moved to hidden floating menu)
  const [userTier, setUserTier] = useState('community'); // 'free', 'community', 'resident'
  const [userBelt, setUserBelt] = useState('white'); // 'white', 'blue', 'black'
  const [isDevMenuOpen, setIsDevMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  const [searchMode, setSearchMode] = useState('expertise');
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);
  const [selectedStartup, setSelectedStartup] = useState<any>(null);
  
  const [followedStartups, setFollowedStartups] = useState<string[]>([]);
  const [investments, setInvestments] = useState<Record<string, number>>({});
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const [leadCaptureSuccess, setLeadCaptureSuccess] = useState(false);

  const [contractViewMode, setContractViewMode] = useState('all'); 
  
  const handleSignalInterest = (role: string) => {
    alert(`Signal Interest Sent! The founder of ${selectedStartup?.name} has been notified that you are interested in the ${role} position. They will review your Dojo profile and reach out if it's a match.`);
  };

  const handleActionPlaceholder = (action: string) => {
    alert(`${action} coming soon! We are currently in early-access mode. This feature will be unlocked in the next version of CoCreate OS.`);
  };

  // Talent Directory Category/Skill State
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string | null>(null);
  
  // Advanced Filter State for Micro-Contracts
  const [mcFilters, setMcFilters] = useState({
    rewardType: 'All', 
    location: 'All', 
    effort: 'All' 
  });

  const isPremium = userTier !== 'free';
  const isResident = userTier === 'resident';
  const isBlueBelt = userBelt === 'blue' || userBelt === 'black';

  const navGroups = [
    {
      label: "Town Square (Free)",
      items: [
        { id: 'projects', icon: Search, label: 'Startup Marketplace', premium: false },
        { id: 'talent', icon: User, label: 'Talent Directory', premium: false },
        { id: 'contracts', icon: Zap, label: 'Micro-Contracts Board', premium: false },
        { id: 'live_pitch', icon: Mic, label: 'Live Pitch Voting', premium: false },
        { id: 'why-different', icon: Sparkles, label: 'Why This Is Different', premium: false },
      ]
    },
    {
      label: "Career OS (Premium)",
      items: [
        { id: 'career_tools', icon: Grid, label: 'Career Tools', premium: true },
        { id: 'accelerators', icon: BookOpen, label: 'Accelerator Programs', premium: false },
        { id: 'review', icon: Activity, label: 'Review AI Updates', premium: true },
      ]
    }
  ];

  const [filters, setFilters] = useState<any>({
    roles: [], hours: [], seniority: [], compensation: [], industries: [], types: [], sizes: [], fundingStages: [], partnershipNeeds: [], partnershipOffers: [], searchQuery: ""
  });
  
  // Updated Talent Filters
  const [talentFilters, setTalentFilters] = useState<any>({
    skills: [], hours: [], seniority: [], compensation: [], industries: [], belts: [], premiumOnly: false, residentOnly: false, hasProductized: false, highReliability: false, searchQuery: ""
  });

  const handleFilterChange = (key: string, value: any) => setFilters((prev: any) => ({ ...prev, [key]: value }));
  const handleTalentFilterChange = (key: string, value: any) => setTalentFilters((prev: any) => ({ ...prev, [key]: value }));

  const toggleFollow = (e: any, startupId: string) => {
    e.stopPropagation();
    setFollowedStartups(prev => 
      prev.includes(startupId) ? prev.filter(id => id !== startupId) : [...prev, startupId]
    );
  };

  const handleInvestmentChange = async (startupId: string, amount: string) => {
    const value = Number(amount);
    setInvestments(prev => ({ ...prev, [startupId]: value }));
    try {
      await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ startupId, amount: value })
      });
    } catch (e) { console.error(e); }
  };

  const totalInvested = Object.values(investments).reduce((sum, val) => sum + val, 0);
  const budgetRemaining = 100000 - totalInvested;

  const activeProjectFilterCount = Object.keys(filters).reduce((acc, key) => {
    if (key !== 'searchQuery' && Array.isArray(filters[key])) return acc + filters[key].length;
    return acc;
  }, 0);

  const activeTalentFilterCount = Object.keys(talentFilters).reduce((acc, key) => {
    if (key !== 'searchQuery' && key !== 'premiumOnly' && key !== 'residentOnly' && key !== 'hasProductized' && key !== 'highReliability' && Array.isArray(talentFilters[key])) return acc + talentFilters[key].length;
    if ((key === 'premiumOnly' || key === 'residentOnly' || key === 'hasProductized' || key === 'highReliability') && talentFilters[key]) return acc + 1;
    return acc;
  }, 0);

  const getNeedStatus = (startup: any, selectedSkills: string[], selectedHours: number[]) => {
    if (!selectedSkills || selectedSkills.length === 0) return null;
    let hasExpressed = false, hasAssumed = false, hasMismatch = false;

    const lookingFor = startup.lookingFor || [];
    const team = startup.team || [];

    for (const skill of selectedSkills) {
      const explicitNeed = lookingFor.find((req: any) => req.role === skill);
      if (explicitNeed) {
        if (selectedHours.length === 0 || explicitNeed.hours.some((h: any) => selectedHours.includes(h))) hasExpressed = true;
        else hasMismatch = true;
      } else if (!team.includes(skill)) {
        hasAssumed = true;
      }
    }
    if (hasExpressed) return 'EXPRESSED';
    if (hasAssumed) return 'ASSUMED';
    if (hasMismatch) return 'EXPRESSED_HOURS_MISMATCH';
    return 'FILLED'; 
  };

  const filteredAndSortedStartups = useMemo(() => {
    return startups.filter(startup => {
      if (filters.searchQuery && !startup.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) && !startup.description.toLowerCase().includes(filters.searchQuery.toLowerCase())) return false;
      if (filters.industries.length > 0 && !filters.industries.includes(startup.industry)) return false;
      if (filters.types.length > 0 && !filters.types.includes(startup.type)) return false;
      if (filters.sizes.length > 0 && !filters.sizes.includes(startup.size)) return false;

      if (searchMode === 'expertise') {
        if (filters.roles.length > 0) {
          const needStatus = getNeedStatus(startup, filters.roles, filters.hours);
          if (needStatus === 'FILLED' || needStatus === 'EXPRESSED_HOURS_MISMATCH') return false; 
        }
      } else if (searchMode === 'investment') {
        if (filters.fundingStages.length > 0 && !filters.fundingStages.includes(startup.fundingStage)) return false;
      } else if (searchMode === 'partnership') {
        const interests = startup.partnershipInterests || [];
        const offers = startup.partnershipOffers || [];
        if (filters.partnershipNeeds.length > 0 && !interests.some((p: any) => filters.partnershipNeeds.includes(p))) return false;
        if (filters.partnershipOffers.length > 0 && !offers.some((p: any) => filters.partnershipOffers.includes(p))) return false;
      }
      return true;
    }).sort((a, b) => {
      if (searchMode === 'expertise' && filters.roles.length > 0) {
        const statusA = getNeedStatus(a, filters.roles, filters.hours);
        const statusB = getNeedStatus(b, filters.roles, filters.hours);
        if (statusA === 'EXPRESSED' && statusB !== 'EXPRESSED') return -1;
        if (statusA !== 'EXPRESSED' && statusB === 'EXPRESSED') return 1;
      }
      return 0;
    });
  }, [startups, filters, searchMode]);

  const filteredCandidates = useMemo(() => {
    return CANDIDATES.filter(c => {
      if (talentFilters.searchQuery && !c.name.toLowerCase().includes(talentFilters.searchQuery.toLowerCase()) && !c.title.toLowerCase().includes(talentFilters.searchQuery.toLowerCase())) return false;
      
      if (talentFilters.skills.length > 0) {
        const candidateSkillsAndTitle = [...c.skills, c.title].map(s => s.toLowerCase());
        const hasAllSkills = talentFilters.skills.every((skill: string) => 
          candidateSkillsAndTitle.some(cs => cs.includes(skill.toLowerCase()))
        );
        if (!hasAllSkills) return false;
      }

      if (talentFilters.hours.length > 0 && !talentFilters.hours.includes(c.hoursAvailable)) return false;
      if (talentFilters.seniority.length > 0 && !talentFilters.seniority.includes(c.seniority)) return false;
      if (talentFilters.compensation.length > 0 && !talentFilters.compensation.some((comp: string) => c.compensation.includes(comp))) return false;
      if (talentFilters.industries.length > 0 && !talentFilters.industries.some((i: string) => c.industryInterests.includes(i))) return false;
      if (talentFilters.belts.length > 0 && !talentFilters.belts.includes(c.belt)) return false;
      if (talentFilters.premiumOnly && !c.isPremium) return false;
      if (talentFilters.residentOnly && !c.isResident) return false;
      
      if (talentFilters.hasProductized && (!c.productizedServices || c.productizedServices.length === 0)) return false;
      if (talentFilters.highReliability && (c.completionRate === undefined || c.completionRate < 90)) return false;

      return true;
    });
  }, [talentFilters]);

  const aggregatedContracts = useMemo(() => {
    return startups.flatMap(s => 
      (s.microContracts || []).map((mc: any) => ({ 
        ...mc, 
        startupId: s.id,
        startupName: s.name, 
        startupLogo: s.logo,
        startupDescription: s.description,
        paymentVerified: s.paymentVerified 
      }))
    );
  }, [startups]);

  const displayedContracts = useMemo(() => {
    let base = aggregatedContracts;
    
    if (contractViewMode === 'matches') {
      base = base.filter(c => c.tags && c.tags.some((tag: any) => CURRENT_USER_SKILLS.includes(tag)));
    }

    if (mcFilters.rewardType !== 'All') {
      base = base.filter(c => c.type === mcFilters.rewardType);
    }
    if (mcFilters.location !== 'All') {
      if (mcFilters.location === 'On-Site') base = base.filter(c => c.requiresResident);
      if (mcFilters.location === 'Remote') base = base.filter(c => !c.requiresResident);
    }
    if (mcFilters.effort !== 'All') {
      base = base.filter(c => c.effortLevel === mcFilters.effort);
    }

    return base;
  }, [aggregatedContracts, contractViewMode, mcFilters]);

  const LeadCaptureModal = () => {
    if (!showLeadCapture) return null;
    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-sm">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center relative overflow-hidden">
          <button onClick={() => setShowLeadCapture(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900">
            <X className="w-5 h-5"/>
          </button>
          
          {!leadCaptureSuccess ? (
            <>
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Investments Locked! 🚀</h2>
              <p className="text-slate-600 mb-8">
                You've allocated ${totalInvested.toLocaleString()} in Phantom Equity. Enter your email to claim your <strong>Investor Portfolio</strong> and get early-access alerts if your startups start hiring.
              </p>
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button 
                  onClick={() => setLeadCaptureSuccess(true)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition-all shadow-md"
                >
                  Claim My Portfolio
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-4">We'll also create your free CoCreate Guest Account.</p>
            </>
          ) : (
            <>
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">You're on the Cap Table.</h2>
              <p className="text-slate-600 mb-8">
                Check your email for your receipt. Enjoy the rest of Demo Night!
              </p>
              <button 
                onClick={() => {
                  setShowLeadCapture(false);
                  setLeadCaptureSuccess(false);
                  setActiveTab('projects');
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-md"
              >
                Back to Town Square
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  const StartupModal = () => {
    if (!selectedStartup) return null;
    return (
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col relative my-auto">
          <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-100 p-6 flex items-start justify-between z-10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-700 flex items-center justify-center font-bold text-3xl shadow-sm border border-violet-200">
                {selectedStartup.logo}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 leading-tight">{selectedStartup.name}</h2>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-500 mt-1">
                  <span className="bg-slate-100 px-2.5 py-0.5 rounded-full">{selectedStartup.industry}</span>
                  <span>•</span>
                  <span>{selectedStartup.size}</span>
                  <span>•</span>
                  <span className={`${selectedStartup.fundingStage === 'Not Seeking Funding' ? 'text-slate-500' : 'text-emerald-600'}`}>
                    {selectedStartup.fundingStage}
                  </span>
                </div>
              </div>
            </div>
            <button onClick={() => setSelectedStartup(null)} className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900 rounded-full transition-colors">
              <X className="w-6 h-6"/>
            </button>
          </div>

          <div className="p-6 md:p-8 space-y-10">
            <section>
              <h3 className="text-lg font-bold text-slate-900 mb-2">About the Project</h3>
              <p className="text-slate-600 leading-relaxed">{selectedStartup.description}</p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="bg-violet-50 rounded-xl p-6 border border-violet-100">
                <h3 className="text-lg font-bold text-violet-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-violet-500" /> Talent Required
                </h3>
                {(selectedStartup.lookingFor || []).length > 0 ? (
                  <div className="space-y-4">
                    {selectedStartup.lookingFor.map((req: any, i: number) => (
                      <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-violet-100">
                        <div className="font-bold text-slate-900 flex justify-between">
                          {req.role}
                          <span className="text-xs font-semibold text-violet-700 bg-violet-100 px-2 py-1 rounded">{req.hours.join(', ')} hrs/wk</span>
                        </div>
                        <div className="mt-2 text-sm text-slate-600 space-y-1.5">
                          <p><span className="font-medium text-slate-700">Level:</span> {req.seniority.join(', ')}</p>
                          <p><span className="font-medium text-slate-700">Comp:</span> {req.compensation.join(', ')}</p>
                        </div>
                        <button className="w-full mt-3 bg-violet-600 hover:bg-violet-700 text-white font-medium py-2 rounded-lg text-sm transition-colors">
                          Signal Interest
                        </button>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-sm text-violet-700">Team is currently full.</p>}
              </section>

              <section className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-slate-500" /> Milestones & Roadmap
                </h3>
                {selectedStartup.milestones && selectedStartup.milestones.length > 0 ? (
                  <div className="space-y-4">
                    {selectedStartup.milestones.map((ms: any, i: number) => (
                      <div key={i} className="flex gap-3 relative">
                        {i !== selectedStartup.milestones.length - 1 && (
                          <div className="absolute top-6 left-2.5 w-[2px] h-full bg-slate-200 -z-10"></div>
                        )}
                        <div className="mt-0.5">
                          {ms.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-emerald-500 bg-slate-50" />
                          ) : (
                            <CircleDashed className="w-5 h-5 text-indigo-400 bg-slate-50" />
                          )}
                        </div>
                        <div>
                          <p className={`font-semibold text-sm ${ms.status === 'completed' ? 'text-slate-800' : 'text-slate-600'}`}>{ms.title}</p>
                          <p className="text-xs text-slate-500">{ms.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-sm text-slate-500">No milestones published.</p>}
              </section>
            </div>

            <section>
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-fuchsia-500" /> Micro-Contracts Available
              </h3>
              {selectedStartup.microContracts && selectedStartup.microContracts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedStartup.microContracts.map((mc: any, i: number) => (
                    <div key={i} className="border border-slate-200 rounded-xl p-5 hover:border-fuchsia-300 transition-colors relative overflow-hidden">
                      {mc.requiresResident && (
                        <div className="absolute top-0 right-0 bg-indigo-100 text-indigo-800 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-bl-lg flex items-center gap-1 border-b border-l border-indigo-200">
                          <MapPin className="w-3 h-3" /> On-Site
                        </div>
                      )}
                      <div className="flex justify-between items-start mb-2 pr-12">
                        <h4 className="font-bold text-slate-800 leading-tight">{mc.title}</h4>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shrink-0 ${mc.type === 'Cash' ? 'bg-emerald-100 text-emerald-800' : 'bg-fuchsia-100 text-fuchsia-800'}`}>
                          {mc.type}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-4">Est. {mc.hoursToComplete} hours</p>
                      <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg flex items-center gap-2 mb-4">
                        <Award className="w-4 h-4 text-fuchsia-600 shrink-0" />
                        <span className="text-sm font-medium text-slate-700">Reward: {mc.reward}</span>
                      </div>
                      <button className="w-full text-center text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-800 border border-fuchsia-200 hover:bg-fuchsia-50 py-2 rounded-lg transition-colors">
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 border-dashed rounded-xl p-6 text-center">
                  <p className="text-sm text-slate-500">No Micro-Contracts currently available.</p>
                </div>
              )}
            </section>
            
            <section className="border-t border-slate-200 pt-8">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Handshake className="w-5 h-5 text-blue-500" /> Partnership Goals
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">We Are Looking For</h4>
                  {(selectedStartup.partnershipInterests || []).length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedStartup.partnershipInterests.map((p: any) => <span key={p} className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">{p}</span>)}
                    </div>
                  ) : <p className="text-sm text-slate-500">None stated.</p>}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">We Can Offer</h4>
                  {(selectedStartup.partnershipOffers || []).length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedStartup.partnershipOffers.map((p: any) => <span key={p} className="bg-indigo-50 text-indigo-700 text-sm px-3 py-1 rounded-full font-medium">{p}</span>)}
                    </div>
                  ) : <p className="text-sm text-slate-500">None stated.</p>}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {

    // --- NEW VIEW: WHY THIS IS DIFFERENT ---
    if (activeTab === 'why-different') {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 pb-20">
           <div className="text-center max-w-3xl mx-auto mb-16">
             <span className="bg-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4 inline-block">
               The Dojo Difference
             </span>
             <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Stop Renting Hands. <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600">Build Your Core Team.</span></h1>
             <p className="text-xl text-slate-600 leading-relaxed">
               CoCreate isn't a freelancer gig board. It's an exclusive ecosystem designed for Silicon Valley founders to test, vet, and hire elite technical talent through guaranteed execution.
             </p>
           </div>

           {/* Core Value Props Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Paid Technical Auditions</h3>
                <p className="text-slate-600 leading-relaxed">
                  Stop wasting hours reviewing resumes and conducting LeetCode whiteboarding sessions. Post a $500 Micro-Contract for a real problem in your backlog. Watch how the candidate communicates, codes, and handles feedback. <strong>If they crush it, hire them full-time.</strong>
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <div className="w-12 h-12 bg-fuchsia-100 text-fuchsia-600 rounded-xl flex items-center justify-center mb-6">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Zero-Onboarding Context</h3>
                <p className="text-slate-600 leading-relaxed">
                  The hidden cost of traditional gig platforms is spending 3 days explaining your tech stack to a remote freelancer. Dojo Builders already speak your language. When you need a RAG pipeline optimized, you're matched with an architect who already knows LangChain. 
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Community Accountability</h3>
                <p className="text-slate-600 leading-relaxed">
                  Anonymous gig workers flake. Dojo Builders don't. Quality and reliability are enforced by the <strong>Belt System</strong>. If a Blue Belt ghosts you on a contract, they lose their ranking, their badges, and their reputation within the community.
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Built-in IP Protection</h3>
                <p className="text-slate-600 leading-relaxed">
                  Enterprise-grade legal protection without the lawyer fees. When a builder clicks "Claim" on your Micro-Contract, they automatically sign a digital NDA and assign all resulting Intellectual Property directly to your startup.
                </p>
              </div>
           </div>

           {/* Comparison Table */}
           <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full pointer-events-none"></div>
             <h2 className="text-3xl font-extrabold mb-10 text-center relative z-10">The Market Comparison</h2>
             
             <div className="relative z-10 overflow-x-auto">
               <table className="w-full text-left border-collapse">
                 <thead>
                   <tr>
                     <th className="pb-6 px-4 font-bold text-slate-400 uppercase tracking-wider text-sm w-1/3 border-b border-slate-800">Feature</th>
                     <th className="pb-6 px-4 font-bold text-slate-400 uppercase tracking-wider text-sm w-1/3 border-b border-slate-800">Fiverr / Upwork</th>
                     <th className="pb-6 px-4 font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 uppercase tracking-wider text-sm w-1/3 border-b border-slate-800">Hacker Dojo CoCreate</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-800/50">
                   <tr>
                     <td className="py-6 px-4 font-medium text-slate-300">Talent Vetting</td>
                     <td className="py-6 px-4 text-slate-500">Self-reported reviews</td>
                     <td className="py-6 px-4 text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Verified Portfolio Katas</td>
                   </tr>
                   <tr>
                     <td className="py-6 px-4 font-medium text-slate-300">Contract Currency</td>
                     <td className="py-6 px-4 text-slate-500">Cash Only</td>
                     <td className="py-6 px-4 text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Cash, Equity, or Reputation</td>
                   </tr>
                   <tr>
                     <td className="py-6 px-4 font-medium text-slate-300">On-Site Collaboration</td>
                     <td className="py-6 px-4 text-slate-500">100% Remote</td>
                     <td className="py-6 px-4 text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Verified Local Residents</td>
                   </tr>
                   <tr>
                     <td className="py-6 px-4 font-medium text-slate-300">Primary Goal</td>
                     <td className="py-6 px-4 text-slate-500">Outsourcing cheap labor</td>
                     <td className="py-6 px-4 text-emerald-400 font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Finding a Technical Co-founder</td>
                   </tr>
                 </tbody>
               </table>
             </div>

             <div className="mt-12 text-center relative z-10">
               <button 
                 onClick={() => setActiveTab('contracts')}
                 className="bg-white text-slate-900 hover:bg-slate-100 font-bold py-4 px-8 rounded-xl transition-all shadow-lg text-lg inline-flex items-center gap-2"
               >
                 Post Your First Micro-Contract <ArrowRight className="w-5 h-5" />
               </button>
             </div>
           </div>
        </div>
      );
    }

    // --- TOWN SQUARE: PROJECTS (Startup Marketplace) ---
    if (activeTab === 'projects') {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-slate-900">
                Startup Marketplace
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl">
                Explore the Startup Marketplace. Find teams that need your skills, or founders to partner with.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button 
                onClick={() => setActiveTab('why-different')}
                className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold px-5 py-3.5 rounded-xl shadow-sm transition-colors flex-1 md:flex-none whitespace-nowrap"
              >
                <Sparkles className="w-5 h-5 text-violet-500" /> The Dojo Difference
              </button>
              <button 
                onClick={() => setActiveTab('post')}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-colors flex-1 md:flex-none whitespace-nowrap"
              >
                <Plus className="w-5 h-5" /> List Your Startup
              </button>
            </div>
          </div>

          <div className="flex mb-8">
            <div className="bg-slate-950 p-2 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.08)] border border-slate-800 inline-flex flex-col sm:flex-row w-full sm:w-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 pointer-events-none"></div>
              <button 
                onClick={() => setSearchMode('expertise')}
                className={`relative z-10 flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold text-sm transition-all ${searchMode === 'expertise' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800/80'}`}
              >
                <Briefcase className="w-4 h-4" /> Offering Expertise
              </button>
              <button 
                onClick={() => setSearchMode('investment')}
                className={`relative z-10 flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold text-sm transition-all ${searchMode === 'investment' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800/80'}`}
              >
                <DollarSign className="w-4 h-4" /> Looking to Invest
              </button>
              <button 
                onClick={() => setSearchMode('partnership')}
                className={`relative z-10 flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold text-sm transition-all ${searchMode === 'partnership' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800/80'}`}
              >
                <Handshake className="w-4 h-4" /> Find Partnerships
              </button>
            </div>
          </div>

          <div className="mb-6 relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search startups by name or keywords..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none text-slate-900 bg-white"
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
            />
          </div>

          <div className="mb-8 bg-indigo-50/50 border border-indigo-100 rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex-1 w-full">
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="text-xs font-bold text-indigo-800 uppercase tracking-wider">
                    {searchMode === 'expertise' && 'Quick Select: Needed Skills'}
                    {searchMode === 'investment' && 'Quick Select: Stage'}
                    {searchMode === 'partnership' && 'Open to Partnerships Regarding'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(searchMode === 'expertise' ? Object.keys(SKILL_CATEGORIES) : searchMode === 'investment' ? FUNDING_STAGES : PARTNERSHIP_NEEDS).map(opt => {
                    const filterKey = searchMode === 'expertise' ? 'roles' : searchMode === 'investment' ? 'fundingStages' : 'partnershipNeeds';
                    const isSelected = (filters[filterKey] || []).includes(opt);
                    return (
                      <VibrantPill 
                        key={opt} label={opt} isSelected={isSelected} 
                        onClick={() => handleFilterChange(filterKey, isSelected ? filters[filterKey].filter((x: any) => x !== opt) : [...(filters[filterKey] || []), opt])} 
                      />
                    );
                  })}
                </div>
              </div>
              <button
                onClick={() => setIsAdvancedFiltersOpen(!isAdvancedFiltersOpen)}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-indigo-200 rounded-xl font-semibold text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300 transition-colors shrink-0 w-full sm:w-auto shadow-sm"
              >
                <SlidersHorizontal className="w-4 h-4" />
                ≡ {isAdvancedFiltersOpen ? 'Less Filters' : 'More Filters'}
                {activeProjectFilterCount > 0 && (
                  <span className="bg-violet-600 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                    {activeProjectFilterCount}
                  </span>
                )}
              </button>
            </div>

            {isAdvancedFiltersOpen && (
              <div className="p-5 md:p-6 bg-white border-t border-indigo-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {searchMode === 'expertise' && (
                  <>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Target Seniority</h4>
                      <div className="flex flex-wrap gap-2">
                        {SENIORITY_LEVELS.map(opt => (
                          <VibrantPill key={opt} label={opt} isSelected={filters.seniority.includes(opt)} onClick={() => handleFilterChange('seniority', filters.seniority.includes(opt) ? filters.seniority.filter((x: any)=>x!==opt) : [...filters.seniority, opt])} />
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Availability</h4>
                      <div className="flex flex-wrap gap-2">
                        {HOUR_OPTIONS.map(opt => (
                          <VibrantPill key={opt} label={`${opt} hrs`} isSelected={filters.hours.includes(opt)} onClick={() => handleFilterChange('hours', filters.hours.includes(opt) ? filters.hours.filter((x: any)=>x!==opt) : [...filters.hours, opt])} />
                        ))}
                      </div>
                    </div>
                  </>
                )}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Industry</h4>
                  <div className="flex flex-wrap gap-2">
                    {INDUSTRIES.map(opt => (
                      <VibrantPill key={opt} label={opt} isSelected={filters.industries.includes(opt)} onClick={() => handleFilterChange('industries', filters.industries.includes(opt) ? filters.industries.filter((x: any)=>x!==opt) : [...filters.industries, opt])} />
                    ))}
                  </div>
                </div>
                <div className="col-span-full flex justify-end pt-4 border-t border-slate-100">
                    <button 
                      onClick={() => setFilters({ roles: [], seniority: [], compensation: [], fundingStages: [], partnershipNeeds: [], partnershipOffers: [], industries: [], hours: [], types: [], sizes: [], searchQuery: "" })}
                      className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                    >
                      Clear All Filters
                    </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between items-end mb-4">
            <h2 className="text-xl font-bold text-slate-900">Matches ({filteredAndSortedStartups.length})</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAndSortedStartups.map(startup => {
              let cardHeader = null;
              if (searchMode === 'expertise' && filters.roles.length > 0) {
                const needStatus = getNeedStatus(startup, filters.roles, filters.hours);
                const matchingExplicit = (startup.lookingFor || [])[0]; 
                if (needStatus === 'EXPRESSED') {
                  cardHeader = (
                    <div className="bg-emerald-50 border-b border-emerald-100 px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider truncate">Seeking {matchingExplicit?.role}</span>
                      </div>
                    </div>
                  );
                }
              }

              return (
                <div 
                  key={startup.id} 
                  onClick={() => setSelectedStartup(startup)}
                  className="bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-slate-200 flex flex-col overflow-hidden group cursor-pointer relative"
                >
                  <div className="absolute top-4 right-4 flex flex-col items-end gap-2 z-10">
                    <button
                      onClick={(e) => toggleFollow(e, startup.id)}
                      className={`p-2 rounded-full border shadow-sm transition-all ${followedStartups.includes(startup.id) ? 'bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100' : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200'}`}
                      title={followedStartups.includes(startup.id) ? "Unfollow" : "Track for early alerts"}
                    >
                      <Heart className={`w-4 h-4 ${followedStartups.includes(startup.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {cardHeader}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start gap-4 mb-3 pr-10">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-700 flex items-center justify-center font-bold text-xl shrink-0 shadow-inner">
                        {startup.logo}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900 leading-tight group-hover:text-violet-600 transition-colors">{startup.name}</h3>
                        <div className="flex items-center flex-wrap gap-2 text-xs font-medium mt-1.5">
                          {startup.verifiedBy ? (
                            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200 flex items-center gap-1 font-bold">
                              🏛️ Verified: {startup.verifiedBy}
                            </span>
                          ) : (
                            <span className="bg-slate-50 text-slate-500 px-2 py-0.5 rounded border border-slate-200 flex items-center gap-1 font-bold">
                              🌐 Independent
                            </span>
                          )}
                          <span className="text-slate-400 hidden sm:inline">• {startup.industry}</span>
                        </div>
                      </div>
                    </div>
                    
                    {startup.paymentVerified && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" /> Payment Verified
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-50 border border-slate-200">
                          💰 ${startup.totalSpent.toLocaleString()}+ Spent
                        </span>
                        {startup.rating && (
                           <span className="inline-flex items-center gap-1 text-amber-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-amber-50 border border-amber-200">
                             <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {startup.rating}
                           </span>
                        )}
                      </div>
                    )}
                    
                    {startup.isPitchingTonight && (
                      <div className="mb-3">
                        <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                          <Mic className="w-3 h-3" /> Pitching Tonight
                        </span>
                      </div>
                    )}

                    <p className="text-sm text-slate-600 mb-4 flex-1 line-clamp-3">{startup.description}</p>
                    
                    <div className="space-y-3 pt-4 border-t border-slate-100 text-sm text-slate-600">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-rose-400" /> 
                          <span className="font-medium text-slate-700">Traction:</span> 
                          {(startup.followers || 0) + (followedStartups.includes(startup.id) ? 1 : 0)} Tracking
                        </div>
                      </div>

                      {(startup.microContracts || []).length > 0 && (
                        <div className="flex items-center gap-2 text-fuchsia-600 font-medium bg-fuchsia-50/50 p-2 rounded-lg border border-fuchsia-100">
                          <Target className="w-4 h-4" /> {startup.microContracts.length} Micro-Contracts open
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-slate-400" /> {startup.size}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // --- TOWN SQUARE: TALENT DIRECTORY (NEW CASCADING FILTERS) ---
    if (activeTab === 'talent') {
      return (
         <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
           <div className="mb-8">
             <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-slate-900">Talent Directory</h1>
             <p className="text-lg text-slate-600">Search the database of vetted professionals and Hacker Dojo builders.</p>
           </div>
           
           <div className="mb-6 relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search candidates by name or title..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none text-slate-900 bg-white"
                value={talentFilters.searchQuery}
                onChange={(e) => handleTalentFilterChange('searchQuery', e.target.value)}
              />
            </div>

            <div className="mb-8 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
              <div className="p-4 sm:p-5 flex flex-col gap-4">
                
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full">
                  <div className="flex-1 w-full">
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Step 1: Select Category</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(SKILL_CATEGORIES).map((category: any) => {
                        const isSelected = activeCategoryFilter === category;
                        return (
                          <VibrantPill 
                            key={category} label={category} isSelected={isSelected} 
                            onClick={() => setActiveCategoryFilter(isSelected ? null : category)} 
                          />
                        );
                      })}
                    </div>
                  </div>
                  <button
                    onClick={() => setIsAdvancedFiltersOpen(!isAdvancedFiltersOpen)}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition-colors shrink-0 w-full sm:w-auto shadow-sm"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    ≡ {isAdvancedFiltersOpen ? 'Less Filters' : 'More Filters'}
                    {activeTalentFilterCount > 0 && (
                      <span className="bg-violet-600 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                        {activeTalentFilterCount}
                      </span>
                    )}
                  </button>
                </div>

                {activeCategoryFilter && (
                  <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 mt-2">
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="text-xs font-bold text-indigo-800 uppercase tracking-wider">Step 2: Filter by Specific Skill</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(SKILL_CATEGORIES as any)[activeCategoryFilter].map((skill: any) => {
                        const isSelected = talentFilters.skills.includes(skill);
                        return (
                          <button
                            key={skill}
                            onClick={() => handleTalentFilterChange('skills', isSelected ? talentFilters.skills.filter((x: any) => x !== skill) : [...talentFilters.skills, skill])}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors border ${isSelected ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm' : 'bg-white text-indigo-900 border-indigo-200 hover:bg-indigo-100'}`}
                          >
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />}{skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {isAdvancedFiltersOpen && (
                <div className="p-5 md:p-6 bg-slate-50 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Engagement & Status</h4>
                      <div className="flex flex-wrap gap-3">
                        <VibrantPill label="📍 Local Resident Only" isSelected={talentFilters.residentOnly} onClick={() => handleTalentFilterChange('residentOnly', !talentFilters.residentOnly)} />
                        <VibrantPill label="🎥 Premium Video Only" isSelected={talentFilters.premiumOnly} onClick={() => handleTalentFilterChange('premiumOnly', !talentFilters.premiumOnly)} />
                      </div>
                   </div>
                   <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Hiring Signal</h4>
                      <div className="flex flex-wrap gap-3">
                        <VibrantPill 
                          label="📦 Offers Productized Packages" 
                          isSelected={talentFilters.hasProductized} 
                          onClick={() => handleTalentFilterChange('hasProductized', !talentFilters.hasProductized)} 
                          className={talentFilters.hasProductized ? "!from-emerald-500 !to-emerald-600 !shadow-emerald-500/30" : ""}
                        />
                        <VibrantPill 
                          label="⭐ High Reliability (>90% Completion)" 
                          isSelected={talentFilters.highReliability} 
                          onClick={() => handleTalentFilterChange('highReliability', !talentFilters.highReliability)} 
                          className={talentFilters.highReliability ? "!from-amber-500 !to-orange-500 !shadow-amber-500/30" : ""}
                        />
                      </div>
                   </div>
                   
                   {(talentFilters.skills.length > 0 || talentFilters.premiumOnly || talentFilters.residentOnly || talentFilters.hasProductized || talentFilters.highReliability) && (
                     <div className="col-span-full flex justify-end pt-4 border-t border-slate-200">
                        <button 
                          onClick={() => {
                            setTalentFilters({ skills: [], hours: [], seniority: [], compensation: [], industries: [], belts: [], premiumOnly: false, residentOnly: false, hasProductized: false, highReliability: false, searchQuery: "" });
                            setActiveCategoryFilter(null);
                          }}
                          className="text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors"
                        >
                          Clear All Filters
                        </button>
                     </div>
                   )}
                </div>
              )}
            </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
             {filteredCandidates.map(candidate => (
               <div key={candidate.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-slate-200 p-6 flex flex-col relative overflow-hidden group">
                 <div className="absolute top-0 right-0 flex flex-col items-end gap-1">
                   {candidate.isPremium && (
                     <div className="bg-gradient-to-l from-amber-200 to-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-bl-lg flex items-center gap-1 shadow-sm border-b border-l border-amber-300">
                       <Star className="w-3 h-3 fill-amber-700" /> Premium
                     </div>
                   )}
                   {candidate.isResident && (
                     <div className="bg-gradient-to-l from-indigo-200 to-indigo-100 text-indigo-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-l-lg flex items-center gap-1 shadow-sm border-y border-l border-indigo-300 mt-1">
                       <MapPin className="w-3 h-3" /> Dojo Resident
                     </div>
                   )}
                 </div>

                 <div className="flex items-start gap-4 mb-4 mt-2">
                   <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200 relative">
                     <User className="w-7 h-7 text-slate-400" />
                     {candidate.belt !== 'None' && (
                       <div className={`absolute -bottom-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white shadow-sm
                         ${candidate.belt === 'Black' ? 'bg-slate-900 text-slate-100' : candidate.belt === 'Blue' ? 'bg-blue-600 text-white' : 'bg-slate-300 text-slate-600'}`} title={`${candidate.belt} Belt Rank`}>
                         <Award className="w-4 h-4" />
                       </div>
                     )}
                   </div>
                   <div>
                     <h3 className="font-bold text-lg text-slate-900 group-hover:text-violet-600 transition-colors">{candidate.name}</h3>
                     <div className="flex flex-wrap items-center gap-2 text-sm mt-0.5">
                       <span className="font-medium text-slate-700">{candidate.title}</span>
                     </div>
                   </div>
                 </div>
                 
                 <p className="text-sm text-slate-600 mb-4 flex-1 leading-relaxed line-clamp-3">{candidate.bio}</p>
                 
                 <div className="flex flex-wrap gap-1.5 mb-5">
                   {candidate.skills.slice(0, 4).map(s => <span key={s} className="bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">{s}</span>)}
                   {candidate.skills.length > 4 && <span className="bg-slate-50 border border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">+{candidate.skills.length - 4}</span>}
                 </div>

                 {candidate.productizedServices && candidate.productizedServices.length > 0 && (
                   <div className="mb-5 pt-4 border-t border-slate-100">
                     <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Productized Packages</span>
                     <div className="space-y-2">
                       {candidate.productizedServices.map((pkg, i) => (
                         <div key={i} className="flex justify-between items-center bg-emerald-50/50 border border-emerald-100 rounded-lg p-3 hover:border-emerald-300 transition-colors cursor-pointer group/pkg">
                           <div>
                             <div className="font-bold text-emerald-900 text-sm group-hover/pkg:text-emerald-700 transition-colors">{pkg.title}</div>
                             <div className="text-xs text-emerald-600 flex items-center gap-1 mt-0.5"><Clock className="w-3 h-3"/> {pkg.delivery} delivery</div>
                           </div>
                           <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 px-3 rounded-lg text-sm transition-colors shadow-sm shrink-0 flex items-center gap-1">
                             {pkg.price} <ShoppingCart className="w-3 h-3"/>
                           </button>
                         </div>
                       ))}
                     </div>
                   </div>
                 )}

                 <div className="mt-auto space-y-3 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-inner">
                   {candidate.isPremium && (
                     <div className="flex items-center justify-center gap-2 text-sm font-bold text-violet-700 bg-violet-100/50 p-2 rounded-lg border border-violet-200 mb-3 cursor-pointer hover:bg-violet-100 transition-colors">
                       <Video className="w-4 h-4" /> Watch Intro Video
                     </div>
                   )}
                   <div className="flex justify-between items-center text-sm text-slate-700">
                     <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-slate-400" /> <span className="font-medium">{candidate.hoursAvailable} hrs/wk</span></span>
                     {candidate.completionRate && (
                       <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200"><CheckCircle2 className="w-3 h-3"/> {candidate.completionRate}% Completion</span>
                     )}
                   </div>
                   <div className="flex items-center gap-2 text-sm text-slate-700 pt-2 border-t border-slate-200 mt-2">
                     <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                     <span className="font-medium">{candidate.reviews} Verified Micro-Contracts</span>
                   </div>
                 </div>

                 <button className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-3 font-semibold transition-colors shadow-sm">
                   View Profile
                 </button>
               </div>
             ))}
           </div>
         </div>
      );
    }

    // --- TOWN SQUARE: POST PROJECT ---
    if (activeTab === 'post') {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 pb-32">
           <div className="mb-10">
             <h1 className="text-4xl font-extrabold text-slate-900 mb-2">List Your Startup</h1>
             <p className="text-lg text-slate-600">Join the Hacker Dojo ecosystem and start hiring elite technical talent.</p>
           </div>
           
           <form 
             onSubmit={async (e) => {
               e.preventDefault();
               const formData = new FormData(e.currentTarget);
               const data = {
                 name: formData.get('name'),
                 description: formData.get('description'),
                 industry: formData.get('industry'),
                 type: formData.get('type'),
                 size: formData.get('size'),
                 logo: (formData.get('name') as string)?.charAt(0) || "S",
               };

               try {
                 const res = await fetch('/api/startups', {
                   method: 'POST',
                   headers: { 'Content-Type': 'application/json' },
                   body: JSON.stringify(data),
                 });
                 if (res.ok) {
                   const newStartup = await res.json();
                   setStartups([...startups, newStartup]);
                   setActiveTab('projects');
                 }
               } catch (error) {
                 console.error("Failed to post startup:", error);
               }
             }}
             className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 md:p-10 space-y-8"
           >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Startup Name</label>
                  <input required name="name" type="text" placeholder="e.g. MedFlow Analytics" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Industry</label>
                  <select name="industry" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500">
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Elevator Pitch</label>
                <textarea required name="description" rows={3} placeholder="Describe what you're building in 1-2 sentences..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Project Type</label>
                  <select name="type" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500">
                    {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Team Size</label>
                  <select name="size" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500">
                    {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
                  <Plus className="w-5 h-5" /> Create Startup Profile
                </button>
              </div>
           </form>
        </div>
      );
    }

    // --- TOWN SQUARE: LIVE PITCH VOTING ---
    if (activeTab === 'live_pitch') {
      const pitchingStartups = startups.filter((s: any) => s.isPitchingTonight);
      
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 pb-20">
          <div className="bg-slate-900 rounded-3xl p-8 text-white mb-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <TrendingUp className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <span className="bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 inline-block border border-amber-500/30">
                Live Event Mode
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-2">Demo Night Allocator</h1>
              <p className="text-slate-300 text-lg max-w-2xl mb-8">
                You are an Angel Investor tonight. Distribute your $100,000 Phantom Equity across the startups pitching.
              </p>
              
              <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-sm">
                <div>
                  <p className="text-slate-400 font-semibold mb-1">Budget Remaining</p>
                  <p className={`text-4xl font-black ${budgetRemaining === 0 ? 'text-emerald-400' : budgetRemaining < 0 ? 'text-rose-400' : 'text-white'}`}>
                    ${budgetRemaining.toLocaleString()}
                  </p>
                </div>
                <button 
                  onClick={() => setShowLeadCapture(true)}
                  disabled={totalInvested === 0 || budgetRemaining < 0}
                  className={`py-3.5 px-8 rounded-xl font-bold text-lg transition-all ${
                    totalInvested === 0 || budgetRemaining < 0 
                      ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                      : 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/20'
                  }`}
                >
                  Submit Investments
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {pitchingStartups.map((startup: any) => {
              const currentInv = investments[startup.id] || 0;
              return (
                <div key={startup.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row gap-6 items-center">
                  <div className="flex items-center gap-4 w-full md:w-1/2">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-700 flex items-center justify-center font-bold text-2xl shrink-0 shadow-inner">
                      {startup.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-slate-900 leading-tight mb-1">{startup.name}</h3>
                      <p className="text-sm text-slate-500 line-clamp-1">{startup.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/2 flex items-center gap-4">
                    <div className="flex-1">
                      <input 
                        type="range" 
                        min="0" 
                        max={currentInv + Math.max(0, budgetRemaining)} 
                        step="5000"
                        value={currentInv}
                        onChange={(e) => handleInvestmentChange(startup.id, e.target.value)}
                        className="w-full accent-emerald-500 cursor-grab active:cursor-grabbing"
                      />
                    </div>
                    <div className="w-28 text-right shrink-0">
                      <span className="text-xl font-bold text-slate-900">${currentInv.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // --- CAREER OS: MICRO-CONTRACTS BOARD ---
    if (activeTab === 'contracts') {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
           <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-slate-900">Micro-Contracts</h1>
              <p className="text-lg text-slate-600">Claim technical auditions. Get paid in cash, equity, or Dojo reputation.</p>
            </div>
            <div className="flex gap-3">
               <button 
                 onClick={() => setContractViewMode(contractViewMode === 'matches' ? 'all' : 'matches')}
                 className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all border ${contractViewMode === 'matches' ? 'bg-violet-600 text-white border-violet-700 shadow-md shadow-violet-200' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
               >
                 <Sparkles className="w-4 h-4" /> {contractViewMode === 'matches' ? 'Showing Matches' : 'Find Best Matches'}
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 space-y-6">
               <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Reward Type</h4>
                  <div className="space-y-2">
                    {['All', 'Cash', 'Reputation'].map(type => (
                      <button 
                        key={type} 
                        onClick={() => setMcFilters(prev => ({ ...prev, rewardType: type }))}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${mcFilters.rewardType === type ? 'bg-white border-slate-200 shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
               </div>
               <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Location</h4>
                  <div className="space-y-2">
                    {['All', 'Remote', 'On-Site'].map(loc => (
                      <button 
                        key={loc} 
                        onClick={() => setMcFilters(prev => ({ ...prev, location: loc }))}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${mcFilters.location === loc ? 'bg-white border-slate-200 shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
               </div>
            </div>

            <div className="lg:col-span-3 space-y-4">
              {displayedContracts.map((contract: any) => (
                <div key={contract.id} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow relative group">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-14 h-14 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center font-bold text-2xl shrink-0 border border-slate-100">
                      {contract.startupLogo}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-slate-900">{contract.title}</h3>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${contract.type === 'Cash' ? 'bg-emerald-100 text-emerald-800' : 'bg-fuchsia-100 text-fuchsia-800'}`}>
                          {contract.type}
                        </span>
                        {contract.requiresResident && (
                          <span className="bg-indigo-100 text-indigo-800 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> On-Site
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-slate-500 font-medium mb-3 flex items-center gap-2">
                        {contract.startupName} • Est. {contract.hoursToComplete} hours • {contract.effortLevel}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {(contract.tags || []).map((tag: any) => (
                          <span key={tag} className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">#{tag}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <div className="text-sm font-bold text-slate-900">
                          Reward: <span className="text-violet-600">{contract.reward}</span>
                        </div>
                        <button 
                          onClick={async () => {
                            try {
                              const res = await fetch('/api/micro-contracts/claim', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ contractId: contract.id })
                              });
                              if (res.ok) alert("Contract Claimed Successfully!");
                              else alert("Failed to claim. Are you signed in?");
                            } catch (e) {
                              console.error(e);
                            }
                          }}
                          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2 rounded-xl font-bold text-sm transition-all"
                        >
                          Claim Contract
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // --- CAREER OS: CAREER TOOLS ---
    if (activeTab === 'career_tools') {
      if (!isPremium) return <PaywallState title="Career Tools" />;
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 pb-32">
           <div className="mb-10">
             <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Career Tools</h1>
             <p className="text-lg text-slate-600">Premium resources to accelerate your technical career and personal brand.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "AI Resume Optimizer", icon: FileText, desc: "Scan your resume against Dojo job descriptions for a perfect match score.", color: "blue" },
                { title: "Portfolio Kata Studio", icon: Code, desc: "Build verified coding projects that automatically update your Belt rank.", color: "violet" },
                { title: "Interview Simulator", icon: Video, desc: "Practice technical interviews with AI-powered feedback on your delivery.", color: "fuchsia" },
                { title: "Brand Identity Kit", icon: Award, desc: "Get custom-designed social headers and Dojo-verified badges.", color: "amber" },
                { title: "Network Intelligence", icon: Users, desc: "See which founders are viewing your profile in real-time.", color: "indigo" },
                { title: "Earnings Tracker", icon: Banknote, desc: "Manage your micro-contract invoices, equity grants, and tokens.", color: "emerald" }
              ].map((tool, i) => {
                const Icon = tool.icon as any;
                return (
                  <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                    <div className={`w-12 h-12 rounded-2xl mb-4 flex items-center justify-center bg-${tool.color}-100 text-${tool.color}-600 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{tool.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6">{tool.desc}</p>
                    <button className="text-sm font-bold text-slate-900 flex items-center gap-2 group-hover:gap-3 transition-all">
                      Open Tool <ArrowRight className="text-xs w-4 h-4" />
                    </button>
                  </div>
                );
              })}
           </div>
        </div>
      );
    }

    // --- CAREER OS: ACCELERATOR PROGRAMS ---
    if (activeTab === 'accelerators') {
      return (
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 pb-32">
           <div className="text-center max-w-3xl mx-auto mb-16">
             <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Dojo Accelerators</h1>
             <p className="text-xl text-slate-600 leading-relaxed">
               Intensive 4-week cohorts designed to take you from a solo builder to a venture-backed founder.
             </p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[
                { 
                  title: "Agentic Architect Cohort", 
                  date: "Starts May 15", 
                  desc: "Master LangChain, RAG pipelines, and building autonomous agentic workflows. Best for Senior Devs.",
                  tags: ["AI / Agentic", "Technical"],
                  price: "$1,200",
                  image: "🤖"
                },
                { 
                  title: "Founder's Zero-to-One", 
                  date: "Starts June 1", 
                  desc: "Validation, MVP design, and fundraising for technical founders. Get your first 10 customers.",
                  tags: ["Strategy", "Fundraising"],
                  price: "$900",
                  image: "🚀"
                }
              ].map((cohort, i) => (
                <div key={i} className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm flex flex-col md:flex-row">
                  <div className="w-full md:w-1/3 bg-slate-50 flex items-center justify-center text-7xl p-10 border-r border-slate-100">
                    {cohort.image}
                  </div>
                  <div className="p-8 flex-1">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cohort.tags.map(t => <span key={t} className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded-md">{t}</span>)}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{cohort.title}</h3>
                    <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 mb-4">
                      <Clock className="w-4 h-4" /> {cohort.date}
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                      {cohort.desc}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                      <div className="text-xl font-black text-slate-900">{cohort.price}</div>
                      <button className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md">
                        Apply for Cohort
                      </button>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      );
    }

    // --- CAREER OS: REVIEW AI UPDATES ---
    if (activeTab === 'review') {
      if (!isPremium) return <PaywallState title="AI Insights" />;
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8">
           <div className="mb-8">
             <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-slate-900">Review AI Updates</h1>
             <p className="text-lg text-slate-600">Review and approve AI-generated insights from your technical activities.</p>
           </div>
           <ReviewQueue initialDrafts={drafts} />
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Select a tab from the sidebar.</h2>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* SIDEBAR NAVIGATION */}
      <div className="w-72 bg-indigo-950 border-r border-indigo-900 flex flex-col flex-shrink-0 relative z-20 overflow-y-auto">
        <div className="p-4 pt-6">
          <HDLogo />
          
          <div className="space-y-8 mt-6">
            {navGroups.map((group, groupIdx) => (
              <div key={groupIdx}>
                <h3 className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest mb-3 px-4">
                  {group.label}
                </h3>
                <ul className="space-y-1 px-2">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const isLocked = item.premium && !isPremium;
                    
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => setActiveTab(item.id)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                            isActive 
                              ? 'bg-indigo-600/20 text-indigo-300' 
                              : 'text-indigo-200/60 hover:bg-indigo-900/50 hover:text-indigo-200'
                          }`}
                        >
                          <div className="flex items-center">
                            <Icon className={`w-4 h-4 mr-3 ${isActive ? 'text-indigo-400' : 'text-indigo-400/50'}`} />
                            {item.label}
                          </div>
                          {isLocked && <Lock className="w-3.5 h-3.5 text-indigo-400/30" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50 relative">
        <StartupModal />
        <LeadCaptureModal />
        
        {/* --- REAL USER HEADER --- */}
        <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          
          <div className="flex items-center text-slate-800 font-extrabold text-lg hidden sm:block tracking-tight">
            {activeTab === 'projects' ? 'Startup Marketplace' : 
             activeTab === 'talent' ? 'Talent Directory' : 
             activeTab === 'contracts' ? 'Micro-Contracts Board' : 
             activeTab === 'career_tools' ? 'Career OS' : 
             activeTab === 'accelerators' ? 'Accelerator Programs' : 'CoCreate OS'}
          </div>

          <div className="flex items-center gap-4 ml-auto">
            
            {userTier === 'free' && (
              <button className="hidden md:flex items-center gap-1.5 bg-gradient-to-r from-violet-100 to-fuchsia-100 text-violet-700 hover:from-violet-200 hover:to-fuchsia-200 px-4 py-2 rounded-full font-bold text-xs border border-violet-200 transition-colors shadow-sm">
                <Lock className="w-3.5 h-3.5" /> Unlock Career OS
              </button>
            )}
            {userTier === 'community' && (
              <button className="hidden md:flex items-center gap-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-4 py-2 rounded-full font-bold text-xs border border-indigo-200 transition-colors shadow-sm">
                <MapPin className="w-3.5 h-3.5" /> Upgrade to Resident
              </button>
            )}

            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              {isPremium && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>}
            </button>

            <div className="flex items-center gap-1.5 bg-slate-50 text-slate-700 px-3 py-1.5 rounded-full text-xs font-bold border border-slate-200">
              <Coins className="w-4 h-4 text-amber-500" /> 
              5 Tokens
            </div>

            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border shadow-sm
              ${userTier === 'free' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                userBelt === 'white' ? 'bg-white text-slate-700 border-slate-300' :
                userBelt === 'blue' ? 'bg-blue-600 text-white border-blue-700 shadow-blue-600/20' :
                'bg-slate-900 text-white border-slate-800'
              }
            `}>
              {userTier === 'free' ? <User className="w-3.5 h-3.5" /> : <Award className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">
                {userTier === 'free' ? 'Guest' : `${userBelt.charAt(0).toUpperCase() + userBelt.slice(1)} Belt`}
              </span>
            </div>

            <div className="relative">
              <div 
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden cursor-pointer hover:ring-2 hover:ring-violet-500 transition-all"
              >
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" className="w-full h-full object-cover" />
              </div>

              {userMenuOpen && (
                <div className="absolute top-12 right-0 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 border-b border-slate-100 mb-1">
                    <p className="text-sm font-bold text-slate-900 leading-tight">Felix Builder</p>
                    <p className="text-xs text-slate-500 truncate">felix@hackerdojo.com</p>
                  </div>
                  <button className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" /> My Profile
                  </button>
                  <button className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-slate-400" /> Account Settings
                  </button>
                  <button className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2">
                    <Coins className="w-4 h-4 text-slate-400" /> Billing & Tokens
                  </button>
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button 
                      onClick={() => window.location.href = '/api/auth/signout'}
                      className="w-full text-left px-4 py-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-2"
                    >
                      <Lock className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </header>

        <main className="flex-1 overflow-y-auto pb-12">
          {renderContent()}
        </main>

        {/* --- FLOATING DEV SIMULATOR (HIDDEN ADMIN PANEL) --- */}
        <div className="fixed bottom-6 right-6 z-50">
          <div className={`bg-white border border-slate-200 rounded-2xl shadow-2xl p-5 mb-4 w-[300px] transition-all duration-300 ease-in-out origin-bottom-right ${isDevMenuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
             <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
               <SlidersHorizontal className="w-4 h-4" /> Presentation Simulator
             </div>
             
             <div className="space-y-4">
               <div>
                 <span className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Simulate Membership Tier</span>
                 <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg">
                    <button onClick={() => setUserTier('free')} className={`py-1.5 text-[10px] font-bold rounded-md transition-colors ${userTier === 'free' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>Guest</button>
                    <button onClick={() => setUserTier('community')} className={`py-1.5 text-[10px] font-bold rounded-md transition-colors ${userTier === 'community' ? 'bg-violet-100 shadow-sm text-violet-800' : 'text-slate-500'}`}>$49/mo</button>
                    <button onClick={() => setUserTier('resident')} className={`py-1.5 text-[10px] font-bold rounded-md transition-colors ${userTier === 'resident' ? 'bg-indigo-600 shadow-sm text-white' : 'text-slate-500'}`}>$150/mo</button>
                 </div>
               </div>
               
               <div>
                 <span className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Simulate Belt Rank</span>
                 <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg">
                    <button onClick={() => setUserBelt('white')} className={`py-1.5 text-[10px] font-bold rounded-md transition-colors ${userBelt === 'white' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>White</button>
                    <button onClick={() => setUserBelt('blue')} className={`py-1.5 text-[10px] font-bold rounded-md transition-colors ${userBelt === 'blue' ? 'bg-blue-600 shadow-sm text-white' : 'text-slate-500'}`}>Blue</button>
                    <button onClick={() => setUserBelt('black')} className={`py-1.5 text-[10px] font-bold rounded-md transition-colors ${userBelt === 'black' ? 'bg-slate-900 shadow-sm text-white' : 'text-slate-500'}`}>Black</button>
                 </div>
               </div>
             </div>
          </div>
          <button 
            onClick={() => setIsDevMenuOpen(!isDevMenuOpen)} 
            className={`p-4 rounded-full shadow-2xl transition-all ml-auto block border ${isDevMenuOpen ? 'bg-rose-500 hover:bg-rose-600 border-rose-600 text-white' : 'bg-slate-900 hover:bg-slate-800 border-slate-950 text-white'}`}
            title="Open Presentation Simulator"
          >
             {isDevMenuOpen ? <X className="w-5 h-5" /> : <SlidersHorizontal className="w-5 h-5" />}
          </button>
        </div>

      </div>
    </div>
  );
}
