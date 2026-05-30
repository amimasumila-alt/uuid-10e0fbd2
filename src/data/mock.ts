export type Market = "forex" | "stocks" | "crypto" | "commodities";
export type Direction = "BUY" | "SELL";
export type SignalStatus = "Active" | "Hit TP1" | "Hit TP2" | "Hit TP3" | "Hit SL" | "Closed";

export interface Signal {
  id: string;
  market: Market;
  symbol: string;
  direction: Direction;
  entry: number;
  sl: number;
  tp1: number;
  tp2: number;
  tp3: number;
  status: SignalStatus;
  confidence: number;
  notes: string;
  createdAt: string;
  pnl?: number;
}

export interface TickerItem {
  symbol: string;
  price: number;
  change: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  persona: string;
  location: string;
}

export interface Plan {
  tier: "Observer" | "Strategist" | "Architect";
  name: string;
  price: number;
  currency: string;
  period: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: number;
  duration: string;
  isPremium: boolean;
  progress?: number;
}

export interface Analysis {
  id: string;
  title: string;
  excerpt: string;
  market: Market;
  readTime: string;
  date: string;
  author: string;
}

export const TICKER: TickerItem[] = [
  { symbol: "EUR/USD", price: 1.0842, change: 0.34 },
  { symbol: "GBP/USD", price: 1.2678, change: -0.18 },
  { symbol: "USD/JPY", price: 149.82, change: 0.52 },
  { symbol: "XAU/USD", price: 2043.5, change: 1.24 },
  { symbol: "BTC/USD", price: 67420, change: 2.81 },
  { symbol: "ETH/USD", price: 3521.4, change: 1.92 },
  { symbol: "SOL/USD", price: 148.2, change: -0.73 },
  { symbol: "AAPL", price: 189.42, change: 0.89 },
  { symbol: "NVDA", price: 822.79, change: 3.14 },
  { symbol: "TSLA", price: 204.61, change: -1.22 },
  { symbol: "S&P 500", price: 5021.84, change: 0.67 },
  { symbol: "NASDAQ", price: 15996.82, change: 1.04 },
  { symbol: "DOW", price: 38996.39, change: 0.32 },
  { symbol: "OIL/USD", price: 78.42, change: -0.48 },
  { symbol: "SILVER", price: 23.18, change: 0.91 },
];

export const SIGNALS: Signal[] = [
  {
    id: "s1",
    market: "forex",
    symbol: "EUR/USD",
    direction: "BUY",
    entry: 1.0825,
    sl: 1.0780,
    tp1: 1.0870,
    tp2: 1.0920,
    tp3: 1.0980,
    status: "Hit TP2",
    confidence: 87,
    notes: "Break of descending channel with DXY weakness. Confluence at 1.0820 demand zone.",
    createdAt: "2025-02-14T09:30:00Z",
    pnl: 2.14,
  },
  {
    id: "s2",
    market: "crypto",
    symbol: "BTC/USD",
    direction: "BUY",
    entry: 66200,
    sl: 64800,
    tp1: 68500,
    tp2: 71200,
    tp3: 74500,
    status: "Active",
    confidence: 92,
    notes: "ETF inflows accelerating. Institutional bid at 66k. Halving narrative re-pricing.",
    createdAt: "2025-02-15T14:15:00Z",
    pnl: 1.84,
  },
  {
    id: "s3",
    market: "stocks",
    symbol: "NVDA",
    direction: "BUY",
    entry: 798.5,
    sl: 775,
    tp1: 830,
    tp2: 860,
    tp3: 900,
    status: "Hit TP1",
    confidence: 89,
    notes: "AI capex cycle intact. Blackwell ramp guidance raised. Bull flag breakout.",
    createdAt: "2025-02-13T15:45:00Z",
    pnl: 3.94,
  },
  {
    id: "s4",
    market: "forex",
    symbol: "GBP/JPY",
    direction: "SELL",
    entry: 190.45,
    sl: 191.20,
    tp1: 189.60,
    tp2: 188.50,
    tp3: 187.20,
    status: "Hit SL",
    confidence: 74,
    notes: "Risk-off attempt failed on BoJ dovish hold. Review and re-enter on structure break.",
    createdAt: "2025-02-12T08:00:00Z",
    pnl: -0.39,
  },
  {
    id: "s5",
    market: "commodities",
    symbol: "XAU/USD",
    direction: "BUY",
    entry: 2028,
    sl: 2012,
    tp1: 2050,
    tp2: 2075,
    tp3: 2100,
    status: "Hit TP3",
    confidence: 94,
    notes: "Central bank accumulation + falling real yields. Multi-year breakout.",
    createdAt: "2025-02-10T10:30:00Z",
    pnl: 3.55,
  },
  {
    id: "s6",
    market: "crypto",
    symbol: "ETH/USD",
    direction: "BUY",
    entry: 3420,
    sl: 3320,
    tp1: 3580,
    tp2: 3720,
    tp3: 3900,
    status: "Active",
    confidence: 83,
    notes: "Dencun upgrade repricing L2 economics. ETF approval odds rising.",
    createdAt: "2025-02-15T11:00:00Z",
    pnl: 2.96,
  },
  {
    id: "s7",
    market: "stocks",
    symbol: "TSLA",
    direction: "SELL",
    entry: 208.40,
    sl: 215,
    tp1: 200,
    tp2: 192,
    tp3: 184,
    status: "Hit TP1",
    confidence: 78,
    notes: "Margin compression, China deliveries miss. Head-and-shoulders on daily.",
    createdAt: "2025-02-14T16:30:00Z",
    pnl: 4.03,
  },
  {
    id: "s8",
    market: "forex",
    symbol: "USD/CHF",
    direction: "SELL",
    entry: 0.8845,
    sl: 0.8890,
    tp1: 0.8795,
    tp2: 0.8740,
    tp3: 0.8680,
    status: "Active",
    confidence: 81,
    notes: "SNB intervention risk + USD softening into NFP.",
    createdAt: "2025-02-15T12:45:00Z",
    pnl: 0.28,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote: "SB TRADEX reframed how I think about risk. The signals are precise, but the architecture of thought is what changed my P&L permanently.",
    persona: "Trader",
    location: "Mumbai",
  },
  {
    id: "t2",
    quote: "I've paid six figures for mentorships. None came close to the clarity Ikbal delivers in a single briefing. This is institutional-grade work.",
    persona: "Investor",
    location: "Dubai",
  },
  {
    id: "t3",
    quote: "From discretionary losses to a disciplined system. My Sharpe ratio doubled in one quarter. The conviction here is contagious — in the right way.",
    persona: "Portfolio Manager",
    location: "Singapore",
  },
  {
    id: "t4",
    quote: "It doesn't feel like a course. It feels like a partnership with people who actually understand how capital moves at scale.",
    persona: "Private Client",
    location: "London",
  },
];

export const PLANS: Plan[] = [
  {
    tier: "Observer",
    name: "Observer",
    price: 0,
    currency: "USD",
    period: "/forever",
    features: [
      "Daily market pulse",
      "Public analyses & briefings",
      "Community read-access",
      "1 introductory module",
    ],
    cta: "Begin Observing",
  },
  {
    tier: "Strategist",
    name: "Strategist",
    price: 149,
    currency: "USD",
    period: "/month",
    features: [
      "Everything in Observer",
      "Live precision signals",
      "Full academy library",
      "Weekly live market room",
      "Portfolio framework",
      "Priority support",
    ],
    highlight: true,
    cta: "Become a Strategist",
  },
  {
    tier: "Architect",
    name: "Architect",
    price: 949,
    currency: "USD",
    period: "/month",
    features: [
      "Everything in Strategist",
      "1-on-1 capital architecture",
      "Private Ikbal briefings",
      "Institutional research",
      "Custom risk framework",
      "Direct signal desk access",
      "Concierge onboarding",
    ],
    cta: "Request Access",
  },
];

export const MODULES: Module[] = [
  {
    id: "m1",
    title: "The Conviction Framework",
    description: "How to build a trading thesis that survives volatility. Market structure, regime identification, and the art of being right at the right time.",
    lessons: 8,
    duration: "3h 20m",
    isPremium: false,
    progress: 100,
  },
  {
    id: "m2",
    title: "Precision Entry Architecture",
    description: "The exact playbook used to identify institutional entries. Liquidity concepts, order flow, and timing at the sub-session level.",
    lessons: 12,
    duration: "5h 45m",
    isPremium: true,
    progress: 62,
  },
  {
    id: "m3",
    title: "Risk as Religion",
    description: "Position sizing, correlation-aware exposure, and why most traders die from a thousand small cuts. Build a survivable edge.",
    lessons: 6,
    duration: "2h 15m",
    isPremium: true,
    progress: 0,
  },
  {
    id: "m4",
    title: "The Architect's Playbook",
    description: "Multi-asset allocation, macro regime shifts, and how to structure capital like a family office. Capstone module.",
    lessons: 10,
    duration: "6h 30m",
    isPremium: true,
    progress: 0,
  },
];

export const ANALYSES: Analysis[] = [
  {
    id: "a1",
    title: "The Dollar's Last Stand: Q1 Regime Shift",
    excerpt: "DXY at a critical inflection. Three macro catalysts converging this month that could redefine major pairs through mid-year.",
    market: "forex",
    readTime: "7 min read",
    date: "Feb 15, 2025",
    author: "Ikbal Malik",
  },
  {
    id: "a2",
    title: "Bitcoin: Halving, ETFs, and the New Base Case",
    excerpt: "Why the 2024 halving cycle looks structurally different — and what the $100k thesis actually requires to hold.",
    market: "crypto",
    readTime: "11 min read",
    date: "Feb 14, 2025",
    author: "Ikbal Malik",
  },
  {
    id: "a3",
    title: "NVIDIA and the AI Capex Supercycle",
    excerpt: "A forensic look at hyperscaler commitments, Blackwell margins, and where the real risk is hiding in plain sight.",
    market: "stocks",
    readTime: "9 min read",
    date: "Feb 13, 2025",
    author: "Research Desk",
  },
];

export const FAQ = [
  {
    id: "f1",
    question: "What is SB TRADEX?",
    answer: "SB TRADEX is an invite-style trading intelligence and wealth architecture platform by IKTAJ GROUP. We deliver precision signals, institutional-grade analysis, and a structured path from discretionary trader to disciplined capital allocator.",
  },
  {
    id: "f2",
    question: "Is this financial advice?",
    answer: "No. SB TRADEX is an education and research platform. All content is for informational purposes only. Markets involve risk, and past performance does not guarantee future results. Always consult a licensed advisor for personal decisions.",
  },
  {
    id: "f3",
    question: "How selective is the application process?",
    answer: "Applications are reviewed within 24 hours. SB TRADEX is selective by design — we curate for commitment and seriousness. Observer tier is open; Strategist and Architect tiers are reviewed.",
  },
  {
    id: "f4",
    question: "Which markets do you cover?",
    answer: "Forex, equities, crypto, and commodities — with a focus on liquid majors and institutional flow. Signals span swing (multi-day) and positional (multi-week) time horizons.",
  },
  {
    id: "f5",
    question: "Can I cancel anytime?",
    answer: "Yes. Strategist subscriptions are month-to-month and can be canceled from your settings. Architect engagements have a quarterly minimum.",
  },
];

export const INDICES = [
  { name: "S&P 500", value: 5021.84, change: 0.67 },
  { name: "NASDAQ", value: 15996.82, change: 1.04 },
  { name: "DOW", value: 38996.39, change: 0.32 },
  { name: "FTSE 100", value: 7693.45, change: -0.12 },
  { name: "DAX", value: 17123.78, change: 0.48 },
  { name: "Nikkei", value: 38487.9, change: 1.62 },
];

export const FOREX_GRID = [
  { pair: "EUR/USD", bid: 1.0840, ask: 1.0842, change: 0.34, spread: 0.2 },
  { pair: "GBP/USD", bid: 1.2676, ask: 1.2678, change: -0.18, spread: 0.2 },
  { pair: "USD/JPY", bid: 149.80, ask: 149.82, change: 0.52, spread: 0.2 },
  { pair: "USD/CHF", bid: 0.8843, ask: 0.8845, change: -0.21, spread: 0.2 },
  { pair: "AUD/USD", bid: 0.6512, ask: 0.6514, change: 0.41, spread: 0.2 },
  { pair: "USD/CAD", bid: 1.3548, ask: 1.3550, change: -0.09, spread: 0.2 },
  { pair: "NZD/USD", bid: 0.6108, ask: 0.6110, change: 0.28, spread: 0.2 },
  { pair: "EUR/GBP", bid: 0.8552, ask: 0.8554, change: 0.12, spread: 0.2 },
];

export const HEATMAP = [
  { sector: "Technology", change: 2.14 },
  { sector: "Financials", change: 0.82 },
  { sector: "Healthcare", change: -0.34 },
  { sector: "Energy", change: -1.22 },
  { sector: "Consumer", change: 0.51 },
  { sector: "Industrials", change: 1.08 },
  { sector: "Materials", change: 0.29 },
  { sector: "Utilities", change: -0.14 },
  { sector: "Real Estate", change: -0.68 },
  { sector: "Crypto", change: 3.41 },
  { sector: "Metals", change: 1.18 },
  { sector: "Forex", change: 0.11 },
];
