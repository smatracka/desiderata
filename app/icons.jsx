/* ============================================================
   Desiderata — ikony i motywy (cienka kreska, monochrom)
   Motywy poematu: trawa, gwiazdy, wyprostowane sylwetki.
   ============================================================ */
const Svg = ({ children, size = 24, sw = 1.5, vb = 24, style, className }) => (
  <svg className={className} width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} fill="none"
    stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
    {children}
  </svg>
);

const Icon = {
  arrow: (p) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>,
  arrowDown: (p) => <Svg {...p}><path d="M12 5v14M6 13l6 6 6-6" /></Svg>,
  check: (p) => <Svg {...p}><path d="M4 12.5l5 5L20 6.5" /></Svg>,
  close: (p) => <Svg {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>,
  menu: (p) => <Svg {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>,
  sun: (p) => <Svg {...p}><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M19.4 4.6l-1.8 1.8M6.4 17.6l-1.8 1.8" /></Svg>,
  moon: (p) => <Svg {...p}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></Svg>,
  mail: (p) => <Svg {...p}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M4 7l8 6 8-6" /></Svg>,
  phone: (p) => <Svg {...p}><path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 1-2z" /></Svg>,
  pin: (p) => <Svg {...p}><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>,
  clock: (p) => <Svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></Svg>,
  book: (p) => <Svg {...p}><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5A1.5 1.5 0 0 1 20 20.5z" /></Svg>,
  calendar: (p) => <Svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="1.5" /><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" /></Svg>,
  shield: (p) => <Svg {...p}><path d="M12 3l7 2.5v5c0 5-3.2 8.3-7 10-3.8-1.7-7-5-7-10v-5z" /><path d="M9 12l2 2 4-4" /></Svg>,
  globe: (p) => <Svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.3 2.5 14.7 0 17M12 3.5c-2.5 2.3-2.5 14.7 0 17" /></Svg>,
  heart: (p) => <Svg {...p}><path d="M12 20s-7-4.5-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 3.5C19 15.5 12 20 12 20z" /></Svg>,
  chat: (p) => <Svg {...p}><path d="M4 5.5h16v10H9l-4 3.5v-3.5H4z" /></Svg>,

  /* --- motywy poematu --- */
  sprout: (p) => <Svg {...p}><path d="M12 21v-9" /><path d="M12 13C12 9 9 7.5 5 7.5c0 4 3 5.5 7 5.5z" /><path d="M12 11c0-3.2 2.6-4.5 6-4.5 0 3.2-2.6 4.5-6 4.5z" /></Svg>,
  hands: (p) => <Svg {...p}><path d="M3 13l4-4 3 3M21 13l-4-4-3 3" /><path d="M10 12l2-2 2 2" /><path d="M7 9V5M17 9V5M12 10V4" /></Svg>,
  person: (p) => <Svg {...p}><circle cx="12" cy="6" r="2.6" /><path d="M12 8.6V21M12 13l-4 3M12 13l4 3" /></Svg>,
  star: (p) => <Svg {...p}><path d="M12 4l1.9 4.4L18.5 9l-3.5 3 1 4.8L12 14.6 7.9 16.8l1-4.8L5.5 9l4.6-.6z" /></Svg>,
};

/* dekoracyjna kępka trawy (linie) */
const Grass = ({ width = 220, color }) => (
  <svg viewBox="0 0 220 60" width={width} height={width * 60 / 220} fill="none"
    stroke={color || "currentColor"} strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
    {[6, 22, 40, 58, 78, 98, 118, 138, 158, 178, 198, 214].map((x, i) => {
      const h = 30 + ((i * 37) % 26);
      const bend = (i % 2 ? 1 : -1) * (5 + (i % 4) * 2);
      return <path key={i} d={`M${x} 60 Q ${x + bend} ${60 - h * 0.5} ${x + bend * 1.6} ${60 - h}`} />;
    })}
  </svg>
);

/* pole gwiazd */
const Starfield = ({ seed = 1 }) => {
  const pts = [];
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 26; i++) pts.push({ x: rnd() * 100, y: rnd() * 100, r: 0.4 + rnd() * 1.1, o: 0.3 + rnd() * 0.6 });
  return (
    <svg className="starfield" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="currentColor" opacity={p.o} />)}
    </svg>
  );
};

/* rząd wyprostowanych sylwetek (wspólnota) */
const Figures = ({ width = 280, color }) => (
  <svg viewBox="0 0 280 90" width={width} height={width * 90 / 280} fill="none"
    stroke={color || "currentColor"} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {[24, 80, 140, 200, 256].map((x, i) => {
      const head = 18 + (i % 2) * 2;
      return (
        <g key={i}>
          <circle cx={x} cy={head} r="7" />
          <path d={`M${x} ${head + 7} V ${62} M${x} ${42} l-13 10 M${x} ${42} l13 10 M${x} ${62} l-9 22 M${x} ${62} l9 22`} />
        </g>
      );
    })}
  </svg>
);

/* ---- ilustracje odręczne (atrament) ---- */
const INK = {
  logo: "img/logo.svg",
  figArms: "img/3.svg",
  together: "img/4.svg",
  figWave: "img/7.svg",
  eye: "img/11.svg",
  figRun: "img/5.svg",
  mouth: "img/6.svg",
  figBurden: "img/7.svg",
  scribbleLoose: "img/8.svg",
  circleSoft: "img/9.svg",
  scribbleSwirl: "img/10.svg",
  eye: "img/11.svg",
  circleClean: "img/12.svg",
  scribbleDense: "img/13.svg",
  walkTogether: "img/14.svg",
  hands: "img/15.svg",
};
/* Ink: <img> z odręczną ilustracją. invert => biała na ciemnym tle. */
const Ink = ({ name, size, w, h, invert = false, style, alt = "", className = "" }) => (
  <img src={INK[name]} alt={alt} aria-hidden={alt ? undefined : true} className={`ink ${invert ? "ink-invert" : ""} ${className}`}
    style={{ width: w || size, height: h || (size ? "auto" : undefined), display: "block", ...style }} draggable="false" />
);

Object.assign(window, { Svg, Icon, Grass, Starfield, Figures, Ink, INK });
