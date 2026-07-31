/* ============================================================
   Desiderata — router, stan aplikacji, Tweaks, montowanie
   ============================================================ */
const { useState: uSM, useEffect: uEM, useRef: uRM } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "editorial",
  "headingFont": "Newsreader",
  "density": "regular",
  "dark": false
}/*EDITMODE-END*/;

function persistGet(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function persistSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

function parseRoute() {
  let h = window.location.hash || "#/";
  if (!h.startsWith("#/")) h = "#/";
  return h;
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = uSM(parseRoute());
  const [theme, setThemeState] = uSM(() => persistGet("desiderata_theme", "light"));
  const [lang, setLang] = uSM(() => persistGet("desiderata_lang", "pl"));
  const [fontScale, setFontScaleState] = uSM(() => parseFloat(persistGet("desiderata_fs", "1")) || 1);
  const pendingScroll = uRM(null);

  // treść musi być przełączona przed renderem dzieci (czytają window.CONTENT)
  window.setContentLang(lang);

  // theme tweak mirrors header dark toggle; pierwszy render pomijamy,
  // by tweak-default (dark:false) nie nadpisywał motywu zapamiętanego w localStorage
  const tweakSyncReady = uRM(false);
  uEM(() => {
    if (!tweakSyncReady.current) { tweakSyncReady.current = true; return; }
    if (t.dark && theme !== "dark") setThemeState("dark");
    if (!t.dark && theme === "dark") setThemeState("light");
    /* eslint-disable-next-line */
  }, [t.dark]);

  const setTheme = (v) => { setThemeState(v); persistSet("desiderata_theme", v); if ((v === "dark") !== !!t.dark) setTweak("dark", v === "dark"); };
  const setFontScale = (v) => { setFontScaleState(v); persistSet("desiderata_fs", String(v)); };
  const setLangP = (v) => { setLang(v); persistSet("desiderata_lang", v); };

  // apply root attributes
  uEM(() => {
    const el = document.documentElement;
    el.setAttribute("data-theme", theme);
    el.setAttribute("lang", lang === "ua" ? "uk" : "pl");
    el.setAttribute("data-direction", t.direction);
    el.style.setProperty("--font-scale", String(fontScale));
    el.style.setProperty("--font-display", t.headingFont === "Spectral" ? "'Spectral', Georgia, serif" : "'Newsreader', Georgia, serif");
    const gap = t.density === "compact" ? 84 : t.density === "comfy" ? 144 : 120;
    // density only nudges; directions still override via their own rules where set
  }, [theme, lang, t.direction, t.headingFont, t.density, fontScale]);

  // density via class
  uEM(() => { document.documentElement.setAttribute("data-density", t.density); }, [t.density]);

  // routing
  uEM(() => {
    const onHash = () => {
      setRoute(parseRoute());
    };
    window.addEventListener("hashchange", onHash);
    window.navigate = (p) => { window.location.hash = p; };
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (p) => {
    if (p === "#/strefy") { pendingScroll.current = "strefy"; if (route === "#/") { scrollToId("strefy"); return; } window.location.hash = "#/"; return; }
    if (p === "#/o-nas-section") { pendingScroll.current = "o-nas"; if (route === "#/") { scrollToId("o-nas"); return; } window.location.hash = "#/"; return; }
    if (p === route) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    window.location.hash = p;
  };
  window.navigate = navigate;

  function scrollToId(id) {
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top: y, behavior: "smooth" }); }
    });
  }

  // on route change: scroll to top or pending anchor
  uEM(() => {
    if (pendingScroll.current) { scrollToId(pendingScroll.current); pendingScroll.current = null; }
    else { window.scrollTo({ top: 0, behavior: "auto" }); }
  }, [route]);

  // render page
  let page;
  if (route.startsWith("#/strefa/")) {
    const id = route.split("/")[2];
    page = <ZonePage zoneId={id} navigate={navigate} />;
  } else if (route === "#/o-nas") page = <AboutPage navigate={navigate} />;
  else if (route === "#/harmonogram") page = <SchedulePage navigate={navigate} />;
  else if (route === "#/biblioteczka") page = <LibraryPage navigate={navigate} />;
  else if (route === "#/aktualnosci") page = <NewsPage navigate={navigate} lang={lang} />;
  else if (route === "#/zapisy") page = <EventsPage navigate={navigate} />;
  else if (route.startsWith("#/wsparcie")) {
    const anchor = route.split("/")[2];
    page = <SupportPage navigate={navigate} anchor={anchor} />;
  }
  else if (route === "#/kontakt") page = <ContactPage navigate={navigate} />;
  else if (route === "#/prywatnosc") page = <PrivacyPage navigate={navigate} />;
  else if (route === "#/logowanie") page = <LoginPage navigate={navigate} />;
  else if (route === "#/rejestracja") page = <RegisterPage navigate={navigate} />;
  else if (route === "#/reset-hasla") page = <ResetPage navigate={navigate} />;
  else if (route === "#/konto") page = <AccountPage navigate={navigate} />;
  else if (route === "#/admin") page = <AdminPage navigate={navigate} />;
  else page = <HomePage navigate={navigate} lang={lang} />;

  return (
    <React.Fragment>
      <a href="#main" className="skip-link">{window.CONTENT.ui.nav.skip}</a>
      <Header route={route} navigate={navigate} lang={lang} setLang={setLangP}
        theme={theme} setTheme={setTheme} fontScale={fontScale} setFontScale={setFontScale} />
      {page}
      <Footer navigate={navigate} />
      <CookieBar />

      <TweaksPanel>
        <TweakSection label="Kierunek wizualny" />
        <TweakRadio label="Kierunek" value={t.direction}
          options={["editorial", "gallery", "warm"]}
          onChange={(v) => setTweak("direction", v)} />
        <p style={{ fontSize: 12, color: "var(--ink-3)", margin: "2px 2px 0", lineHeight: 1.5 }}>
          editorial — literacki, dużo powietrza · gallery — galeryjny, duże kadry · warm — bliski, miękkie rogi
        </p>
        <TweakSection label="Typografia" />
        <TweakRadio label="Krój nagłówka" value={t.headingFont}
          options={["Newsreader", "Spectral"]}
          onChange={(v) => setTweak("headingFont", v)} />
        <TweakRadio label="Gęstość" value={t.density}
          options={["compact", "regular", "comfy"]}
          onChange={(v) => setTweak("density", v)} />
        <TweakSection label="Motyw" />
        <TweakToggle label="Tryb ciemny" value={t.dark} onChange={(v) => setTweak("dark", v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<AuthProvider><App /></AuthProvider>);
