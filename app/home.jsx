/* ============================================================
   Desiderata — Strona główna (one-page, główna oś informacyjna)
   ============================================================ */
function HomePage({ navigate }) {
  const C = window.CONTENT;
  const go = (p) => (e) => { e.preventDefault(); navigate(p); };
  const [homeNews, setHomeNews] = React.useState([]);
  const [homeBooks, setHomeBooks] = React.useState([]);
  React.useEffect(() => {
    window.DData.listNews().then((n) => setHomeNews(n.slice(0, 2))).catch(() => {});
    window.DData.listBooks().then((b) => setHomeBooks(b.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <main id="main" className="page">
      {/* ---------------- HERO ---------------- */}
      <section className="section" style={{ paddingBottom: "calc(var(--section-gap) * 0.7)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 24, right: 0, width: "40%", maxWidth: 460, color: "var(--ink)", opacity: 0.5 }} aria-hidden="true">
          <div style={{ position: "relative", aspectRatio: "1/1" }}><Starfield seed={7} /></div>
        </div>
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 28 }}>{C.org.club}</p>
          <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 56, alignItems: "end" }} className="hero-grid">
            <div>
              <h1 className="display-xl" style={{ marginBottom: 28 }}>
                Jest miejsce,<br /><span className="serif-italic">gdzie można</span> odetchnąć.
              </h1>
              <p className="lead" style={{ marginBottom: 36 }}>{C.hero.lead}</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <a className="btn" href="#/strefy" onClick={go("#/strefy")}>{C.hero.ctaPrimary} <Icon.arrow size={18} /></a>
                <a className="btn btn-ghost" href="#/harmonogram" onClick={go("#/harmonogram")}>{C.hero.ctaSecondary}</a>
              </div>
            </div>
            <blockquote style={{ borderLeft: "1px solid var(--line-2)", paddingLeft: 28, margin: 0 }}>
              <p className="poem">„{C.hero.poem}”</p>
              <footer className="poem-cite">{C.hero.poemCite}</footer>
            </blockquote>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: 64, position: "relative" }}>
          <Placeholder ratio="21/8" label="Zdjęcie wspólnoty / wnętrza klubu" motif="grass" />
          <Ink name="walkTogether" className="ink-auto" w={150}
            style={{ position: "absolute", right: "6%", bottom: -10, opacity: .92 }} />
        </div>
      </section>

      <div className="wrap"><hr className="rule" /></div>

      {/* ---------------- O NAS ---------------- */}
      <section className="section" id="o-nas">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="grid-2">
            <Reveal>
              <div className="ph" style={{ aspectRatio: "4/5", position: "relative" }}>
                <Ink name="figRun" className="ink-auto" w={130} style={{ opacity: .9 }} />
                <span className="ph-label">Spotkanie grupy wsparcia</span>
              </div>
            </Reveal>
            <Reveal>
              <p className="eyebrow" style={{ marginBottom: 22 }}>{C.intro.eyebrow}</p>
              <h2 className="display-l" style={{ marginBottom: 24 }}>{C.intro.title}</h2>
              <p className="lead" style={{ marginBottom: 20, fontSize: "1.12rem" }}>{C.intro.body}</p>
              <p className="ink2" style={{ marginBottom: 32 }}>{C.intro.appeal}</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
                <button className="btn" onClick={() => navigate("#/kontakt")}>Skontaktuj się z nami <Icon.arrow size={18} /></button>
                <button className="btn-link" onClick={() => navigate("#/o-nas")}>Poznaj naszą historię <Icon.arrow size={16} /></button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- STATY ---------------- */}
      <section className="section-sm">
        <div className="wrap">
          <div className="stats" style={{ justifyContent: "space-between", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "48px 0" }}>
            {C.stats.map((s, i) => (
              <div className="stat" key={i}>
                <div className="num">{s.num}</div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
          <p className="muted" style={{ textAlign: "center", marginTop: 20, fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "1.05rem" }}>{C.statsNote}</p>
        </div>
      </section>

      {/* ---------------- STREFY WSPARCIA ---------------- */}
      <section className="section" id="strefy">
        <div className="wrap">
          <div style={{ maxWidth: "52ch", marginBottom: 56 }}>
            <p className="eyebrow" style={{ marginBottom: 20 }}>Trzy strefy wsparcia</p>
            <h2 className="display-l" style={{ marginBottom: 18 }}>Każdy znajdzie tu swoje miejsce.</h2>
            <p className="lead">Niezależnie od tego, czy walczysz z własnym nałogiem, żyjesz obok osoby uzależnionej, czy nosisz w sobie doświadczenia z dzieciństwa — jest grupa, która Cię zrozumie.</p>
          </div>
          <div className="grid-3">
            {C.zones.map((z, i) => {
              return (
                <Reveal key={z.id} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <a className="card hoverable" href={`#/strefa/${z.id}`} onClick={go(`#/strefa/${z.id}`)}
                    style={{ textDecoration: "none", display: "flex", flexDirection: "column", height: "100%" }}>
                    <span className="zone-illu" style={{ aspectRatio: "3/2", marginBottom: 22 }}><Ink name={z.ink} alt="" /></span>
                    <span className="chip" style={{ marginBottom: 16, alignSelf: "flex-start" }}>{z.tag}</span>
                    <h3 className="display-m" style={{ marginBottom: 12 }}>{z.name}</h3>
                    <p className="ink2" style={{ marginBottom: 24, flex: 1 }}>{z.lead}</p>
                    <span className="btn-link" style={{ alignSelf: "flex-start" }}>Wejdź do strefy <Icon.arrow size={16} /></span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- HARMONOGRAM (zajawka) ---------------- */}
      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 40, flexWrap: "wrap" }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 18 }}>Spotkania</p>
              <h2 className="display-l">Najbliższe spotkanie.</h2>
            </div>
            <button className="btn btn-ghost" onClick={() => navigate("#/harmonogram")}>Szczegóły spotkań <Icon.calendar size={17} /></button>
          </div>
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            {C.schedule.slice(0, 4).map((s, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "140px 90px 1fr auto", gap: 20, alignItems: "center", padding: "20px 28px", borderBottom: i < 3 ? "1px solid var(--line)" : "none" }} className="sched-row">
                <span className="day" style={{ fontWeight: 600 }}>{s.day}</span>
                <span className="time" style={{ fontFamily: "var(--font-display)", fontSize: 19 }}>{s.time}</span>
                <span>{s.group}<span className="muted" style={{ display: "block", fontSize: 13 }}>{s.room}</span></span>
                <span className="chip">{s.zone}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BIBLIOTECZKA + AKTUALNOŚCI ---------------- */}
      <section className="section">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }} className="grid-2">
            <Reveal>
              <div style={{ color: "var(--ink)", marginBottom: 24 }}><Icon.book size={40} sw={1.2} /></div>
              <h2 className="display-m" style={{ marginBottom: 14 }}>Wirtualna biblioteczka</h2>
              <p className="ink2" style={{ marginBottom: 24 }}>Literatura psychologiczna i terapeutyczna zakupiona w ramach projektu. Sprawdź, co jest dostępne i zarezerwuj książkę na spotkaniu.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                {homeBooks.length === 0 && <p className="muted">Biblioteczka jest właśnie uzupełniana.</p>}
                {homeBooks.map((b) => (
                  <div key={b.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, paddingBottom: 12, borderBottom: "1px solid var(--line)" }}>
                    <span><span style={{ fontFamily: "var(--font-display)", fontSize: 18 }}>{b.title}</span><span className="muted" style={{ display: "block", fontSize: 13 }}>{b.author}</span></span>
                    <span className={`badge ${b.status}`}><span className="chip-dot"></span>{b.status === "available" ? "Dostępna" : "Wypożyczona"}</span>
                  </div>
                ))}
              </div>
              <button className="btn-link" onClick={() => navigate("#/biblioteczka")}>Przeglądaj biblioteczkę <Icon.arrow size={16} /></button>
            </Reveal>
            <Reveal>
              <Ink name="mouth" className="ink-auto" w={64} style={{ marginBottom: 20 }} aria-hidden="true" />
              <h2 className="display-m" style={{ marginBottom: 14 }}>Aktualności</h2>
              <p className="ink2" style={{ marginBottom: 24 }}>Relacje z warsztatów, wydarzenia i bieżące komunikaty zarządu.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {homeNews.length === 0 && <p className="muted">Wkrótce pojawią się pierwsze wpisy.</p>}
                {homeNews.map((n) => (
                  <a key={n.id} onClick={go("#/aktualnosci")} href="#/aktualnosci" style={{ textDecoration: "none", display: "block", paddingBottom: 18, borderBottom: "1px solid var(--line)" }}>
                    <span style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
                      <span className="chip" style={{ padding: "3px 10px", fontSize: 12 }}>{n.tag}</span>
                      <span className="muted" style={{ fontSize: 13 }}>{fmtNewsDate(n.date)}</span>
                    </span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 20, display: "block", color: "var(--ink)" }}>{n.title}</span>
                  </a>
                ))}
              </div>
              <button className="btn-link" style={{ marginTop: 24 }} onClick={() => navigate("#/aktualnosci")}>Wszystkie aktualności <Icon.arrow size={16} /></button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- POMOC ---------------- */}
      <HelpBand />

      {/* ---------------- CTA ---------------- */}
      <CtaBand navigate={navigate} />
    </main>
  );
}

/* wspólna sekcja telefonów pomocowych */
function HelpBand() {
  const C = window.CONTENT;
  return (
    <section className="section-sm" aria-label={C.help.title}>
      <div className="wrap">
        <div className="card" style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "38ch" }}>
            <h2 className="display-m" style={{ marginBottom: 8 }}>{C.help.title}</h2>
            <p className="ink2">{C.help.lead}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
            {C.help.phones.map((p) => (
              <a key={p.tel} href={`tel:+48${p.tel}`} className="card hoverable" style={{ textDecoration: "none", padding: "16px 22px", minWidth: 180 }}>
                <span style={{ display: "block", fontWeight: 600, color: "var(--ink)" }}>{p.name}{p.note ? <span className="muted" style={{ fontWeight: 400 }}> · {p.note}</span> : null}</span>
                <span style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, fontFamily: "var(--font-display)", fontSize: 20, color: "var(--ink)" }}><Icon.phone size={18} /> {p.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* wspólny pasek CTA */
function CtaBand({ navigate }) {
  const C = window.CONTENT;
  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="wrap">
        <div style={{ background: "var(--ink)", color: "var(--on-ink)", borderRadius: "var(--radius)", padding: "clamp(40px, 6vw, 80px)", position: "relative", overflow: "hidden", textAlign: "center" }}>
          <div style={{ position: "absolute", inset: 0, color: "var(--on-ink)", opacity: 0.18 }} aria-hidden="true"><Starfield seed={3} /></div>
          <Ink name="hands" invert w={120} aria-hidden="true"
            style={{ position: "absolute", left: "7%", bottom: "8%", opacity: .5 }} />
          <div style={{ position: "relative" }}>
            <p className="eyebrow no-rule" style={{ color: "var(--on-ink)", opacity: .7, marginBottom: 22, justifyContent: "center" }}>Zrób pierwszy krok</p>
            <h2 className="display-l" style={{ color: "var(--on-ink)", marginBottom: 20, maxWidth: "20ch", marginInline: "auto" }}>Nie musisz być gotowy. Musisz tylko przyjść.</h2>
            <p style={{ color: "var(--on-ink)", opacity: .82, maxWidth: "52ch", marginInline: "auto", marginBottom: 36 }}>
              Zapisz się na warsztaty albo po prostu przyjdź na najbliższe spotkanie otwarte. Twoje dane nie są nigdzie zapisywane — trafiają wyłącznie na skrzynkę Stowarzyszenia.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn" onClick={() => navigate("#/zapisy")} style={{ background: "var(--on-ink)", color: "var(--ink)", borderColor: "var(--on-ink)" }}>Zapisz się na warsztaty <Icon.arrow size={18} /></button>
              <button className="btn btn-ghost" onClick={() => navigate("#/kontakt")} style={{ color: "var(--on-ink)", borderColor: "color-mix(in srgb, var(--on-ink) 40%, transparent)" }}>Skontaktuj się z nami</button>
            </div>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 16 }}>
              <button className="btn btn-ghost" onClick={() => navigate("#/wsparcie/czlonkostwo")} style={{ color: "var(--on-ink)", borderColor: "color-mix(in srgb, var(--on-ink) 40%, transparent)" }}>Zostań członkiem stowarzyszenia</button>
              <button className="btn btn-ghost" onClick={() => navigate("#/wsparcie/skladka")} style={{ color: "var(--on-ink)", borderColor: "color-mix(in srgb, var(--on-ink) 40%, transparent)" }}>Zapłać składkę</button>
              <button className="btn btn-ghost" onClick={() => navigate("#/wsparcie/darowizna")} style={{ color: "var(--on-ink)", borderColor: "color-mix(in srgb, var(--on-ink) 40%, transparent)" }}>Przekaż darowiznę</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { HomePage, CtaBand, HelpBand });
