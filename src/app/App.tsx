import { useState, useCallback, useRef, useEffect, Fragment } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Upload, Search, Download, ChevronRight, ChevronLeft,
  CheckCircle, AlertTriangle, XCircle,
  HelpCircle, FileSpreadsheet, Loader2, RefreshCw,
  Filter, X, ArrowRight, Menu, ExternalLink, Play,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from "recharts";
import { PillowMascot, type PillowExpression } from "./components/pillow-mascot";

// ─── Types ────────────────────────────────────────────────────────────────────

type Page = "home" | "how-it-works" | "upload" | "loading" | "dashboard" | "analytics" | "help";
type UploadState = "idle" | "uploading" | "validating" | "error" | "ready";

interface Student { name: string; roll: string; dept: string; year: string; }
interface PreferenceItem { label: string; studentA: string; studentB: string; match: boolean; }
interface RoommatePair { id: number; studentA: Student; studentB: Student; score: number; preferences: PreferenceItem[]; }

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_PAIRS: RoommatePair[] = [
  {
    id: 1,
    studentA: { name: "Arjun Sharma", roll: "24CS001", dept: "Computer Science", year: "1st Year" },
    studentB: { name: "Rahul Verma", roll: "24CS045", dept: "Computer Science", year: "1st Year" },
    score: 94,
    preferences: [
      { label: "Sleep Schedule", studentA: "11 PM to 7 AM", studentB: "11 PM to 7 AM", match: true },
      { label: "Study Hours", studentA: "Morning", studentB: "Morning", match: true },
      { label: "Noise Tolerance", studentA: "Quiet", studentB: "Quiet", match: true },
      { label: "Cleanliness", studentA: "Very Clean", studentB: "Clean", match: true },
      { label: "Guests", studentA: "Rarely", studentB: "Rarely", match: true },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Cool", studentB: "Cool", match: true },
    ],
  },
  {
    id: 2,
    studentA: { name: "Priya Nair", roll: "24EC012", dept: "Electronics", year: "1st Year" },
    studentB: { name: "Ananya Menon", roll: "24EC034", dept: "Electronics", year: "1st Year" },
    score: 91,
    preferences: [
      { label: "Sleep Schedule", studentA: "10 PM to 6 AM", studentB: "10 PM to 6 AM", match: true },
      { label: "Study Hours", studentA: "Evening", studentB: "Evening", match: true },
      { label: "Noise Tolerance", studentA: "Moderate", studentB: "Moderate", match: true },
      { label: "Cleanliness", studentA: "Very Clean", studentB: "Very Clean", match: true },
      { label: "Guests", studentA: "Sometimes", studentB: "Rarely", match: false },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Warm", studentB: "Warm", match: true },
    ],
  },
  {
    id: 3,
    studentA: { name: "Karan Mehta", roll: "24ME007", dept: "Mechanical", year: "1st Year" },
    studentB: { name: "Vikram Patel", roll: "24ME019", dept: "Mechanical", year: "1st Year" },
    score: 88,
    preferences: [
      { label: "Sleep Schedule", studentA: "12 AM to 8 AM", studentB: "11 PM to 7 AM", match: true },
      { label: "Study Hours", studentA: "Night", studentB: "Night", match: true },
      { label: "Noise Tolerance", studentA: "High", studentB: "Moderate", match: false },
      { label: "Cleanliness", studentA: "Moderate", studentB: "Clean", match: false },
      { label: "Guests", studentA: "Often", studentB: "Sometimes", match: true },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Cool", studentB: "Cool", match: true },
    ],
  },
  {
    id: 4,
    studentA: { name: "Shreya Iyer", roll: "24CH003", dept: "Chemical Eng.", year: "1st Year" },
    studentB: { name: "Divya Krishnan", roll: "24CH021", dept: "Chemical Eng.", year: "1st Year" },
    score: 96,
    preferences: [
      { label: "Sleep Schedule", studentA: "10 PM to 6 AM", studentB: "10 PM to 6 AM", match: true },
      { label: "Study Hours", studentA: "Morning", studentB: "Morning", match: true },
      { label: "Noise Tolerance", studentA: "Quiet", studentB: "Quiet", match: true },
      { label: "Cleanliness", studentA: "Very Clean", studentB: "Very Clean", match: true },
      { label: "Guests", studentA: "Never", studentB: "Rarely", match: true },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Warm", studentB: "Warm", match: true },
    ],
  },
  {
    id: 5,
    studentA: { name: "Aditya Rao", roll: "24PH008", dept: "Physics", year: "1st Year" },
    studentB: { name: "Rishi Kumar", roll: "24PH014", dept: "Physics", year: "1st Year" },
    score: 82,
    preferences: [
      { label: "Sleep Schedule", studentA: "1 AM to 9 AM", studentB: "11 PM to 7 AM", match: false },
      { label: "Study Hours", studentA: "Night", studentB: "Afternoon", match: false },
      { label: "Noise Tolerance", studentA: "Moderate", studentB: "Quiet", match: false },
      { label: "Cleanliness", studentA: "Clean", studentB: "Very Clean", match: true },
      { label: "Guests", studentA: "Rarely", studentB: "Never", match: true },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Cool", studentB: "Cool", match: true },
    ],
  },
  {
    id: 6,
    studentA: { name: "Meera Shah", roll: "24BT006", dept: "Biotechnology", year: "1st Year" },
    studentB: { name: "Pooja Gupta", roll: "24BT028", dept: "Biotechnology", year: "1st Year" },
    score: 89,
    preferences: [
      { label: "Sleep Schedule", studentA: "11 PM to 7 AM", studentB: "11 PM to 7 AM", match: true },
      { label: "Study Hours", studentA: "Evening", studentB: "Evening", match: true },
      { label: "Noise Tolerance", studentA: "Moderate", studentB: "Moderate", match: true },
      { label: "Cleanliness", studentA: "Clean", studentB: "Very Clean", match: true },
      { label: "Guests", studentA: "Sometimes", studentB: "Sometimes", match: true },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Cool", studentB: "Warm", match: false },
    ],
  },
  {
    id: 7,
    studentA: { name: "Tanmay Joshi", roll: "24MA002", dept: "Mathematics", year: "1st Year" },
    studentB: { name: "Nikhil Singh", roll: "24MA039", dept: "Mathematics", year: "1st Year" },
    score: 85,
    preferences: [
      { label: "Sleep Schedule", studentA: "10 PM to 6 AM", studentB: "11 PM to 7 AM", match: true },
      { label: "Study Hours", studentA: "Morning", studentB: "Afternoon", match: false },
      { label: "Noise Tolerance", studentA: "Quiet", studentB: "Quiet", match: true },
      { label: "Cleanliness", studentA: "Moderate", studentB: "Moderate", match: true },
      { label: "Guests", studentA: "Rarely", studentB: "Rarely", match: true },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Cool", studentB: "Cool", match: true },
    ],
  },
  {
    id: 8,
    studentA: { name: "Rohan Das", roll: "24CS061", dept: "Computer Science", year: "1st Year" },
    studentB: { name: "Suraj Yadav", roll: "24ME031", dept: "Mechanical", year: "1st Year" },
    score: 54,
    preferences: [
      { label: "Sleep Schedule", studentA: "2 AM to 10 AM", studentB: "10 PM to 6 AM", match: false },
      { label: "Study Hours", studentA: "Night", studentB: "Morning", match: false },
      { label: "Noise Tolerance", studentA: "High", studentB: "Quiet", match: false },
      { label: "Cleanliness", studentA: "Relaxed", studentB: "Very Clean", match: false },
      { label: "Guests", studentA: "Often", studentB: "Never", match: false },
      { label: "Smoking", studentA: "Yes", studentB: "No", match: false },
      { label: "Room Temperature", studentA: "Warm", studentB: "Cool", match: false },
    ],
  },
  {
    id: 9,
    studentA: { name: "Lata Iyer", roll: "24BT011", dept: "Biotechnology", year: "1st Year" },
    studentB: { name: "Geeta Pillai", roll: "24CH040", dept: "Chemical Eng.", year: "1st Year" },
    score: 47,
    preferences: [
      { label: "Sleep Schedule", studentA: "1 AM to 9 AM", studentB: "9 PM to 5 AM", match: false },
      { label: "Study Hours", studentA: "Night", studentB: "Morning", match: false },
      { label: "Noise Tolerance", studentA: "Moderate", studentB: "Quiet", match: false },
      { label: "Cleanliness", studentA: "Relaxed", studentB: "Very Clean", match: false },
      { label: "Guests", studentA: "Sometimes", studentB: "Never", match: false },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Warm", studentB: "Cool", match: false },
    ],
  },
  {
    id: 10,
    studentA: { name: "Dev Malhotra", roll: "24PH022", dept: "Physics", year: "1st Year" },
    studentB: { name: "Aman Bose", roll: "24EC051", dept: "Electronics", year: "1st Year" },
    score: 58,
    preferences: [
      { label: "Sleep Schedule", studentA: "12 AM to 8 AM", studentB: "10 PM to 6 AM", match: false },
      { label: "Study Hours", studentA: "Night", studentB: "Afternoon", match: false },
      { label: "Noise Tolerance", studentA: "High", studentB: "Quiet", match: false },
      { label: "Cleanliness", studentA: "Moderate", studentB: "Very Clean", match: false },
      { label: "Guests", studentA: "Often", studentB: "Rarely", match: false },
      { label: "Smoking", studentA: "No", studentB: "No", match: true },
      { label: "Room Temperature", studentA: "Cool", studentB: "Cool", match: true },
    ],
  },
];

const compatibilityDist = [
  { range: "< 60%", count: 3 },
  { range: "60–79%", count: 0 },
  { range: "80–84%", count: 2 },
  { range: "85–89%", count: 3 },
  { range: "90–94%", count: 1 },
  { range: "95–100%", count: 1 },
];


const TIP_STYLE = {
  backgroundColor: "#ffffff",
  border: "1px solid rgba(9,8,15,0.1)",
  borderRadius: "0.75rem",
  color: "#09080f",
  fontSize: "0.78rem",
  boxShadow: "0 8px 24px rgba(9,8,15,0.1)",
};

// ─── Mascot (white 2D line art) ───────────────────────────────────────────────

function Mascot({ variant = "neutral", size = 160 }: { variant?: PillowExpression; size?: number }) {
  // Gently animate the pillow to reinforce each expression.
  const anim =
    variant === "thinking"
      ? { rotate: [-3, 3, -3] }
      : variant === "sleepy"
      ? { rotate: [-2, 2, -2], y: [0, 2, 0] }
      : variant === "happy"
      ? { y: [0, -8, 0] }
      : variant === "sad"
      ? { rotate: [0, -5, 0], y: [0, 3, 0] }
      : { y: [0, -4, 0] };

  return (
    <motion.div
      animate={anim}
      transition={{ duration: variant === "thinking" ? 2.4 : variant === "sleepy" ? 4 : 3, repeat: Infinity, ease: "easeInOut" }}
      style={{ width: size }}
      className="select-none"
    >
      <PillowMascot variant={variant} size={size} className="w-full h-auto" />
    </motion.div>
  );
}

// ─── How It Works Illustrations ───────────────────────────────────────────────

function IllustShare() {
  return (
    <svg viewBox="0 0 88 72" fill="none" stroke="#09080f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-auto">
      <rect x="8" y="6" width="38" height="52" rx="5" />
      <line x1="15" y1="18" x2="40" y2="18" />
      <line x1="15" y1="26" x2="40" y2="26" />
      <line x1="15" y1="34" x2="30" y2="34" />
      <rect x="15" y="42" width="10" height="9" rx="2" />
      <path d="M 16.5 46.5 L 19 50 L 24 44" strokeWidth="1.3" />
      <line x1="50" y1="30" x2="64" y2="30" strokeDasharray="3 2" />
      <path d="M 61 26 L 66 30 L 61 34" />
      <circle cx="76" cy="22" r="7" />
      <circle cx="76" cy="42" r="7" />
    </svg>
  );
}

function IllustDownload() {
  return (
    <svg viewBox="0 0 88 72" fill="none" stroke="#09080f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-auto">
      <rect x="8" y="8" width="54" height="50" rx="5" />
      <line x1="8" y1="20" x2="62" y2="20" />
      <line x1="8" y1="32" x2="62" y2="32" />
      <line x1="8" y1="44" x2="62" y2="44" />
      <line x1="28" y1="8" x2="28" y2="58" />
      <rect x="10" y="22" width="14" height="8" rx="1.5" fill="rgba(9,8,15,0.08)" stroke="none" />
      <rect x="30" y="22" width="28" height="8" rx="1.5" fill="rgba(9,8,15,0.08)" stroke="none" />
      <rect x="10" y="34" width="14" height="8" rx="1.5" fill="rgba(9,8,15,0.06)" stroke="none" />
      <rect x="30" y="34" width="20" height="8" rx="1.5" fill="rgba(9,8,15,0.06)" stroke="none" />
      <line x1="76" y1="14" x2="76" y2="54" />
      <path d="M 70 48 L 76 56 L 82 48" />
      <line x1="70" y1="60" x2="82" y2="60" />
    </svg>
  );
}

function IllustUpload() {
  return (
    <svg viewBox="0 0 88 72" fill="none" stroke="#09080f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-auto">
      <rect x="10" y="32" width="68" height="34" rx="8" strokeDasharray="5 4" />
      <rect x="28" y="4" width="32" height="42" rx="5" fill="rgba(104,184,190,0.22)" />
      <line x1="34" y1="18" x2="54" y2="18" />
      <line x1="34" y1="26" x2="48" y2="26" />
      <line x1="44" y1="34" x2="44" y2="52" />
      <path d="M 38 40 L 44 32 L 50 40" />
    </svg>
  );
}

function IllustPairs() {
  return (
    <svg viewBox="0 0 88 72" fill="none" stroke="#09080f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-auto">
      <circle cx="20" cy="26" r="11" />
      <path d="M 3 66 Q 3 50 20 50 Q 37 50 37 66" />
      <circle cx="68" cy="26" r="11" />
      <path d="M 51 66 Q 51 50 68 50 Q 85 50 85 66" />
      <path d="M 31 22 Q 44 10 57 22" strokeDasharray="3 2" />
      <circle cx="44" cy="14" r="9" fill="rgba(104,184,190,0.4)" strokeWidth="1" stroke="rgba(104,184,190,0.9)" />
      <text x="44" y="19" textAnchor="middle" fill="#09080f" fontSize="6.5" strokeWidth="0" fontFamily="monospace" fontWeight="600">94%</text>
    </svg>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

const NAV_ITEMS: { id: Page; label: string }[] = [
  { id: "home", label: "Overview" },
  { id: "how-it-works", label: "How It Works" },
  { id: "dashboard", label: "Results" },
  { id: "analytics", label: "Analytics" },
  { id: "help", label: "Help" },
];

function Navbar({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/92 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-8 h-14 flex items-center justify-between">

        <button
          onClick={() => { setPage("home"); setMenuOpen(false); }}
          className="flex items-center gap-2 group"
        >
          {/* Tiny pillow icon */}
          <svg width="28" height="24" viewBox="0 0 220 180" fill="none">
            <path d="M30,42 Q110,14 190,30 Q222,92 200,150 Q115,182 36,160 Q8,96 30,42 Z" fill="#a6e7ec" stroke="#12474b" strokeWidth="10" strokeLinejoin="round" />
            <ellipse cx="62" cy="100" rx="19" ry="40" fill="#8fdbe1" stroke="#12474b" strokeWidth="9" transform="rotate(-7 62 100)" />
            <ellipse cx="104" cy="112" rx="9" ry="6" fill="#f7a8c0" opacity="0.9" />
            <ellipse cx="164" cy="106" rx="9" ry="6" fill="#f7a8c0" opacity="0.9" />
            <ellipse cx="118" cy="96" rx="5" ry="6.8" fill="#12474b" />
            <ellipse cx="150" cy="92" rx="5" ry="6.8" fill="#12474b" />
            <circle cx="116.4" cy="93.6" r="1.7" fill="#ffffff" />
            <circle cx="148.4" cy="89.6" r="1.7" fill="#ffffff" />
            <path d="M 122 110 Q 134 124 146 110 Z" fill="#12474b" />
          </svg>
          <span
            className="text-foreground"
            style={{ fontFamily: "'Fredoka One', system-ui, sans-serif", fontSize: "15px" }}
          >
            {"Who's My Roomie?"}
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`text-sm transition-colors ${
                page === item.id
                  ? "text-foreground font-medium"
                  : "text-[#767682] hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPage("upload")}
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary hover:bg-[#57a7ad] text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Upload size={13} />
            Upload
          </button>
          <button className="md:hidden p-2 text-[#767682]" onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="md:hidden border-t border-border bg-background/97 px-8 py-4 flex flex-col gap-0.5"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => { setPage(item.id); setMenuOpen(false); }}
                className={`px-3 py-3 rounded-lg text-sm text-left transition-colors ${
                  page === item.id ? "text-foreground font-medium" : "text-[#767682] hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { setPage("upload"); setMenuOpen(false); }}
              className="mt-2 flex items-center gap-2 px-3 py-3 text-sm text-primary font-medium"
            >
              <Upload size={13} />
              Upload Responses
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <footer className="border-t-2 border-black/10 mt-24 bg-[#dff9f1]">
      <div className="max-w-5xl mx-auto px-8 pt-16 pb-10">

        {/* Brand block */}
        <div className="flex items-center gap-2.5 mb-4">
          <svg width="32" height="27" viewBox="0 0 220 180" fill="none">
            <path d="M30,42 Q110,14 190,30 Q222,92 200,150 Q115,182 36,160 Q8,96 30,42 Z" fill="#a6e7ec" stroke="#12474b" strokeWidth="10" strokeLinejoin="round" />
            <ellipse cx="62" cy="100" rx="19" ry="40" fill="#8fdbe1" stroke="#12474b" strokeWidth="9" transform="rotate(-7 62 100)" />
            <ellipse cx="104" cy="112" rx="9" ry="6" fill="#f7a8c0" opacity="0.9" />
            <ellipse cx="164" cy="106" rx="9" ry="6" fill="#f7a8c0" opacity="0.9" />
            <ellipse cx="118" cy="96" rx="5" ry="6.8" fill="#12474b" />
            <ellipse cx="150" cy="92" rx="5" ry="6.8" fill="#12474b" />
            <circle cx="116.4" cy="93.6" r="1.7" fill="#ffffff" />
            <circle cx="148.4" cy="89.6" r="1.7" fill="#ffffff" />
            <path d="M 122 110 Q 134 124 146 110 Z" fill="#12474b" />
          </svg>
          <span style={{ fontFamily: "'Fredoka One', system-ui, sans-serif", fontSize: "18px" }} className="text-foreground">
            {"Who's My Roomie?"}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[48ch] mb-10">
          Helping universities create compatible roommate assignments using machine learning.
        </p>

        <div className="border-t border-black/10 mb-10" />

        {/* Link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 mb-10">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-4">Product</h4>
            <ul className="space-y-3">
              {[
                { label: "Overview", id: "home" as Page },
                { label: "How It Works", id: "how-it-works" as Page },
                { label: "FAQ", id: "help" as Page },
              ].map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => setPage(l.id)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-4">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: "GitHub", href: "https://github.com" },
                { label: "License", href: "#" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-4">Project</h4>
            <ul className="space-y-3">
              {["About", "Contact", "Privacy"].map((l) => (
                <li key={l}>
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-black/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">© 2026 Who's My Roomie?</p>
          <p className="text-xs text-muted-foreground">Made with ❤️ by Shatadrumi Dey</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Compatibility Badge ──────────────────────────────────────────────────────

function CompatibilityBadge({ score }: { score: number }) {
  const cls =
    score >= 93
      ? "bg-black/10 text-foreground border-black/10"
      : score >= 85
      ? "bg-black/5 text-foreground/80 border-black/10"
      : "bg-black/5 text-foreground/60 border-black/10";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border font-mono font-medium ${cls}`}>
      {score}%
    </span>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

function HomePage({ setPage, onDemo }: { setPage: (p: Page) => void; onDemo: () => void }) {
  const features = [
    {
      title: "Matches students who actually get along",
      desc: "We look at what each student said about how they live, and find someone who fits.",
    },
    {
      title: "Works straight from Google Forms",
      desc: "Already using Google Forms? Download the sheet and drop it here. That's it.",
    },
    {
      title: "Done in under 10 seconds",
      desc: "Hundreds of students, paired and ready to review before your coffee gets cold.",
    },
  ];

  return (
    <div className="pt-14">

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-8 pt-28 pb-36 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <h1
            className="text-[clamp(2.75rem,7vw,80px)] text-foreground mb-6"
            style={{ fontFamily: "'Fredoka One', system-ui, sans-serif", lineHeight: 1.05 }}
          >
            {"Who's My"}
            <br />
            Roomie?
          </h1>
          <p
            className="text-foreground mb-10"
            style={{ fontFamily: "'Pecita', cursive", fontSize: "24px", letterSpacing: "-1px", lineHeight: 1.1 }}
          >
            {"Find the roommate you'll actually enjoy living with."}
          </p>
          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <a
              href="https://docs.google.com/forms"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-[#57a7ad] text-white text-sm font-medium rounded-xl transition-colors"
            >
              <ExternalLink size={13} />
              Get Google Form
            </a>
            <button
              onClick={() => setPage("upload")}
              className="flex items-center gap-2 px-5 py-2.5 border-2 border-primary text-primary hover:bg-primary/10 text-sm font-medium rounded-xl transition-colors"
            >
              <Upload size={13} />
              Upload Responses
            </button>
          </div>
          {/* Demo */}
          <button
            onClick={onDemo}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-full border border-current group-hover:bg-foreground/5 transition-colors">
              <Play size={9} className="ml-0.5" />
            </span>
            Try Demo — see results instantly, no upload needed
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex items-end justify-center"
        >
          {/* Two roommates */}
          <div className="relative z-10 -mr-8" style={{ transform: "rotate(-10deg)" }}>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <PillowMascot variant="happy" size={210} />
            </motion.div>
          </div>
          <div className="relative" style={{ transform: "rotate(9deg)" }}>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <PillowMascot variant="content" size={196} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-8 pb-10">
        <p className="text-sm text-foreground/80 uppercase tracking-widest mb-14 font-semibold">What Who's My Roomie? does</p>
        <div className="space-y-12">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-start gap-6 border-l border-black/10 pl-7"
            >
              <div>
                <h3 className="font-semibold text-foreground mb-1.5 text-[0.95rem]">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[48ch]">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works teaser */}
      <section className="max-w-6xl mx-auto px-8 pb-8">
        <div className="border-2 border-black/25 bg-black/[0.04] rounded-2xl p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div className="flex items-center gap-5">
            <Mascot variant="content" size={72} />
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">Four simple steps</h2>
              <p className="text-sm text-muted-foreground">From Google Form to final pairs. Takes about five minutes.</p>
            </div>
          </div>
          <button
            onClick={() => setPage("how-it-works")}
            className="flex items-center gap-2 text-sm text-foreground font-medium hover:text-muted-foreground transition-colors whitespace-nowrap"
          >
            See how it works
            <ArrowRight size={13} />
          </button>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}

// ─── How It Works Page ────────────────────────────────────────────────────────

const HOW_STEPS = [
  {
    num: "01",
    title: "Share the form",
    desc: "Send students a Google Form asking about how they like to live.",
    illustration: <IllustShare />,
  },
  {
    num: "02",
    title: "Download responses",
    desc: "Once everyone replies, download the sheet from Google Sheets as .xlsx.",
    illustration: <IllustDownload />,
  },
  {
    num: "03",
    title: "Upload the file",
    desc: "Drop it here. We check it automatically and flag any problems.",
    illustration: <IllustUpload />,
  },
  {
    num: "04",
    title: "See the pairs",
    desc: "View matched pairs, search and filter, then download the final list.",
    illustration: <IllustPairs />,
  },
];

function HowItWorksPage({ setPage }: { setPage: (p: Page) => void }) {
  return (
    <div className="pt-14">
      <div className="max-w-6xl mx-auto px-8 py-24">

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <button
            onClick={() => setPage("home")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-10 transition-colors"
          >
            <ChevronLeft size={14} />
            Back
          </button>
          <h1 className="text-3xl text-foreground mb-3" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>How it works</h1>
          <p className="text-muted-foreground mb-20">Four steps. About five minutes. No tech knowledge needed.</p>
        </motion.div>

        {/* Visual flowchart */}
        <div className="flex flex-col lg:flex-row items-stretch gap-3">
          {HOW_STEPS.map((step, i) => (
            <Fragment key={step.num}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.09 }}
                className="flex-1 relative border border-border rounded-2xl p-7 bg-card flex flex-col"
              >
                <span
                  className="mb-3 block text-primary"
                  style={{ fontFamily: "'Fredoka One', system-ui, sans-serif", fontSize: "26px", lineHeight: 1 }}
                >
                  {step.num}
                </span>
                <div className="flex items-center justify-center h-12 mb-5">
                  {step.illustration}
                </div>
                <h4 className="font-semibold text-foreground mb-2 text-[0.95rem]">{step.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>

              {i < HOW_STEPS.length - 1 && (
                <div className="hidden lg:flex items-center justify-center flex-shrink-0 w-8 mt-16">
                  <ArrowRight size={24} strokeWidth={2.75} className="text-[#12474b]" />
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <p className="text-sm text-muted-foreground mt-10 mb-20">
          The whole thing takes about five minutes.
        </p>

        {/* Bottom CTA */}
        <div className="border border-border rounded-2xl p-12 flex flex-col items-center text-center">
          <Mascot variant="happy" size={88} />
          <h3 className="text-lg text-foreground mt-6 mb-2" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>Ready to try it?</h3>
          <p className="text-sm text-muted-foreground mb-8">Upload your spreadsheet and get results in seconds.</p>
          <button
            onClick={() => setPage("upload")}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-[#57a7ad] text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Upload size={13} />
            Upload Responses
          </button>
        </div>

      </div>
    </div>
  );
}

// ─── Upload Page ──────────────────────────────────────────────────────────────

const VALIDATION_CHECKS = [
  { id: "format", label: "File format", detail: "Excel file detected" },
  { id: "duplicates", label: "Duplicate roll numbers", detail: "None found" },
  { id: "missing", label: "Missing values", detail: "All fields complete" },
  { id: "invalid", label: "Invalid responses", detail: "All responses valid" },
  { id: "count", label: "Students detected", detail: "28 records found" },
];

function UploadPage({ setPage }: { setPage: (p: Page) => void }) {
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<{ name: string; size: string } | null>(null);
  const [progress, setProgress] = useState(0);
  const [validationVisible, setValidationVisible] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    if (!f.name.endsWith(".xlsx") && !f.name.endsWith(".csv")) {
      setUploadState("error");
      return;
    }
    setFile({ name: f.name, size: `${(f.size / 1024).toFixed(1)} KB` });
    setUploadState("uploading");
    setProgress(0);

    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 6;
      if (p >= 100) {
        clearInterval(interval);
        setProgress(100);
        setUploadState("validating");
        let idx = 0;
        const vi = setInterval(() => {
          idx++;
          setValidationVisible(idx);
          if (idx >= VALIDATION_CHECKS.length) {
            clearInterval(vi);
            setTimeout(() => setUploadState("ready"), 450);
          }
        }, 400);
      } else {
        setProgress(p);
      }
    }, 160);
  }, []);

  const reset = () => {
    setUploadState("idle");
    setFile(null);
    setProgress(0);
    setValidationVisible(0);
  };

  return (
    <div className="pt-14 min-h-screen">
      <div className="max-w-2xl mx-auto px-8 py-24">

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl text-foreground mb-2" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>Upload responses</h1>
          <p className="text-muted-foreground mb-14 text-sm">
            Drop your Google Form responses here and we will do the rest.
          </p>
        </motion.div>

        {/* Idle */}
        {uploadState === "idle" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-20 text-center cursor-pointer transition-all duration-250 ${
                isDragging ? "border-primary/60 bg-primary/5" : "border-border hover:border-black/20 hover:bg-black/5"
              }`}
            >
              <input ref={fileInputRef} type="file" className="hidden" accept=".xlsx,.csv" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
              <div className="flex justify-center mb-8">
                <Mascot variant="sleepy" size={104} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Drop your file here</h3>
              <p className="text-sm text-muted-foreground mb-8">Supports .xlsx and .csv files</p>
              <span className="inline-flex items-center gap-2 px-4 py-2 border border-border text-sm text-muted-foreground rounded-lg hover:text-foreground transition-colors">
                <Upload size={13} />
                Choose file
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3 p-4 rounded-xl bg-card border border-border">
              <FileSpreadsheet size={16} className="text-muted-foreground flex-shrink-0" />
              <p className="text-xs text-muted-foreground">
                In Google Sheets: File, Download, Microsoft Excel (.xlsx)
              </p>
            </div>
          </motion.div>
        )}

        {/* Error */}
        {uploadState === "error" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <div className="flex justify-center mb-8">
              <Mascot variant="sad" size={96} />
            </div>
            <div className="border border-border rounded-2xl p-10">
              <XCircle size={20} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Wrong file type</h3>
              <p className="text-sm text-muted-foreground mb-8 max-w-[38ch] mx-auto">
                We only accept .xlsx and .csv files. Try downloading your sheet from Google Sheets again.
              </p>
              <button onClick={reset} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium transition-colors hover:bg-[#57a7ad]">
                <RefreshCw size={13} />
                Try again
              </button>
            </div>
          </motion.div>
        )}

        {/* Uploading */}
        {uploadState === "uploading" && file && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="border border-border rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                  <FileSpreadsheet size={18} className="text-muted-foreground" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm">{file.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{file.size}</div>
                </div>
              </div>
              <div className="space-y-2.5">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Uploading</span>
                  <span className="font-mono text-foreground">{Math.round(progress)}%</span>
                </div>
                <div className="h-1 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Validating / Ready */}
        {(uploadState === "validating" || uploadState === "ready") && file && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="border border-border rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                  <FileSpreadsheet size={18} className="text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground text-sm">{file.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">28 students detected</div>
                </div>
                <button onClick={reset} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
                  <X size={14} />
                </button>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-5">Checking your file</p>
                <div className="space-y-2">
                  {VALIDATION_CHECKS.map((check, i) =>
                    i < validationVisible ? (
                      <motion.div
                        key={check.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 py-2"
                      >
                        <CheckCircle size={14} className="text-foreground/60 flex-shrink-0" />
                        <span className="text-sm text-foreground flex-1">{check.label}</span>
                        <span className="text-xs text-muted-foreground">{check.detail}</span>
                      </motion.div>
                    ) : (
                      <div key={check.id} className="flex items-center gap-3 py-2 opacity-20">
                        <div className="w-3.5 h-3.5 rounded-full border border-muted-foreground flex-shrink-0" />
                        <span className="text-sm text-foreground">{check.label}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {uploadState === "ready" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <button
                  onClick={() => setPage("loading")}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-primary hover:bg-[#57a7ad] text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  Generate pairs
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

      </div>
    </div>
  );
}

// ─── Loading Page ─────────────────────────────────────────────────────────────

const LOADING_STEPS = [
  "Reading responses",
  "Checking the data",
  "Calculating compatibility",
  "Putting pairs together",
  "Finishing up",
];

function LoadingPage({ setPage, isDemo }: { setPage: (p: Page) => void; isDemo?: boolean }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let step = 0;
    const st = setInterval(() => {
      step++;
      if (step >= LOADING_STEPS.length) { clearInterval(st); setStepIdx(LOADING_STEPS.length - 1); setTimeout(() => setDone(true), 700); }
      else setStepIdx(step);
    }, 640);
    const pt = setInterval(() => {
      setProgress((p) => { const n = p + 100 / (LOADING_STEPS.length * (640 / 70)); return n >= 100 ? 100 : n; });
    }, 70);
    return () => { clearInterval(st); clearInterval(pt); };
  }, []);

  return (
    <div className="pt-14 min-h-screen flex items-center justify-center">
      <div className="max-w-sm w-full mx-auto px-8 text-center">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex justify-center mb-10">
                <Mascot variant="thinking" size={120} />
              </div>
              <h2 className="text-xl text-foreground mb-2" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>Finding the best matches</h2>
              <p className="text-sm text-muted-foreground mb-10">This usually takes about 5 seconds.</p>

              <div className="space-y-2 mb-8">
                <div className="h-1 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-75" style={{ width: `${Math.min(progress, 100)}%` }} />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{LOADING_STEPS[stepIdx]}</span>
                  <span className="font-mono">{Math.round(Math.min(progress, 100))}%</span>
                </div>
              </div>

              <div className="space-y-1 text-left">
                {LOADING_STEPS.map((s, i) => (
                  <div key={s} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-250 ${i === stepIdx ? "bg-black/5 text-foreground" : i < stepIdx ? "text-muted-foreground/40" : "text-muted-foreground/20"}`}>
                    {i < stepIdx ? (
                      <CheckCircle size={13} className="text-foreground/50 flex-shrink-0" />
                    ) : i === stepIdx ? (
                      <Loader2 size={13} className="text-foreground animate-spin flex-shrink-0" />
                    ) : (
                      <div className="w-3 h-3 rounded-full border border-current opacity-30 flex-shrink-0" />
                    )}
                    <span className="text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
              <div className="flex justify-center mb-8">
                <Mascot variant="happy" size={140} />
              </div>
              <h2 className="text-xl text-foreground mb-2" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>All done!</h2>
              <p className="text-sm text-muted-foreground mb-2">
                {isDemo ? "Sample data loaded — 10 pairs found." : "14 pairs found."} Average compatibility is 89%.
              </p>
              {isDemo ? (
                <p className="text-xs text-primary font-medium mb-8 bg-primary/10 rounded-lg py-2 px-4">
                  ✨ Demo mode — no file uploaded
                </p>
              ) : <div className="mb-8" />}
              <button
                onClick={() => setPage("dashboard")}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-[#57a7ad] text-white text-sm font-medium rounded-lg transition-colors"
              >
                View results
                <ArrowRight size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Pair Details Modal ───────────────────────────────────────────────────────

function PairDetailsModal({ pair, onClose }: { pair: RoommatePair; onClose: () => void }) {
  const matchCount = pair.preferences.filter((p) => p.match).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 12 }}
        transition={{ duration: 0.22 }}
        className="bg-card border border-border rounded-2xl w-full max-w-lg max-h-[88vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10 rounded-t-2xl">
          <div>
            <h3 className="font-semibold text-foreground text-sm">Pair #{pair.id}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Preference comparison</p>
          </div>
          <div className="flex items-center gap-3">
            <CompatibilityBadge score={pair.score} />
            <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-2 gap-3 border-b border-border">
          {[pair.studentA, pair.studentB].map((s, i) => (
            <div key={i} className="bg-secondary/60 rounded-xl p-4">
              <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center mb-3">
                <span className="font-mono text-xs text-foreground font-bold">
                  {s.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div className="font-semibold text-foreground text-sm">{s.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.roll}</div>
              <div className="text-xs text-muted-foreground">{s.dept}</div>
            </div>
          ))}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Preferences</p>
            <span className="text-xs text-muted-foreground">{matchCount} of {pair.preferences.length} match</span>
          </div>

          <div className="space-y-2">
            {pair.preferences.map((pref) => (
              <div key={pref.label} className={`rounded-xl p-4 border ${pref.match ? "border-black/10 bg-black/5" : "border-black/5 bg-black/5"}`}>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-medium text-muted-foreground">{pref.label}</span>
                  {pref.match ? (
                    <CheckCircle size={12} className="text-foreground/50" />
                  ) : (
                    <AlertTriangle size={12} className="text-muted-foreground/60" />
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{pair.studentA.name.split(" ")[0]}</div>
                    <div className="text-sm text-foreground">{pref.studentA}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{pair.studentB.name.split(" ")[0]}</div>
                    <div className="text-sm text-foreground">{pref.studentB}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 border border-border rounded-xl">
            <p className="text-xs font-medium text-muted-foreground mb-2">Summary</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {pair.studentA.name.split(" ")[0]} and {pair.studentB.name.split(" ")[0]} share {matchCount} out of {pair.preferences.length} preferences.
              Their score of {pair.score}% puts them among the top matches in this batch.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

function DashboardPage({ setPage, isDemo }: { setPage: (p: Page) => void; isDemo?: boolean }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"score" | "id">("score");
  const [selectedPair, setSelectedPair] = useState<RoommatePair | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const PER_PAGE = 6;

  const filtered = MOCK_PAIRS
    .filter((p) =>
      [p.studentA.name, p.studentB.name, p.studentA.roll, p.studentB.roll]
        .some((s) => s.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => (sortBy === "score" ? b.score - a.score : a.id - b.id));

  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const avgScore = Math.round(MOCK_PAIRS.reduce((acc, p) => acc + p.score, 0) / MOCK_PAIRS.length);

  return (
    <div className="pt-14 min-h-screen">
      <div className="max-w-6xl mx-auto px-8 py-14">
        {isDemo && (
          <div className="mb-6 flex items-center gap-3 px-5 py-3 bg-primary/10 border border-primary/25 rounded-xl text-sm text-primary font-medium">
            <Play size={13} />
            Demo mode — this is sample data. <button onClick={() => setPage("upload")} className="underline underline-offset-2 hover:no-underline ml-1">Upload your own file</button> to get real results.
          </div>
        )}

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-2xl text-foreground mb-4" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>Roommate Pairs</h1>
            <div className="flex items-center gap-7 text-sm">
              <div>
                <span className="font-mono font-semibold text-foreground">28</span>
                <span className="text-muted-foreground ml-1.5">students</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div>
                <span className="font-mono font-semibold text-foreground">14</span>
                <span className="text-muted-foreground ml-1.5">pairs</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div>
                <span className="font-mono font-semibold text-foreground">{avgScore}%</span>
                <span className="text-muted-foreground ml-1.5">avg. compatibility</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div>
                <span className="font-mono font-semibold text-foreground">2.4s</span>
                <span className="text-muted-foreground ml-1.5">processing time</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3.5 py-2 border border-border text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors">
              <Download size={13} />
              Excel
            </button>
            <button className="flex items-center gap-2 px-3.5 py-2 border border-border text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors">
              <Download size={13} />
              CSV
            </button>
            <button
              onClick={() => setPage("upload")}
              className="flex items-center gap-2 px-3.5 py-2 border border-border text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors"
            >
              <RefreshCw size={13} />
              Generate again
            </button>
          </div>
        </motion.div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search by name or roll number"
              className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-black/20 transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Filter size={14} className="text-muted-foreground" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "score" | "id")}
              className="px-3 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground focus:outline-none cursor-pointer"
            >
              <option value="score">Sort by compatibility</option>
              <option value="id">Sort by pair number</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="border border-border rounded-xl overflow-hidden mb-6">
          <div
            className="grid items-center gap-4 px-6 py-3 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-widest"
            style={{ gridTemplateColumns: "2rem 1fr 1fr 5rem 3.5rem" }}
          >
            <span>#</span>
            <span>Student A</span>
            <span>Student B</span>
            <span>Score</span>
            <span />
          </div>

          {paginated.length === 0 ? (
            <div className="py-20 text-center">
              <div className="flex justify-center mb-4">
                <Mascot variant="sad" size={72} />
              </div>
              <p className="text-sm text-muted-foreground">No pairs match your search.</p>
            </div>
          ) : (
            paginated.map((pair) => (
              <motion.div
                key={pair.id}
                whileHover={{ backgroundColor: "rgba(9,8,15,0.03)" }}
                className="grid items-center gap-4 px-6 py-4 border-b border-border/50 last:border-0 transition-colors"
                style={{ gridTemplateColumns: "2rem 1fr 1fr 5rem 3.5rem" }}
              >
                <span className="font-mono text-xs text-muted-foreground">{pair.id}</span>
                <div>
                  <div className="text-sm font-medium text-foreground">{pair.studentA.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{pair.studentA.roll}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">{pair.studentB.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{pair.studentB.roll}</div>
                </div>
                <CompatibilityBadge score={pair.score} />
                <button
                  onClick={() => setSelectedPair(pair)}
                  className="flex items-center gap-0.5 text-xs text-muted-foreground hover:text-foreground transition-colors font-medium"
                >
                  View <ChevronRight size={11} />
                </button>
              </motion.div>
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{filtered.length} pairs</span>
            <div className="flex items-center gap-2">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}
                className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors">
                <ChevronLeft size={14} />
              </button>
              <span className="text-sm text-foreground px-2 font-mono">{currentPage} / {totalPages}</span>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}
                className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

      </div>

      <AnimatePresence>
        {selectedPair && <PairDetailsModal pair={selectedPair} onClose={() => setSelectedPair(null)} />}
      </AnimatePresence>
    </div>
  );
}

// ─── Analytics Page ───────────────────────────────────────────────────────────

function AnalyticsPage() {
  const flagged = MOCK_PAIRS.filter((p) => p.score < 60);
  const [selectedPair, setSelectedPair] = useState<RoommatePair | null>(null);

  return (
    <div className="pt-14 min-h-screen">
      <div className="max-w-4xl mx-auto px-8 py-14">

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 flex items-center gap-4">
          <Mascot variant="thinking" size={64} />
          <div>
            <h1 className="text-2xl text-foreground mb-1" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>Analytics</h1>
            <p className="text-sm text-muted-foreground">Compatibility distribution and pairs that need your attention — Batch 2024</p>
          </div>
        </motion.div>

        {/* Bar chart only */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }}
          className="border border-border rounded-2xl p-8 mb-8">
          <h3 className="font-semibold text-foreground mb-1">Compatibility Distribution</h3>
          <p className="text-sm text-muted-foreground mb-6">How pairs are spread across score ranges</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={compatibilityDist} barCategoryGap="36%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(9,8,15,0.08)" vertical={false} />
              <XAxis dataKey="range" tick={{ fill: "#565862", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#565862", fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={TIP_STYLE} cursor={{ fill: "rgba(9,8,15,0.04)" }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Pairs">
                {compatibilityDist.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.range === "< 60%" ? "#f87171" : "#68b8be"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Manual review section */}
        {flagged.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}
            className="border-2 border-red-300 bg-red-50 rounded-2xl p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="mt-0.5">
                <Mascot variant="sad" size={52} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle size={16} className="text-red-500" />
                  <h3 className="font-semibold text-foreground">Manual Review Needed</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {flagged.length} {flagged.length === 1 ? "pair has" : "pairs have"} a compatibility score below 60% and may not be a good fit. Please review these before finalising assignments.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {flagged.map((pair) => {
                const matchCount = pair.preferences.filter((p) => p.match).length;
                return (
                  <div
                    key={pair.id}
                    className="bg-white border border-red-200 rounded-xl px-5 py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-red-100 text-red-600 border border-red-200 flex-shrink-0">
                        {pair.score}%
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-foreground truncate">
                          {pair.studentA.name} &amp; {pair.studentB.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {matchCount} of {pair.preferences.length} preferences match · {pair.studentA.dept}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedPair(pair)}
                      className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-medium transition-colors flex-shrink-0 border border-red-200 hover:border-red-400 px-3 py-1.5 rounded-lg bg-white"
                    >
                      Review <ChevronRight size={11} />
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

      </div>

      <AnimatePresence>
        {selectedPair && <PairDetailsModal pair={selectedPair} onClose={() => setSelectedPair(null)} />}
      </AnimatePresence>
    </div>
  );
}

// ─── Help Page ────────────────────────────────────────────────────────────────

const FAQ = [
  { q: "What file formats work here?", a: "We accept .xlsx and .csv files. Export your Google Form responses from Google Sheets using File, Download." },
  { q: "What if a student did not fill the form?", a: "The validation step flags anyone with missing responses. You can follow up with them before generating pairs." },
  { q: "Can I run it again with updated data?", a: "Yes. Click Generate again on the results page and upload a new file. Previous results will be replaced." },
  { q: "How are scores calculated?", a: "Scores reflect how well two students' preferences line up across all questions. The matching happens automatically on our servers." },
  { q: "Can I adjust pairs manually?", a: "Yes. Download the Excel file after generating and make any changes you need before sharing with students." },
  { q: "Is student data saved?", a: "Student data is only kept for your current session. Check your university's data policy before uploading personal data." },
];

function HelpPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="pt-14 min-h-screen">
      <div className="max-w-3xl mx-auto px-8 py-24">

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
          <div className="flex justify-center mb-8">
            <Mascot variant="content" size={92} />
          </div>
          <h1 className="text-2xl text-foreground mb-2" style={{ fontFamily: "'Fredoka One', system-ui, sans-serif" }}>Help</h1>
          <p className="text-muted-foreground text-sm">Got questions? Here are the most common ones.</p>
        </motion.div>

        <div className="space-y-2">
          {FAQ.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-medium text-foreground pr-6 text-sm">{item.q}</span>
                <motion.div animate={{ rotate: open === i ? 90 : 0 }} transition={{ duration: 0.18 }}>
                  <ChevronRight size={14} className="text-muted-foreground flex-shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/40 pt-4">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 border border-border rounded-xl p-8 text-center"
        >
          <h3 className="font-semibold text-foreground mb-2 text-sm">Still stuck?</h3>
          <p className="text-sm text-muted-foreground mb-6">Reach out to your institution's IT support team.</p>
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-border text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors">
            <HelpCircle size={13} />
            Contact support
          </button>
        </motion.div>

      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [isDemoMode, setIsDemoMode] = useState(false);

  const startDemo = () => {
    setIsDemoMode(true);
    setPage("loading");
  };

  const renderPage = () => {
    switch (page) {
      case "home":          return <HomePage setPage={setPage} onDemo={startDemo} />;
      case "how-it-works":  return <HowItWorksPage setPage={setPage} />;
      case "upload":        return <UploadPage setPage={setPage} />;
      case "loading":       return <LoadingPage setPage={setPage} isDemo={isDemoMode} />;
      case "dashboard":     return <DashboardPage setPage={setPage} isDemo={isDemoMode} />;
      case "analytics":     return <AnalyticsPage />;
      case "help":          return <HelpPage />;
      default:              return <HomePage setPage={setPage} onDemo={startDemo} />;
    }
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <Navbar page={page} setPage={setPage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
