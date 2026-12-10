// A quiet moving drawing behind the home page, one per project, in that
// project's colour: a network for Offerloop, a signal for Kill Call, a price
// line for Edge Finder, and so on. Drawn on a 1600 × 900 board that covers the
// screen. Positions come from a fixed formula, so they are the same every time.
const W = 1600;
const H = 900;
const rnd = (i, k) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const list = (n, make) => Array.from({ length: n }, (_, i) => make(i));
const delay = (s) => ({ animationDelay: `${s}s` });

// ---- small cards that pop up at the edges of the page -------------------------
// Eight places around the front card: four down the left, four down the right.
const SLOTS = [[46, 164], [78, 340], [40, 520], [86, 700], [1290, 152], [1310, 330], [1286, 512], [1306, 694]];
const TILE_W = 220;

function Icon({ kind }) {
  if (kind === "face") return (
    <g>
      <circle cx="36" cy="34" r="17" className="m-chip" />
      <circle cx="36" cy="29" r="5.5" className="m-fill" />
      <path d="M26 44 a10 9 0 0 1 20 0" />
    </g>
  );
  return (
    <g>
      <rect x="20" y="18" width="32" height="32" rx="9" className="m-chip" />
      {kind === "photo" && <><circle cx="30" cy="29" r="3" className="m-fill" /><path d="M23 45 l9 -9 6 6 4 -4 7 7" /></>}
      {kind === "phone" && <path d="M29 26 q0 14 14 14 l3 -4 -5 -3 -2 2 q-4 -1 -5 -5 l2 -2 -3 -5 Z" className="m-fill" />}
      {kind === "doc" && <><line x1="28" y1="28" x2="44" y2="28" /><line x1="28" y1="34" x2="44" y2="34" /><line x1="28" y1="40" x2="38" y2="40" /></>}
      {kind === "mail" && <path d="M25 27 h22 v14 h-22 Z M25 27 l11 8 11 -8" />}
      {kind === "play" && <path d="M32 27 L43 34 L32 41 Z" className="m-fill" />}
      {kind === "chart" && <path d="M26 42 l6 -7 5 4 8 -11" />}
      {kind === "check" && <path d="M28 34 l6 6 10 -12" />}
    </g>
  );
}

/**
 * One card: a label, some lines of "text" (plain, or typed out as you watch),
 * and a pill that lands near the end. `swipe` sends the card off to the right.
 */
function Tile({ at, delay = 0, every = 13, label, icon, badge, bars = 1, typed = 0, pill, swipe }) {
  const [x, y] = SLOTS[at];
  const left = icon ? 64 : 18;
  const rows = bars + typed;
  const h = 44 + rows * 15 + (pill ? 32 : 4);
  const body = (
    <>
      <rect width={TILE_W} height={h} rx="16" className="m-card" />
      {icon && <Icon kind={icon} />}
      <text x={left} y="28" fontSize="13" className="m-text">{label}</text>
      {badge && <><rect x={TILE_W - 38} y="12" width="24" height="22" rx="6" className="m-fill" /><text x={TILE_W - 26} y="28" fontSize="12" textAnchor="middle" className="m-ink">{badge}</text></>}
      {list(rows, (i) => {
        const w = (TILE_W - left - 24) * (0.55 + rnd(at * 7 + i, 9) * 0.45);
        const isTyped = i >= bars;
        return <line key={i} x1={left} y1={44 + i * 15} x2={left + w} y2={44 + i * 15} pathLength="1" className={isTyped ? `m-line m-type t${Math.min(i - bars, 2)}` : "m-line dim"} />;
      })}
    </>
  );
  return (
    <g transform={`translate(${x} ${y})`} style={{ "--d": `${-delay}s`, "--t": `${every}s` }}>
      <g className="m-pop">
        {swipe ? <g className="m-swipe">{body}</g> : body}
        {pill && (
          <rect x="18" y={h - 34} width={22 + pill.length * 6.7} height="22" rx="11" strokeDasharray="3 5" opacity="0.45" />
        )}
        {pill && (
          <g className="m-late">
            <rect x="18" y={h - 34} width={22 + pill.length * 6.7} height="22" rx="11" className="m-fill" />
            <text x={29 + pill.length * 3.35} y={h - 18.5} fontSize="12" textAnchor="middle" className="m-ink">{pill}</text>
          </g>
        )}
      </g>
    </g>
  );
}

// Offerloop: people linked to each other, profiles turning up, an email being
// drafted, a contact swiped and saved.
const PEOPLE = list(22, (i) => [60 + rnd(i, 1) * (W - 120), 50 + rnd(i, 2) * (H - 100)]);
const LINKS = PEOPLE.flatMap((a, i) => PEOPLE.slice(i + 1).map((b, j) => [a, b, i, i + 1 + j]))
  .filter(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 300);
function Network() {
  return (
    <>
      <g opacity="0.6">
        {LINKS.map(([a, b, i, j]) => <line key={`${i}-${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} pathLength="1" className="m-draw" style={delay(-rnd(i + j, 3) * 9)} />)}
        {PEOPLE.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + rnd(i, 4) * 4} className="m-fill m-blink" style={delay(-rnd(i, 5) * 5)} />)}
      </g>
      <Tile at={0} delay={0} label="Alum at the firm" icon="face" badge="in" bars={2} />
      <Tile at={2} delay={3} label="Suggested contact" icon="face" bars={2} swipe pill="Saved" />
      <Tile at={6} delay={1.5} label="Draft email" icon="mail" bars={1} typed={3} pill="Saved to Gmail drafts" />
    </>
  );
}

// Kill Call: a call's signal spreading out, calls coming in, and flags on them.
function Signal() {
  return (
    <>
      {[[300, 700], [1480, 170]].map(([x, y], g) => list(4, (i) => <circle key={`${g}-${i}`} cx={x} cy={y} r="330" className="m-ring" style={delay(-i * 1.75 - g * 0.7)} />))}
      {list(100, (i) => <rect key={i} x={i * 16 + 4} y={H - 110} width="7" height="90" rx="3.5" className="m-fill m-bar" style={delay(-rnd(i, 1) * 2.4)} />)}
    </>
  );
}

// Crosspost: one photo in, a listing on marketplace after marketplace.
function Tiles() {
  return (
    <>
      <g opacity="0.45">
        {list(17 * 10, (i) => {
          const col = i % 17, row = Math.floor(i / 17);
          return <rect key={i} x={col * 96 + 4} y={row * 96 - 20} width="72" height="72" rx="16" className="m-tile" style={delay(-rnd(i, 1) * 8)} />;
        })}
      </g>
    </>
  );
}

// Mirror: AI answers as ranked lists, one business climbing them, a scan
// passing over, and the odd sparkle of an assistant thinking.
const ANSWERS = [[64, 150], [48, 420], [96, 660], [1300, 140], [1330, 410], [1288, 650], [470, 8], [930, 790]];
const sparkle = (x, y, r) => `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`;
function Reflection() {
  return (
    <>
      <g className="m-scan">
        <rect x="-140" y="0" width="140" height={H} className="m-fill" opacity="0.07" />
        <line x1="0" y1="0" x2="0" y2={H} />
      </g>
      {ANSWERS.map(([x, y], n) => (
        <g key={n} transform={`translate(${x} ${y})`}>
          <rect width="210" height="112" rx="16" />
          <g className="m-rank" style={delay(-n * 1.3)}>
            <rect x="8" y="10" width="194" height="20" rx="7" className="m-soft" />
            <line x1="36" y1="20" x2="150" y2="20" strokeWidth="4" />
          </g>
          {list(4, (i) => (
            <g key={i} opacity="0.55">
              <circle cx="22" cy={20 + i * 24} r="4" />
              <line x1="36" y1={20 + i * 24} x2={110 + rnd(n * 5 + i, 6) * 70} y2={20 + i * 24} opacity="0.5" />
            </g>
          ))}
        </g>
      ))}
      {list(16, (i) => <path key={i} d={sparkle(40 + rnd(i, 11) * (W - 80), 40 + rnd(i, 12) * (H - 80), 7 + rnd(i, 13) * 9)} className="m-fill m-blink" style={delay(-rnd(i, 14) * 4)} />)}
    </>
  );
}

// Edge Finder: prices moving, and the trades found in them.
const price = (k) => list(41, (i) => `${i ? "L" : "M"}${i * 40} ${620 - k * 150 - i * (5 + k * 2) + (rnd(i, k + 1) - 0.5) * 110}`).join(" ");
function Prices() {
  return (
    <>
      {list(7, (i) => <line key={i} x1="0" y1={120 + i * 110} x2={W} y2={120 + i * 110} strokeDasharray="2 12" opacity="0.5" />)}
      {list(3, (k) => <path key={k} d={price(k)} pathLength="1" className="m-draw long" style={delay(-k * 3)} />)}
      {list(40, (i) => <rect key={i} x={i * 40 + 12} y={H - 90} width="14" height="70" rx="3" className="m-fill m-bar" style={delay(-rnd(i, 7) * 3)} />)}
    </>
  );
}

// Launch CRM: leads moving along a pipeline, and the outreach that moves them.
function Pipeline() {
  return (
    <>
      {list(6, (i) => <line key={i} x1={i * 320} y1="0" x2={i * 320} y2={H} strokeDasharray="4 10" opacity="0.6" />)}
      <g opacity="0.55">
        {list(6, (i) => (
          <g key={i} className="m-step" style={delay(-rnd(i, 1) * 15)}>
            <rect x="40" y={70 + i * 140} width="240" height="60" rx="14" />
            <circle cx="70" cy={100 + i * 140} r="13" />
            <line x1="96" y1={93 + i * 140} x2={170 + rnd(i, 2) * 80} y2={93 + i * 140} />
            <line x1="96" y1={109 + i * 140} x2={140 + rnd(i, 3) * 60} y2={109 + i * 140} opacity="0.5" />
          </g>
        ))}
      </g>
    </>
  );
}

// AddStudio: film running past, a prompt going in, a video coming out.
function Film() {
  return (
    <>
      <g opacity="0.5">
        {[90, 400, 710].map((y, row) => (
          <g key={y} className={`m-film${row % 2 ? " back" : ""}`}>
            {list(12, (i) => (
              <g key={i} transform={`translate(${i * 240 - 240} ${y})`}>
                <rect x="10" y="0" width="220" height="130" rx="14" />
                {(i + row) % 3 === 0 && <path d="M105 42 L145 65 L105 88 Z" className="m-fill" />}
                {list(6, (h) => <rect key={h} x={22 + h * 36} y="-22" width="18" height="10" rx="3" className="m-fill" opacity="0.5" />)}
              </g>
            ))}
          </g>
        ))}
      </g>
    </>
  );
}

// Marketing Tracker: channels as columns, and a reading from each.
function Columns() {
  return (
    <>
      {list(6, (i) => <line key={i} x1="0" y1={H - 60 - i * 150} x2={W} y2={H - 60 - i * 150} strokeDasharray="2 12" opacity="0.5" />)}
      <g opacity="0.7">
        {list(28, (i) => <rect key={i} x={i * 58 + 10} y={H - 60 - (160 + rnd(i, 1) * 520)} width="34" height={160 + rnd(i, 1) * 520} rx="8" className="m-col" style={delay(-rnd(i, 2) * 6)} />)}
      </g>
    </>
  );
}

// Memory Vault: records circling the things they belong to, and getting linked.
const HUBS = [[260, 680, 150], [1330, 200, 190], [1420, 760, 120], [760, 110, 110]];
function Orbits() {
  return (
    <>
      <g opacity="0.6">
        {HUBS.map(([x, y, r], g) => (
          <g key={g}>
            <circle cx={x} cy={y} r="10" className="m-fill" />
            {list(3, (ring) => {
              const size = r * (0.45 + ring * 0.3);
              return (
                <g key={ring} className={`m-spin${ring % 2 ? " back" : ""}`} style={{ transformOrigin: `${x}px ${y}px`, animationDuration: `${18 + ring * 9 + g * 3}s` }}>
                  <circle cx={x} cy={y} r={size} strokeDasharray="2 10" />
                  {list(2 + ring, (d) => {
                    const a = (d / (2 + ring)) * Math.PI * 2 + g;
                    return <circle key={d} cx={x + Math.cos(a) * size} cy={y + Math.sin(a) * size} r="6" className="m-fill" />;
                  })}
                </g>
              );
            })}
          </g>
        ))}
      </g>
    </>
  );
}

// Support Agents: messages coming in, replies going out, tickets closing.
function Messages() {
  return (
    <>
      <g opacity="0.55">
        {list(10, (i) => {
          const mine = i % 2 === 1;
          const w = 150 + rnd(i, 1) * 130;
          const x = rnd(i, 2) * (W - 320) + (mine ? 320 - w : 0);
          return (
            <g key={i} className="m-rise" style={{ ...delay(-rnd(i, 3) * 22), animationDuration: `${18 + rnd(i, 4) * 10}s` }}>
              <rect x={x} y={H} width={w} height="62" rx="22" className={mine ? "m-soft" : undefined} />
              <line x1={x + 24} y1={H + 24} x2={x + w - 30} y2={H + 24} />
              <line x1={x + 24} y1={H + 40} x2={x + w * 0.55} y2={H + 40} opacity="0.5" />
            </g>
          );
        })}
      </g>
    </>
  );
}

// Chalkline: a football field from above, a formation set on it, routes being drawn.
const O_AT = [[760, 330], [760, 390], [760, 450], [760, 510], [760, 570], [760, 150], [735, 250], [735, 690], [760, 790], [640, 450], [640, 520]];
const X_AT = [[820, 360], [820, 430], [820, 500], [820, 570], [900, 300], [900, 450], [900, 620], [860, 150], [870, 790], [1080, 330], [1090, 600]];
const ROUTES = ["M760 150 H980 L1100 250", "M735 250 H900 L1010 120", "M735 690 H940 V560", "M760 790 H1040 L1180 700", "M640 520 Q700 640 860 700"];
const cross = (x, y, r) => `M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`;
function Field() {
  return (
    <>
      <g opacity="0.45">
        {list(11, (i) => <line key={i} x1={i * 160} y1="60" x2={i * 160} y2={H - 60} strokeWidth={i % 2 ? 1 : 2} />)}
        <line x1="0" y1="60" x2={W} y2="60" strokeWidth="3" />
        <line x1="0" y1={H - 60} x2={W} y2={H - 60} strokeWidth="3" />
        {[330, 570].map((y) => list(50, (i) => <line key={`${y}-${i}`} x1={i * 32} y1={y - 7} x2={i * 32} y2={y + 7} />))}
      </g>
      <line x1="790" y1="60" x2="790" y2={H - 60} strokeDasharray="10 12" opacity="0.8" />
      {ROUTES.map((d, k) => <path key={k} d={d} pathLength="1" className="m-draw long" style={delay(-k * 2.2)} />)}
      <g opacity="0.85">
        {O_AT.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="15" className="m-soft" />)}
        {X_AT.map(([x, y], i) => <path key={i} d={cross(x, y, 12)} strokeWidth="3" className="m-blink slow" style={delay(-rnd(i, 5) * 4)} />)}
      </g>
    </>
  );
}

const MOTIFS = {
  offerloop: Network,
  "kill-call": Signal,
  chalkline: Field,
  crosspost: Tiles,
  mirror: Reflection,
  "edge-finder": Prices,
  "launch-crm": Pipeline,
  addstudio: Film,
  "marketing-tracker": Columns,
  "memory-vault": Orbits,
  "support-agent": Messages,
};

/** The drawing for one project. Give it a `key` so each one fades in fresh. */
export default function Motif({ id, color }) {
  const Drawing = MOTIFS[id];
  if (!Drawing) return null;
  return (
    <svg className="motif" data-id={id} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" style={{ color }} aria-hidden="true">
      {Drawing()}
    </svg>
  );
}
