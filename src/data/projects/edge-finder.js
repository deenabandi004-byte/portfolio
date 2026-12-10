import logo from "../../assets/projects/edge-finder/logo.png";
import dashboard from "../../assets/projects/edge-finder/dashboard.jpg";
import odds from "../../assets/projects/edge-finder/odds.jpg";

export default {
  id: "edge-finder",
  title: "Edge Finder",
  // The carousel: a short line under the name, and the colour its page opens on.
  line: "An agent that trades arbitrage and +EV on prediction markets",
  page: "#04140f",
  // Its page: the headline under the hero, and the handwritten note in it.
  headline: "Prices better than what the sharp sportsbooks say is fair.",
  aside: "runs around the clock",
  group: "products",
  color: "#10B981",
  logo,
  logoFit: "contain",
  logoBg: "#0B1220",
  award: "Agent-driven",
  oneLiner: "An agent-driven trading engine that runs around the clock, looking for arbitrage and positive-EV trades on Kalshi and Polymarket US: sports prices better than what the sharp sportsbooks say is fair.",
  status: "Live",
  started: "Dec 2025",
  platforms: ["api", "web"],
  role: "Builder",
  period: "Dec 2025 to Present",
  links: { live: "", repo: "https://github.com/nwittig42/edge-finder", appStore: "", chromeStore: "" },
  parts: [],
  outcomes: {
    metrics: [
      { label: "Average monthly return", value: "+8%", headline: true },
      { label: "Sharp books blended", value: "5" },
      { label: "Sports and leagues", value: "20" },
    ],
    summary: "Averaging a +8% return month over month, trading arbitrage and positive-EV prices across Kalshi and Polymarket US.",
  },
  details: {
    problem: "Kalshi and Polymarket US now list the same games as sportsbooks, but their prices are set by whoever shows up to trade. Sometimes a price sits a few points off what the sharpest books think is fair. Sometimes the two venues disagree with each other enough to lock in a profit on both sides. Finding those by hand means comparing dozens of lines across seven sites after fees, before the price moves.",
    how: "The engine pulls odds for Pinnacle, Betfair Exchange, BetOnline, Novig and ProphetX, strips each book's margin with the power method, and blends them into one fair probability, with Pinnacle weighted at half. Live Kalshi and Polymarket US prices stream in over WebSocket. When a price beats fair by 3% after the venue's fee (1.5% when three or more sharp books agree), it takes the trade, sized at quarter Kelly, capped at 2% of the bankroll and at the size actually for sale. It also flags arbitrage, where both sides of a game can be bought across venues for less than the guaranteed payout. It then tracks the closing line, grades the result, texts a 9am recap, and serves a read-only dashboard. An ESPN injury watcher triggers re-checks and holds bets while the sharp price is older than the news.",
    decisions: [
      "Judge the system on closing line value, not wins and losses",
      "Treat any edge above 15% as a bug: it is almost always stale data or a rules mismatch, so it is skipped and logged",
      "Cap every stake at the size actually on offer, so a trade never assumes liquidity that is not there",
      "Standard library only, including a hand-written WebSocket client and a Dixon-Coles soccer model, so it runs anywhere Python does",
    ],
    stack: ["Python (standard library only)", "WebSockets", "OpenSSL Ed25519 signing", "The Odds API", "Kalshi API", "Polymarket US API", "ESPN injury feeds", "macOS LaunchAgent", "iMessage / Telegram alerts"],
  },
  gallery: [
    { type: "image", src: dashboard, alt: "The Edge Finder dashboard", caption: "The +EV bets page: bankroll, closing line value, and the best prices right now", fit: "contain" },
    { type: "image", src: odds, alt: "The odds screen", caption: "The odds screen: fair price next to Kalshi, Polymarket US and each sharp book", fit: "contain" },
  ],
};
