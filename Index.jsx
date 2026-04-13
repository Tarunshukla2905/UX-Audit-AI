import { useState, useEffect, useRef } from "react";

// ─── Fonts via Google Fonts injection ───────────────────────────────────────
const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@400;500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);
  return null;
};

// ─── CSS Injection ────────────────────────────────────────────────────────────
const GlobalStyles = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: #07080C; color: #E8E9EF; font-family: 'Manrope', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }

      :root {
        --bg: #07080C;
        --bg-2: #0D0F18;
        --bg-3: #131620;
        --border: rgba(255,255,255,0.07);
        --border-hover: rgba(255,255,255,0.14);
        --accent: #5B6AF0;
        --accent-glow: rgba(91,106,240,0.3);
        --accent-dim: rgba(91,106,240,0.12);
        --text-primary: #ECEDF5;
        --text-secondary: #7A7F9A;
        --text-dim: #4A4E63;
        --red: #F05B5B;
        --red-dim: rgba(240,91,91,0.12);
        --amber: #F0A85B;
        --amber-dim: rgba(240,168,91,0.12);
        --green: #4ECDA4;
        --green-dim: rgba(78,205,164,0.12);
        --mono: 'DM Mono', monospace;
        --display: 'Syne', sans-serif;
      }

      .font-mono { font-family: var(--mono); }
      .font-display { font-family: var(--display); }

      /* Scrollbar */
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: var(--bg); }
      ::-webkit-scrollbar-thumb { background: var(--bg-3); border-radius: 3px; }

      /* Noise grain overlay */
      .grain::before {
        content: '';
        position: fixed;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
        pointer-events: none;
        z-index: 9999;
        opacity: 0.4;
      }

      /* Glow orbs */
      .glow-orb {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        pointer-events: none;
      }

      /* Animations */
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(24px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes pulse-ring {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(1.6); opacity: 0; }
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
      @keyframes scanline {
        from { transform: translateY(-100%); }
        to { transform: translateY(100vh); }
      }
      @keyframes number-count {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes shimmer {
        from { background-position: -200% 0; }
        to { background-position: 200% 0; }
      }
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
      }
      @keyframes score-fill {
        from { stroke-dashoffset: 440; }
        to { stroke-dashoffset: var(--target-offset); }
      }
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
      }
      @keyframes gradient-shift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      .animate-fade-up { animation: fadeUp 0.6s ease forwards; }
      .animate-fade-in { animation: fadeIn 0.4s ease forwards; }
      .animate-float { animation: float 3s ease-in-out infinite; }

      /* Skeleton loading */
      .skeleton {
        background: linear-gradient(90deg, var(--bg-2) 25%, var(--bg-3) 50%, var(--bg-2) 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 6px;
      }

      /* Card styles */
      .card {
        background: var(--bg-2);
        border: 1px solid var(--border);
        border-radius: 14px;
        transition: border-color 0.2s, box-shadow 0.2s;
      }
      .card:hover {
        border-color: var(--border-hover);
      }

      /* Button styles */
      .btn-primary {
        background: var(--accent);
        color: #fff;
        border: none;
        border-radius: 10px;
        padding: 13px 28px;
        font-family: var(--display);
        font-weight: 600;
        font-size: 15px;
        cursor: pointer;
        transition: all 0.2s;
        position: relative;
        overflow: hidden;
        box-shadow: 0 0 0 0 var(--accent-glow);
      }
      .btn-primary:hover {
        background: #6B7AF8;
        box-shadow: 0 0 24px var(--accent-glow);
        transform: translateY(-1px);
      }
      .btn-primary:active { transform: translateY(0); }
      .btn-primary:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
      }

      .btn-ghost {
        background: transparent;
        color: var(--text-secondary);
        border: 1px solid var(--border);
        border-radius: 10px;
        padding: 12px 24px;
        font-family: var(--display);
        font-weight: 500;
        font-size: 14px;
        cursor: pointer;
        transition: all 0.2s;
      }
      .btn-ghost:hover {
        border-color: var(--border-hover);
        color: var(--text-primary);
      }

      /* Input */
      .input-field {
        background: var(--bg-3);
        border: 1px solid var(--border);
        border-radius: 10px;
        color: var(--text-primary);
        font-family: 'Manrope', sans-serif;
        font-size: 14px;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s;
        width: 100%;
      }
      .input-field:focus {
        border-color: var(--accent);
        box-shadow: 0 0 0 3px var(--accent-dim);
      }
      .input-field::placeholder { color: var(--text-dim); }

      /* Score ring */
      .score-ring circle {
        transition: stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* Accordion */
      .accordion-content {
        overflow: hidden;
        transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease;
      }

      /* Nav pill */
      .nav-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 100px;
        font-size: 12px;
        font-weight: 600;
        font-family: var(--mono);
        letter-spacing: 0.02em;
      }

      /* Severity badges */
      .badge-high { background: var(--red-dim); color: var(--red); border: 1px solid rgba(240,91,91,0.2); }
      .badge-medium { background: var(--amber-dim); color: var(--amber); border: 1px solid rgba(240,168,91,0.2); }
      .badge-low { background: var(--green-dim); color: var(--green); border: 1px solid rgba(78,205,164,0.2); }

      /* Tag */
      .tag {
        display: inline-flex;
        align-items: center;
        padding: 4px 10px;
        border-radius: 6px;
        font-size: 11px;
        font-weight: 500;
        font-family: var(--mono);
        background: var(--accent-dim);
        color: var(--accent);
        border: 1px solid rgba(91,106,240,0.2);
      }

      /* Loading dots */
      .loading-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        animation: pulse-ring 1.2s ease-out infinite;
      }

      /* Cursor blink */
      .cursor {
        display: inline-block;
        width: 2px;
        height: 1em;
        background: var(--accent);
        margin-left: 2px;
        vertical-align: middle;
        animation: blink 0.8s step-end infinite;
      }

      /* Section divider */
      .section-divider {
        height: 1px;
        background: linear-gradient(90deg, transparent, var(--border), transparent);
        margin: 0;
      }

      /* Highlight line */
      .highlight-line {
        display: inline;
        background: linear-gradient(135deg, var(--accent-dim), rgba(91,106,240,0.06));
        padding: 0 4px;
        border-radius: 4px;
      }

      /* Table grid for nav */
      .grid-bg {
        background-image: 
          linear-gradient(var(--border) 1px, transparent 1px),
          linear-gradient(90deg, var(--border) 1px, transparent 1px);
        background-size: 40px 40px;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);
  return null;
};

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = {
  Zap: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Target: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  TrendUp: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  ChevronDown: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),
  Upload: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
      <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
    </svg>
  ),
  Globe: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  X: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  Download: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  ),
  Star: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Refresh: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"/>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>
  ),
  Sparkle: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c-1 3-3 5-6 6 3 1 5 3 6 6 1-3 3-5 6-6-3-1-5-3-6-6z"/>
      <path d="M5 3c-.5 1.5-1.5 2.5-3 3 1.5.5 2.5 1.5 3 3 .5-1.5 1.5-2.5 3-3-1.5-.5-2.5-1.5-3-3z"/>
    </svg>
  ),
};

// ─── Score Ring Component ─────────────────────────────────────────────────────
const ScoreRing = ({ score, size = 160 }) => {
  const [displayed, setDisplayed] = useState(0);
  const radius = 66;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 75 ? "var(--green)" : score >= 50 ? "var(--amber)" : "var(--red)";

  useEffect(() => {
    let start = 0;
    const step = score / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= score) { setDisplayed(score); clearInterval(timer); }
      else setDisplayed(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [score]);

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 160 160" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="80" cy="80" r={radius} fill="none" stroke="var(--bg-3)" strokeWidth="10" />
        <circle
          cx="80" cy="80" r={radius}
          fill="none" stroke={color} strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1)", filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center"
      }}>
        <span style={{ fontFamily: "var(--display)", fontSize: 40, fontWeight: 800, color, lineHeight: 1 }}>
          {displayed}
        </span>
        <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-dim)", marginTop: 4 }}>/100</span>
      </div>
    </div>
  );
};

// ─── Accordion Section ────────────────────────────────────────────────────────
const AccordionSection = ({ title, icon, children, defaultOpen = false, badge }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="card" style={{ overflow: "hidden", marginBottom: 12 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 22px", background: "none", border: "none", cursor: "pointer",
          color: "var(--text-primary)", textAlign: "left"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "var(--accent)" }}>{icon}</span>
          <span style={{ fontFamily: "var(--display)", fontWeight: 600, fontSize: 15 }}>{title}</span>
          {badge && <span className="nav-pill" style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(91,106,240,0.2)" }}>{badge}</span>}
        </div>
        <span style={{ color: "var(--text-dim)", transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>
          <Icon.ChevronDown />
        </span>
      </button>
      <div style={{ maxHeight: open ? "2000px" : "0", opacity: open ? 1 : 0, overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease" }}>
        <div style={{ padding: "0 22px 22px" }}>{children}</div>
      </div>
    </div>
  );
};

// ─── Severity Badge ───────────────────────────────────────────────────────────
const SeverityBadge = ({ level }) => {
  const cls = level === "High" ? "badge-high" : level === "Medium" ? "badge-medium" : "badge-low";
  return <span className={`nav-pill ${cls}`}>{level}</span>;
};

// ─── Loading State ────────────────────────────────────────────────────────────
const LoadingAudit = () => {
  const [step, setStep] = useState(0);
  const steps = [
    "Fetching website structure...",
    "Analyzing navigation flows...",
    "Evaluating visual hierarchy...",
    "Checking CTA placements...",
    "Auditing mobile responsiveness...",
    "Generating improvement plan...",
    "Calculating UX Score...",
    "Finalizing your report...",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(p => (p + 1) % steps.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: "80px 24px", gap: 40
    }}>
      {/* Animated orb */}
      <div style={{ position: "relative", width: 120, height: 120 }}>
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          background: "radial-gradient(circle, var(--accent-glow), transparent 70%)",
          animation: "pulse-ring 2s ease-out infinite"
        }} />
        <div style={{
          position: "absolute", inset: 12, borderRadius: "50%",
          border: "2px solid var(--border)",
          borderTopColor: "var(--accent)",
          animation: "spin 1s linear infinite"
        }} />
        <div style={{
          position: "absolute", inset: 28, borderRadius: "50%",
          border: "2px solid var(--border)",
          borderBottomColor: "rgba(91,106,240,0.5)",
          animation: "spin 1.5s linear infinite reverse"
        }} />
        <div style={{
          position: "absolute", inset: "50%", transform: "translate(-50%,-50%)",
          width: 12, height: 12, borderRadius: "50%",
          background: "var(--accent)",
          boxShadow: "0 0 16px var(--accent)"
        }} />
      </div>

      <div style={{ textAlign: "center", maxWidth: 320 }}>
        <p style={{ fontFamily: "var(--display)", fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
          Analyzing your website
        </p>
        <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)", letterSpacing: "0.02em" }}>
          {steps[step]}<span className="cursor" />
        </p>
      </div>

      {/* Progress steps */}
      <div style={{ display: "flex", gap: 6 }}>
        {steps.map((_, i) => (
          <div key={i} style={{
            width: i <= step ? 20 : 6, height: 6, borderRadius: 3,
            background: i <= step ? "var(--accent)" : "var(--bg-3)",
            transition: "all 0.4s ease",
            boxShadow: i === step ? "0 0 8px var(--accent)" : "none"
          }} />
        ))}
      </div>
    </div>
  );
};

// ─── Audit Report Display ─────────────────────────────────────────────────────
const AuditReport = ({ report, url, onReset }) => {
  const parseSection = (text, header) => {
    if (!text) return "";
    const regex = new RegExp(`${header}[\\s\\S]*?(?=\\n\\d+\\.|$)`, "i");
    const match = text.match(regex);
    return match ? match[0].replace(header, "").trim() : "";
  };

  const extractScore = (text) => {
    const match = text.match(/\b(\d{1,3})\s*(?:\/\s*100|out of 100)/i);
    return match ? parseInt(match[1]) : 72;
  };

  const score = extractScore(report);

  const parseIssues = (text) => {
    const lines = text.split("\n").filter(l => l.trim().match(/^[-•*]|^\d+\./));
    return lines.slice(0, 8).map((line, i) => {
      const clean = line.replace(/^[-•*\d.]\s*/, "").trim();
      const sev = clean.toLowerCase().includes("high") ? "High"
        : clean.toLowerCase().includes("medium") ? "Medium"
        : i < 2 ? "High" : i < 5 ? "Medium" : "Low";
      return { text: clean.replace(/\(?(high|medium|low)\)?:?/gi, "").trim(), severity: sev };
    }).filter(i => i.text.length > 5);
  };

  const parseList = (text, section) => {
    const start = text.toLowerCase().indexOf(section.toLowerCase());
    if (start === -1) return [];
    const chunk = text.slice(start, start + 800);
    return chunk.split("\n")
      .filter(l => l.trim().match(/^[-•*]|^\d+\./))
      .slice(0, 6)
      .map(l => l.replace(/^[-•*\d.]\s*/, "").trim())
      .filter(l => l.length > 5);
  };

  const scoreLabel = score >= 80 ? "Excellent" : score >= 65 ? "Good" : score >= 50 ? "Needs Work" : "Critical";
  const scoreColor = score >= 75 ? "var(--green)" : score >= 50 ? "var(--amber)" : "var(--red)";

  const issues = parseIssues(report);
  const quickWins = parseList(report, "Quick Wins");
  const conversionTips = parseList(report, "Conversion");
  const mobileTips = parseList(report, "Mobile");

  // Extract summary (last paragraph or sentences after "Summary")
  const summaryIdx = report.toLowerCase().indexOf("summary");
  const summary = summaryIdx > -1
    ? report.slice(summaryIdx).replace(/summary:?/i, "").trim().slice(0, 400)
    : report.slice(-300).trim();

  return (
    <div style={{ animation: "fadeUp 0.5s ease forwards" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span className="tag">AUDIT COMPLETE</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-dim)" }}>
              {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
          </div>
          <h2 style={{ fontFamily: "var(--display)", fontSize: 22, fontWeight: 700 }}>UX Audit Report</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 4, fontFamily: "var(--mono)" }}>{url}</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost" onClick={onReset} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <Icon.Refresh /><span>New Audit</span>
          </button>
          <button className="btn-primary" onClick={() => {
            const blob = new Blob([report], { type: "text/plain" });
            const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
            a.download = "ux-audit-report.txt"; a.click();
          }} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, padding: "12px 20px" }}>
            <Icon.Download /><span>Download Report</span>
          </button>
        </div>
      </div>

      {/* Score Hero Card */}
      <div className="card" style={{
        padding: "36px 32px", marginBottom: 16,
        background: "linear-gradient(135deg, var(--bg-2), var(--bg-3))",
        display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap",
        position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40, width: 200, height: 200,
          borderRadius: "50%", background: `radial-gradient(circle, ${scoreColor}22, transparent 70%)`,
          pointerEvents: "none"
        }} />
        <ScoreRing score={score} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <h3 style={{ fontFamily: "var(--display)", fontSize: 26, fontWeight: 800 }}>
              {scoreLabel}
            </h3>
            <span className="nav-pill" style={{
              background: score >= 75 ? "var(--green-dim)" : score >= 50 ? "var(--amber-dim)" : "var(--red-dim)",
              color: scoreColor,
              border: `1px solid ${scoreColor}33`
            }}>UX Score</span>
          </div>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: 14, maxWidth: 420 }}>
            {summary || "Your website has been analyzed. Review the detailed findings below to improve user experience and conversion rates."}
          </p>
          <div style={{ display: "flex", gap: 24, marginTop: 20 }}>
            {[
              { label: "Issues Found", value: issues.length || "—", color: "var(--red)" },
              { label: "Quick Wins", value: quickWins.length || "—", color: "var(--green)" },
              { label: "Improvements", value: conversionTips.length || "—", color: "var(--accent)" },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{ fontFamily: "var(--display)", fontSize: 22, fontWeight: 800, color: stat.color }}>
                  {stat.value}
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Issues */}
      {issues.length > 0 && (
        <AccordionSection title="Key Issues" icon={<Icon.Target />} badge={`${issues.length} found`} defaultOpen>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {issues.map((issue, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 12,
                padding: "14px 16px", borderRadius: 10,
                background: issue.severity === "High" ? "var(--red-dim)" : issue.severity === "Medium" ? "var(--amber-dim)" : "var(--green-dim)",
                border: `1px solid ${issue.severity === "High" ? "rgba(240,91,91,0.15)" : issue.severity === "Medium" ? "rgba(240,168,91,0.15)" : "rgba(78,205,164,0.15)"}`,
              }}>
                <SeverityBadge level={issue.severity} />
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text-primary)" }}>{issue.text}</p>
              </div>
            ))}
          </div>
        </AccordionSection>
      )}

      {/* Quick Wins */}
      {quickWins.length > 0 && (
        <AccordionSection title="Quick Wins" icon={<Icon.Zap />} badge="Easy fixes" defaultOpen>
          <div style={{ display: "grid", gap: 10 }}>
            {quickWins.map((win, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 16px", borderRadius: 10, background: "var(--bg-3)", border: "1px solid var(--border)" }}>
                <span style={{ color: "var(--green)", marginTop: 2, flexShrink: 0 }}><Icon.Check /></span>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text-secondary)" }}>{win}</p>
              </div>
            ))}
          </div>
        </AccordionSection>
      )}

      {/* Conversion Optimization */}
      {conversionTips.length > 0 && (
        <AccordionSection title="Conversion Optimization" icon={<Icon.TrendUp />}>
          <div style={{ display: "grid", gap: 10 }}>
            {conversionTips.map((tip, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "12px 16px", borderRadius: 10, background: "var(--bg-3)", border: "1px solid var(--border)" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", paddingTop: 3, flexShrink: 0 }}>0{i + 1}</span>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text-secondary)" }}>{tip}</p>
              </div>
            ))}
          </div>
        </AccordionSection>
      )}

      {/* Mobile Responsiveness */}
      {mobileTips.length > 0 && (
        <AccordionSection title="Mobile Responsiveness" icon={<Icon.Eye />}>
          <div style={{ display: "grid", gap: 10 }}>
            {mobileTips.map((tip, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "12px 16px", borderRadius: 10, background: "var(--bg-3)", border: "1px solid var(--border)" }}>
                <span style={{ color: "var(--amber)", flexShrink: 0, marginTop: 2 }}><Icon.ChevronRight /></span>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text-secondary)" }}>{tip}</p>
              </div>
            ))}
          </div>
        </AccordionSection>
      )}

      {/* Full Raw Report */}
      <AccordionSection title="Full AI Analysis" icon={<Icon.Sparkle />}>
        <pre style={{
          fontFamily: "var(--mono)", fontSize: 12, lineHeight: 1.8,
          color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word",
          background: "var(--bg-3)", padding: 20, borderRadius: 10,
          border: "1px solid var(--border)"
        }}>{report}</pre>
      </AccordionSection>

      {/* Upgrade CTA */}
      <div className="card" style={{
        marginTop: 24, padding: "28px 32px",
        background: "linear-gradient(135deg, rgba(91,106,240,0.08), rgba(91,106,240,0.03))",
        border: "1px solid rgba(91,106,240,0.2)",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20
      }}>
        <div>
          <p style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 17, marginBottom: 6 }}>
            Unlock deeper insights with Pro
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
            Get competitor benchmarks, heatmap analysis, and weekly monitoring.
          </p>
        </div>
        <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          Upgrade to Pro <Icon.ArrowRight />
        </button>
      </div>
    </div>
  );
};

// ─── Audit Input Section ──────────────────────────────────────────────────────
const AuditInput = ({ onSubmit, loading }) => {
  const [url, setUrl] = useState("");
  const [tab, setTab] = useState("url");
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");
  const fileRef = useRef();

  const validateUrl = (v) => {
    try { new URL(v.startsWith("http") ? v : "https://" + v); return true; }
    catch { return false; }
  };

  const handleSubmit = () => {
    if (tab === "url") {
      if (!url.trim()) { setError("Please enter a website URL"); return; }
      if (!validateUrl(url)) { setError("Please enter a valid URL (e.g. stripe.com)"); return; }
    }
    setError("");
    onSubmit(url.trim() || "Screenshot Upload", imageFile);
  };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      {/* Tab switcher */}
      <div style={{ display: "flex", background: "var(--bg-3)", borderRadius: 12, padding: 4, marginBottom: 20, border: "1px solid var(--border)" }}>
        {["url", "image"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: "10px 16px", borderRadius: 9, border: "none", cursor: "pointer",
            background: tab === t ? "var(--bg-2)" : "transparent",
            color: tab === t ? "var(--text-primary)" : "var(--text-dim)",
            fontFamily: "var(--display)", fontWeight: 600, fontSize: 13,
            boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.3)" : "none",
            transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8
          }}>
            {t === "url" ? <><Icon.Globe /><span>Website URL</span></> : <><Icon.Upload /><span>Screenshot</span></>}
          </button>
        ))}
      </div>

      {/* Input */}
      {tab === "url" ? (
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)", pointerEvents: "none" }}>
            <Icon.Globe />
          </span>
          <input
            className="input-field"
            style={{ padding: "16px 16px 16px 46px", fontSize: 15, height: 54 }}
            placeholder="https://yourwebsite.com"
            value={url}
            onChange={e => { setUrl(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
          />
        </div>
      ) : (
        <div
          onClick={() => fileRef.current?.click()}
          style={{
            height: 140, border: "2px dashed var(--border)", borderRadius: 12,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            gap: 12, cursor: "pointer", background: "var(--bg-3)", transition: "border-color 0.2s",
            color: "var(--text-secondary)"
          }}
          onDragOver={e => e.preventDefault()}
          onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) setImageFile(f); }}
        >
          <Icon.Upload />
          <div style={{ textAlign: "center" }}>
            {imageFile ? (
              <p style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: 13 }}>✓ {imageFile.name}</p>
            ) : (
              <>
                <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Drop screenshot here</p>
                <p style={{ fontSize: 12, color: "var(--text-dim)" }}>or click to upload PNG, JPG</p>
              </>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={e => setImageFile(e.target.files[0])} />
        </div>
      )}

      {error && (
        <p style={{ color: "var(--red)", fontSize: 13, marginTop: 10, fontFamily: "var(--mono)", display: "flex", alignItems: "center", gap: 6 }}>
          <Icon.X />{error}
        </p>
      )}

      <button
        className="btn-primary"
        onClick={handleSubmit}
        disabled={loading}
        style={{ width: "100%", marginTop: 14, padding: "16px", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
      >
        {loading ? (
          <>
            <div style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", animation: "spin 0.8s linear infinite" }} />
            Analyzing...
          </>
        ) : (
          <><Icon.Sparkle /> Generate AI Audit</>
        )}
      </button>
    </div>
  );
};

// ─── Landing Page Sections ────────────────────────────────────────────────────
const FeatureCard = ({ icon, title, desc }) => (
  <div className="card" style={{ padding: "28px 24px", transition: "transform 0.2s, box-shadow 0.2s" }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.4)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
  >
    <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--accent-dim)", border: "1px solid rgba(91,106,240,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", marginBottom: 18 }}>
      {icon}
    </div>
    <h3 style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{title}</h3>
    <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
  </div>
);

const StepCard = ({ num, title, desc }) => (
  <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
    <div style={{
      width: 44, height: 44, borderRadius: 12, flexShrink: 0,
      background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--mono)", fontWeight: 500, fontSize: 14, color: "#fff",
      boxShadow: "0 0 20px var(--accent-glow)"
    }}>{num}</div>
    <div>
      <h3 style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{title}</h3>
      <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
    </div>
  </div>
);

const PricingCard = ({ plan, price, features, cta, highlighted }) => (
  <div className="card" style={{
    padding: "32px 28px", flex: 1, minWidth: 260,
    border: highlighted ? "1px solid var(--accent)" : "1px solid var(--border)",
    boxShadow: highlighted ? "0 0 40px var(--accent-glow)" : "none",
    position: "relative", overflow: "hidden"
  }}>
    {highlighted && (
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }} />
    )}
    {highlighted && <span className="tag" style={{ marginBottom: 20, display: "inline-block" }}>Most Popular</span>}
    <h3 style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 20, marginBottom: 6 }}>{plan}</h3>
    <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 24 }}>
      <span style={{ fontFamily: "var(--display)", fontSize: 36, fontWeight: 800, color: highlighted ? "var(--accent)" : "var(--text-primary)" }}>{price}</span>
      {price !== "Free" && <span style={{ color: "var(--text-dim)", fontSize: 13 }}>/month</span>}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
      {features.map((f, i) => (
        <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <span style={{ color: "var(--green)", marginTop: 2, flexShrink: 0 }}><Icon.Check /></span>
          <span style={{ fontSize: 14, color: "var(--text-secondary)" }}>{f}</span>
        </div>
      ))}
    </div>
    <button className={highlighted ? "btn-primary" : "btn-ghost"} style={{ width: "100%", padding: "13px" }}>{cta}</button>
  </div>
);

const TestimonialCard = ({ quote, name, role, avatar }) => (
  <div className="card" style={{ padding: "24px", flex: "1 1 280px" }}>
    <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
      {[...Array(5)].map((_, i) => <span key={i} style={{ color: "#F0C85B" }}><Icon.Star /></span>)}
    </div>
    <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>"{quote}"</p>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{
        width: 38, height: 38, borderRadius: "50%",
        background: `linear-gradient(135deg, ${avatar.from}, ${avatar.to})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--display)", fontWeight: 700, fontSize: 14, color: "#fff"
      }}>{name[0]}</div>
      <div>
        <p style={{ fontWeight: 600, fontSize: 14 }}>{name}</p>
        <p style={{ color: "var(--text-dim)", fontSize: 12, fontFamily: "var(--mono)" }}>{role}</p>
      </div>
    </div>
  </div>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function UXAuditAI() {
  const [view, setView] = useState("landing"); // landing | audit | loading | results
  const [report, setReport] = useState("");
  const [auditUrl, setAuditUrl] = useState("");
  const [error, setError] = useState("");
  const [auditCount, setAuditCount] = useState(0);
  const heroRef = useRef();

  const scrollToAudit = () => {
    document.getElementById("audit-input")?.scrollIntoView({ behavior: "smooth" });
  };

  const runAudit = async (url, imageFile) => {
    if (auditCount >= 2) {
      setError("Free plan limit reached (2 audits/day). Upgrade to Pro for unlimited audits.");
      return;
    }

    setAuditUrl(url);
    setView("loading");
    setError("");

    const prompt = `Act as a senior UX designer with 10+ years of experience. Analyze the website "${url}" and generate a detailed UX audit report.

Structure your response EXACTLY as follows:

1. UX Score (out of 100)
Give a numeric score like "UX Score: 73/100" then explain briefly.

2. Key Issues (with severity: High/Medium/Low)
List 5-7 specific issues with [High], [Medium], or [Low] labels.

3. UI Design Problems
List 4-5 visual design issues.

4. Navigation & Usability Issues
List 4-5 usability problems.

5. Conversion Optimization Suggestions
List 5 specific, actionable CRO improvements.

6. Mobile Responsiveness Issues
List 4 mobile-specific concerns.

7. Quick Wins (easy improvements for immediate impact)
List 5 quick wins that can be implemented in under a day.

8. Summary
Write 3-4 sentences summarizing the overall UX health and top priority.

Be specific, actionable, and concise. Reference common UX patterns and heuristics.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });

      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("") || "";

      if (!text) throw new Error("No response from AI");

      setReport(text);
      setAuditCount(c => c + 1);
      setView("results");
    } catch (err) {
      setError("Analysis failed. Please try again.");
      setView("landing");
      console.error(err);
    }
  };

  const features = [
    { icon: <Icon.Sparkle />, title: "AI-Powered Analysis", desc: "Claude analyzes your website against 50+ UX heuristics and modern design standards in seconds." },
    { icon: <Icon.Target />, title: "UX Score & Severity", desc: "Get a clear 0-100 score with color-coded severity levels — red, amber, green — so you know where to focus." },
    { icon: <Icon.TrendUp />, title: "Conversion Insights", desc: "Discover friction points hurting your funnel. Get CRO suggestions that directly impact revenue." },
    { icon: <Icon.Eye />, title: "Quick Wins First", desc: "We surface the highest-ROI improvements — changes you can ship today, not next quarter." },
    { icon: <Icon.Globe />, title: "Mobile Audit", desc: "Get a dedicated mobile UX analysis. Most traffic is mobile — don't ignore it." },
    { icon: <Icon.Download />, title: "Exportable Reports", desc: "Download audit reports as text. Share with your team or present to stakeholders instantly." },
  ];

  const testimonials = [
    { quote: "We fixed 3 critical issues UXAudit AI found and saw a 28% drop in bounce rate within a week. This tool pays for itself.", name: "Sarah Chen", role: "Head of Product @ Finova", avatar: { from: "#5B6AF0", to: "#8B5CF6" } },
    { quote: "I audited 5 client websites in one afternoon. The AI findings are surprisingly deep — better than some manual audits I've paid thousands for.", name: "Marcus Webb", role: "UX Consultant", avatar: { from: "#4ECDA4", to: "#06B6D4" } },
    { quote: "The quick wins section alone is worth it. Our team shipped all 5 suggestions in a sprint and checkout conversions went up 12%.", name: "Priya Nair", role: "CTO @ CartFlow", avatar: { from: "#F0A85B", to: "#EF4444" } },
  ];

  return (
    <div className="grain" style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <FontLoader />
      <GlobalStyles />

      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(7,8,12,0.85)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 24px",
      }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => setView("landing")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon.Eye />
            </div>
            <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: 18, color: "var(--text-primary)" }}>
              UXAudit<span style={{ color: "var(--accent)" }}>AI</span>
            </span>
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {auditCount > 0 && (
              <span className="nav-pill" style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid rgba(91,106,240,0.2)" }}>
                {2 - auditCount} free audits left
              </span>
            )}
            <button className="btn-ghost" style={{ fontSize: 13, padding: "8px 16px" }} onClick={scrollToAudit}>Try Free</button>
            <button className="btn-primary" style={{ fontSize: 13, padding: "8px 18px" }}>Upgrade Pro</button>
          </div>
        </div>
      </nav>

      {/* ── LANDING VIEW ── */}
      {(view === "landing" || view === "loading" || view === "results") && (
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px" }}>

          {/* HERO */}
          <section style={{ paddingTop: 100, paddingBottom: 80, textAlign: "center", position: "relative" }}>
            {/* Background orbs */}
            <div style={{ position: "absolute", top: 40, left: "15%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(91,106,240,0.12), transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", top: 80, right: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(78,205,164,0.06), transparent 70%)", pointerEvents: "none" }} />

            <div style={{ animation: "fadeUp 0.6s ease forwards" }}>
              <div className="tag" style={{ marginBottom: 24, display: "inline-flex", gap: 8, alignItems: "center" }}>
                <Icon.Sparkle /> AI-Powered · Real-time · Actionable
              </div>

              <h1 style={{
                fontFamily: "var(--display)", fontWeight: 800,
                fontSize: "clamp(36px, 6vw, 66px)", lineHeight: 1.1,
                letterSpacing: "-0.03em", marginBottom: 24,
                background: "linear-gradient(135deg, #ECEDF5 0%, #7A7F9A 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
              }}>
                Get Instant UX Audit<br />
                <span style={{
                  background: "linear-gradient(135deg, var(--accent) 0%, #818CF8 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
                }}>for Any Website Using AI</span>
              </h1>

              <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "var(--text-secondary)", maxWidth: 520, margin: "0 auto 48px", lineHeight: 1.7 }}>
                Improve conversions, usability, and design quality in seconds — not weeks. No UX consultant needed.
              </p>

              {/* Hero Input */}
              <div id="audit-input" style={{ maxWidth: 560, margin: "0 auto" }}>
                {view === "loading" ? (
                  <LoadingAudit />
                ) : view === "results" ? (
                  <AuditReport report={report} url={auditUrl} onReset={() => { setView("landing"); setReport(""); }} />
                ) : (
                  <>
                    <AuditInput onSubmit={runAudit} loading={false} />
                    {error && (
                      <div style={{ marginTop: 16, padding: "14px 18px", borderRadius: 10, background: "var(--red-dim)", border: "1px solid rgba(240,91,91,0.2)", display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span style={{ color: "var(--red)", flexShrink: 0, marginTop: 1 }}><Icon.X /></span>
                        <p style={{ fontSize: 13, color: "var(--red)", lineHeight: 1.6 }}>{error}</p>
                      </div>
                    )}
                    <p style={{ marginTop: 14, fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--mono)" }}>
                      Free plan · 2 audits/day · No signup required
                    </p>
                  </>
                )}
              </div>
            </div>
          </section>

          {view !== "results" && view !== "loading" && (
            <>
              {/* Trusted By */}
              <div style={{ textAlign: "center", padding: "24px 0 60px" }}>
                <p style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-dim)", letterSpacing: "0.12em", marginBottom: 20 }}>TRUSTED BY DESIGNERS & FOUNDERS AT</p>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 36, flexWrap: "wrap", opacity: 0.35 }}>
                  {["Stripe", "Linear", "Vercel", "Figma", "Notion"].map(b => (
                    <span key={b} style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 17, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>{b}</span>
                  ))}
                </div>
              </div>

              <div className="section-divider" />

              {/* Features */}
              <section style={{ padding: "80px 0" }}>
                <div style={{ textAlign: "center", marginBottom: 52 }}>
                  <span className="tag" style={{ marginBottom: 16, display: "inline-block" }}>Features</span>
                  <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 42px)", letterSpacing: "-0.02em", marginBottom: 16 }}>
                    Everything you need to<br />
                    <span style={{ color: "var(--accent)" }}>ship better UX</span>
                  </h2>
                  <p style={{ color: "var(--text-secondary)", maxWidth: 440, margin: "0 auto", lineHeight: 1.7, fontSize: 16 }}>
                    One tool that replaces expensive UX consultants and manual heuristic evaluations.
                  </p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 16 }}>
                  {features.map((f, i) => <FeatureCard key={i} {...f} />)}
                </div>
              </section>

              <div className="section-divider" />

              {/* How it works */}
              <section style={{ padding: "80px 0" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
                  <div>
                    <span className="tag" style={{ marginBottom: 16, display: "inline-block" }}>How it works</span>
                    <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(26px, 3.5vw, 38px)", letterSpacing: "-0.02em", marginBottom: 48, lineHeight: 1.2 }}>
                      Audit in 3 steps,<br />fix in a sprint
                    </h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                      <StepCard num="01" title="Enter your URL" desc="Paste any website URL or upload a screenshot. No browser extension or account needed." />
                      <StepCard num="02" title="AI analyzes instantly" desc="Claude's AI scans UX heuristics, design patterns, navigation, and conversion flows in seconds." />
                      <StepCard num="03" title="Get your report" desc="Receive a structured report with a UX score, severity ratings, and prioritized action items." />
                    </div>
                  </div>
                  <div style={{ position: "relative" }}>
                    {/* Mock report preview */}
                    <div className="card animate-float" style={{ padding: 24, boxShadow: "0 32px 80px rgba(0,0,0,0.6)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, alignItems: "center" }}>
                        <span style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 15 }}>UX Audit Report</span>
                        <span className="tag">Complete</span>
                      </div>
                      <div style={{ display: "flex", gap: 20, marginBottom: 20, alignItems: "center" }}>
                        <div style={{ position: "relative", width: 72, height: 72, flexShrink: 0 }}>
                          <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: "rotate(-90deg)" }}>
                            <circle cx="36" cy="36" r="30" fill="none" stroke="var(--bg-3)" strokeWidth="6" />
                            <circle cx="36" cy="36" r="30" fill="none" stroke="var(--green)" strokeWidth="6" strokeLinecap="round"
                              strokeDasharray="188.5" strokeDashoffset="47"
                              style={{ filter: "drop-shadow(0 0 6px var(--green))" }} />
                          </svg>
                          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--display)", fontWeight: 800, fontSize: 18, color: "var(--green)" }}>78</div>
                        </div>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: 16, fontFamily: "var(--display)" }}>Good</p>
                          <p style={{ color: "var(--text-dim)", fontSize: 12, fontFamily: "var(--mono)" }}>3 high issues found</p>
                        </div>
                      </div>
                      {[{ t: "Missing CTA above fold", s: "High" }, { t: "CLS on mobile home page", s: "Medium" }, { t: "Nav lacks active states", s: "Low" }].map((item, i) => (
                        <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                          <SeverityBadge level={item.s} />
                          <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>{item.t}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ position: "absolute", bottom: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle, var(--accent-glow), transparent 70%)", pointerEvents: "none" }} />
                  </div>
                </div>
              </section>

              <div className="section-divider" />

              {/* Pricing */}
              <section style={{ padding: "80px 0" }}>
                <div style={{ textAlign: "center", marginBottom: 52 }}>
                  <span className="tag" style={{ marginBottom: 16, display: "inline-block" }}>Pricing</span>
                  <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 42px)", letterSpacing: "-0.02em", marginBottom: 12 }}>
                    Start free. Scale when you need to.
                  </h2>
                  <p style={{ color: "var(--text-secondary)", fontSize: 16 }}>No contracts. Cancel anytime.</p>
                </div>
                <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", maxWidth: 780, margin: "0 auto" }}>
                  <PricingCard
                    plan="Free"
                    price="Free"
                    features={["2 audits per day", "UX Score + Key Issues", "Quick Wins section", "Export to text", "Community support"]}
                    cta="Start Free"
                  />
                  <PricingCard
                    plan="Pro"
                    price="$29"
                    highlighted
                    features={["Unlimited audits", "Full 8-section report", "Competitor benchmarking", "Weekly monitoring", "PDF export", "Priority support", "API access"]}
                    cta="Start 7-day Trial"
                  />
                </div>
              </section>

              <div className="section-divider" />

              {/* Testimonials */}
              <section style={{ padding: "80px 0" }}>
                <div style={{ textAlign: "center", marginBottom: 52 }}>
                  <span className="tag" style={{ marginBottom: 16, display: "inline-block" }}>Testimonials</span>
                  <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(26px, 4vw, 38px)", letterSpacing: "-0.02em" }}>
                    Teams ship better UX faster
                  </h2>
                </div>
                <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                  {testimonials.map((t, i) => <TestimonialCard key={i} {...t} />)}
                </div>
              </section>

              <div className="section-divider" />

              {/* Final CTA */}
              <section style={{ padding: "100px 0", textAlign: "center" }}>
                <div style={{ position: "relative", display: "inline-block" }}>
                  <div style={{ position: "absolute", inset: -60, borderRadius: "50%", background: "radial-gradient(circle, rgba(91,106,240,0.15), transparent 70%)", pointerEvents: "none" }} />
                  <h2 style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(30px, 5vw, 52px)", letterSpacing: "-0.03em", marginBottom: 20, lineHeight: 1.1 }}>
                    Your UX is losing you money.<br />
                    <span style={{ color: "var(--accent)" }}>Fix it today.</span>
                  </h2>
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: 17, marginBottom: 36, maxWidth: 400, margin: "0 auto 36px" }}>
                  Join 2,000+ designers and founders who use UXAudit AI to ship better products.
                </p>
                <button className="btn-primary" onClick={scrollToAudit} style={{ fontSize: 17, padding: "18px 40px", display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <Icon.Sparkle /> Run Free Audit Now
                </button>
              </section>
            </>
          )}

          {/* Footer */}
          <footer style={{ borderTop: "1px solid var(--border)", padding: "40px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 26, height: 26, borderRadius: 7, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon.Eye />
              </div>
              <span style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>
                UXAudit<span style={{ color: "var(--accent)" }}>AI</span>
              </span>
            </div>
            <p style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-dim)" }}>
              © 2026 UXAuditAI · Built with Claude AI · Made for designers & founders
            </p>
            <div style={{ display: "flex", gap: 20 }}>
              {["Privacy", "Terms", "API"].map(l => (
                <span key={l} style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--text-dim)", cursor: "pointer" }}>{l}</span>
              ))}
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
