/* ============================================================
   Desiderata — komponenty współdzielone
   Header (nawigacja, PL/UA, tryb, skalowanie), Footer (pasek NOWEFIO),
   CookieBar, drobne elementy UI.
   ============================================================ */
const { useState, useEffect, useRef } = React;

/* ---- ujawnianie przy scrollu ---- */
function Reveal({ children, className = "", as: Tag = "div", style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={style}>{children}</Tag>;
}

/* ---- placeholder obrazu ---- */
function Placeholder({ ratio = "16/9", label = "Miejsce na zdjęcie", motif = "grass", style }) {
  return (
    <div className="ph" style={{ aspectRatio: ratio, ...style }}>
      {motif === "grass" && <Icon.sprout size={46} sw={1.2} />}
      {motif === "star" && <Icon.star size={46} sw={1.2} />}
      {motif === "person" && <Icon.person size={46} sw={1.2} />}
      {motif === "book" && <Icon.book size={46} sw={1.2} />}
      <span className="ph-label">{label}</span>
    </div>
  );
}

/* ---- logo stowarzyszenia ---- */
function BrandLogo() {
  return <img src={INK.logo} alt="Desiderata — centrum wsparcia" className="brand-logo-img" draggable="false" />;
}

const navItems = (C) => [
  { label: C.ui.nav.about, path: "#/o-nas" },
  { label: C.ui.nav.zones, dropdown: true },
  { label: C.ui.nav.schedule, path: "#/harmonogram" },
  { label: C.ui.nav.library, path: "#/biblioteczka" },
  { label: C.ui.nav.news, path: "#/aktualnosci" },
  { label: C.ui.nav.contact, path: "#/kontakt" },
];

/* ---- HEADER ---- */
function Header({ route, navigate, lang, setLang, theme, setTheme, fontScale, setFontScale }) {
  const C = window.CONTENT;
  const { user } = useAuth();
  const [dropOpen, setDropOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);
  useEffect(() => { setMobile(false); setDropOpen(false); }, [route]);

  const go = (p) => (e) => { e.preventDefault(); navigate(p); };
  const isActive = (p) => p && (route === p || (p !== "#/" && route.startsWith(p)));

  const FS_MIN = 0.85, FS_MAX = 1.3;
  const stepFont = (dir) => setFontScale(Math.min(FS_MAX, Math.max(FS_MIN, Math.round((fontScale + dir * 0.1) * 100) / 100)));

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" onClick={go("#/")} href="#/">
          <BrandLogo />
          <span className="brand-tag">Klub Abstynenta<br />Ozimek</span>
        </a>

        <nav className="nav" aria-label="Główna nawigacja">
          {navItems(C).map((item, i) => item.dropdown ? (
            <div key={i} ref={dropRef} style={{ position: "relative" }}>
              <a href="#/strefy" onClick={(e) => { e.preventDefault(); setDropOpen(o => !o); }}
                className={route.startsWith("#/strefa") ? "active" : ""}
                aria-expanded={dropOpen} aria-haspopup="true">
                {C.ui.nav.zones} <Icon.arrowDown size={15} sw={1.8} style={{ transform: dropOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
              </a>
              {dropOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", left: 0, minWidth: 300,
                  background: "var(--surface)", border: "1px solid var(--line-2)",
                  borderRadius: "var(--radius)", boxShadow: "var(--shadow)", padding: 8, zIndex: 60,
                }}>
                  {C.zones.map(z => {
                    const Ico = Icon[z.icon];
                    return (
                      <a key={z.id} href={`#/strefa/${z.id}`} onClick={go(`#/strefa/${z.id}`)}
                        style={{ display: "flex", gap: 13, padding: "12px 14px", borderRadius: "var(--radius)", textDecoration: "none", alignItems: "flex-start" }}
                        onMouseEnter={e => e.currentTarget.style.background = "var(--bg-2)"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <Ico size={22} style={{ marginTop: 2, flex: "none" }} />
                        <span>
                          <span style={{ display: "block", fontWeight: 600, color: "var(--ink)" }}>{z.name}</span>
                          <span style={{ display: "block", fontSize: 13, color: "var(--ink-3)" }}>{z.tag}</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <a key={i} href={item.path} onClick={go(item.path)} className={isActive(item.path) ? "active" : ""}>{item.label}</a>
          ))}
        </nav>

        <div className="header-tools">
          <div className="lang-toggle hide-sm" role="group" aria-label="Wybór języka">
            <button className={lang === "pl" ? "active" : ""} onClick={() => setLang("pl")} aria-pressed={lang === "pl"}>PL</button>
            <button className={lang === "ua" ? "active" : ""} onClick={() => setLang("ua")} aria-pressed={lang === "ua"}>UA</button>
          </div>
          <div className="font-scaler hide-sm" role="group" aria-label="Wielkość tekstu">
            <button onClick={() => stepFont(-1)} title="Zmniejsz tekst" aria-label="Zmniejsz tekst" style={{ fontSize: 12 }}>A−</button>
            <button className="fs-mid" onClick={() => setFontScale(1)} title="Przywróć 100%" aria-label="Przywróć domyślną wielkość">{Math.round(fontScale * 100)}%</button>
            <button onClick={() => stepFont(1)} title="Powiększ tekst" aria-label="Powiększ tekst" style={{ fontSize: 17 }}>A+</button>
          </div>
          <button className="tool-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title={theme === "dark" ? "Tryb jasny" : "Tryb ciemny"} aria-label="Przełącz tryb jasny/ciemny">
            {theme === "dark" ? <Icon.sun size={19} /> : <Icon.moon size={19} />}
          </button>
          {user ? (
            <>
              <a className="btn btn-ghost hide-sm" href="#/konto" onClick={go("#/konto")} style={{ marginLeft: 4 }}>{user.displayName || C.ui.nav.account}</a>
              {user.isAdmin && <a className="nav-admin btn-link hide-sm" href="#/admin" onClick={go("#/admin")}>{C.ui.nav.panel}</a>}
              <button className="tool-btn" title="Wyloguj" onClick={() => window.DAuth.logout()}><Icon.close size={18} /></button>
            </>
          ) : (
            <a className="btn hide-sm" href="#/logowanie" onClick={go("#/logowanie")} style={{ marginLeft: 4 }}>{C.ui.nav.login}</a>
          )}
          <button className="tool-btn menu-btn" onClick={() => setMobile(true)} aria-label="Otwórz menu">
            <Icon.menu size={20} />
          </button>
        </div>
      </div>

      {/* portal: backdrop-filter na headerze tworzy containing block,
          więc fixed menu musi żyć poza nim */}
      {mobile && ReactDOM.createPortal(
        <div className="mobile-menu">
          <div className="mm-top">
            <span className="brand-name">Desiderata</span>
            <button className="tool-btn" onClick={() => setMobile(false)} aria-label="Zamknij menu"><Icon.close size={20} /></button>
          </div>
          <a onClick={go("#/")}>{C.ui.nav.home}</a>
          <a onClick={go("#/o-nas")}>{C.ui.nav.about}</a>
          {C.zones.map(z => <a key={z.id} onClick={go(`#/strefa/${z.id}`)}>{z.name}</a>)}
          <a onClick={go("#/harmonogram")}>{C.ui.nav.schedule}</a>
          <a onClick={go("#/biblioteczka")}>{C.ui.nav.library}</a>
          <a onClick={go("#/aktualnosci")}>{C.ui.nav.news}</a>
          <a onClick={go("#/kontakt")}>{C.ui.nav.contact}</a>
          <a onClick={go("#/wsparcie")}>{C.ui.nav.support}</a>
          <a onClick={go(user ? "#/konto" : "#/logowanie")}>{user ? (user.displayName || C.ui.nav.account) : C.ui.nav.login}</a>
          {user && user.isAdmin && <a onClick={go("#/admin")}>{C.ui.nav.panel}</a>}
          <a onClick={go("#/zapisy")} style={{ color: "var(--ink)" }}>{C.ui.nav.signups} →</a>
          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            <div className="lang-toggle"><button className={lang === "pl" ? "active" : ""} onClick={() => setLang("pl")}>PL</button><button className={lang === "ua" ? "active" : ""} onClick={() => setLang("ua")}>UA</button></div>
            <button className="tool-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Icon.sun size={19} /> : <Icon.moon size={19} />}</button>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}

/* ---- belka logotypów NOWEFIO / NIW ---- */
function LogoBar() {
  const C = window.CONTENT;
  return (
    <div className="logos-bar">
      <div className="wrap">
        <p className="muted" style={{ fontSize: 13, marginBottom: 16, textAlign: "center" }}>
          {C.ui.footer.fundedBy(C.org.project, C.org.fund)}
        </p>
        <img src="img/belka-kolor.png" className="belka-img belka-jasna" draggable="false"
          alt="Logotypy: Komitet do spraw Pożytku Publicznego, Narodowy Instytut Wolności — Centrum Rozwoju Społeczeństwa Obywatelskiego, Rządowy Program NOWEFIO na lata 2021–2030, Kierunek NOWE FIO, OCWIP. Sfinansowano ze środków Narodowego Instytutu Wolności w ramach Rządowego Programu NOWEFIO na lata 2021–2030." />
        <img src="img/belka-biala.png" className="belka-img belka-ciemna" draggable="false" alt="" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ---- FOOTER ---- */
function Footer({ navigate }) {
  const C = window.CONTENT;
  const go = (p) => (e) => { e.preventDefault(); navigate(p); };
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="brand" style={{ marginBottom: 18 }}>
              <img src={INK.logo} alt="Desiderata — centrum wsparcia" className="footer-logo-img" draggable="false" />
            </div>
            <p className="muted" style={{ fontSize: 15, maxWidth: "34ch", lineHeight: 1.6 }}>
              {C.org.full}. {C.ui.footer.blurb}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 20, fontSize: 14, color: "var(--ink-2)" }}>
              <span style={{ display: "flex", gap: 9, alignItems: "center" }}><Icon.pin size={17} /> {C.org.addr}</span>
              <a href={`mailto:${C.org.email}`} style={{ display: "flex", gap: 9, alignItems: "center", textDecoration: "none" }}><Icon.mail size={17} /> {C.org.email}</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>{C.ui.footer.zonesTitle}</h4>
            <div className="footer-links">
              {C.zones.map(z => <a key={z.id} onClick={go(`#/strefa/${z.id}`)}>{z.name}</a>)}
              <a onClick={go("#/zapisy")}>{C.ui.footer.signups}</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>{C.ui.footer.clubTitle}</h4>
            <div className="footer-links">
              <a onClick={go("#/o-nas")}>{C.ui.nav.about}</a>
              <a onClick={go("#/harmonogram")}>{C.ui.nav.schedule}</a>
              <a onClick={go("#/biblioteczka")}>{C.ui.nav.library}</a>
              <a onClick={go("#/aktualnosci")}>{C.ui.nav.news}</a>
              <a onClick={go("#/kontakt")}>{C.ui.nav.contact}</a>
              <a onClick={go("#/wsparcie")}>{C.ui.nav.support}</a>
              <a onClick={go("#/prywatnosc")}>{C.ui.footer.privacy}</a>
            </div>
          </div>
        </div>
      </div>
      <LogoBar />
      <div className="wrap">
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} {C.org.full}</span>
          <span>{C.org.reg}</span>
        </div>
      </div>
    </footer>
  );
}

/* ---- pasek cookies ---- */
function CookieBar() {
  const C = window.CONTENT;
  const [show, setShow] = useState(() => {
    try { return localStorage.getItem("desiderata_cookies") !== "1"; } catch (e) { return true; }
  });
  if (!show) return null;
  const accept = () => { try { localStorage.setItem("desiderata_cookies", "1"); } catch (e) {} setShow(false); };
  return (
    <div className="cookie-bar" role="dialog" aria-label="Informacja o plikach cookies">
      <p>{C.ui.cookie.text} <a onClick={(e) => { e.preventDefault(); window.navigate && window.navigate("#/prywatnosc"); }} href="#/prywatnosc" style={{ borderBottom: "1px solid var(--line-2)", textDecoration: "none", cursor: "pointer" }}>{C.ui.cookie.privacy}</a></p>
      <div className="cb-actions">
        <button className="btn-ghost btn" onClick={accept} style={{ padding: "10px 16px" }}>{C.ui.cookie.onlyNecessary}</button>
        <button className="btn" onClick={accept} style={{ padding: "10px 16px" }}>{C.ui.cookie.ok}</button>
      </div>
    </div>
  );
}

Object.assign(window, { Reveal, Placeholder, BrandLogo, Header, Footer, LogoBar, CookieBar });
