/* ============================================================
   Desiderata — podstrony
   ZonePage, About, Schedule, Library, News, Recruitment, Contact, Privacy
   ============================================================ */
/* nagłówek podstrony */
function PageHero({ eyebrow, title, lead, navigate, crumb }) {
  return (
    <section className="section-sm zone-hero" style={{ paddingTop: 56 }}>
      <div className="wrap">
        {crumb && (
          <nav className="breadcrumb" style={{ marginBottom: 28 }} aria-label="Ścieżka">
            <a onClick={() => navigate("#/")}>{window.CONTENT.ui.nav.start}</a><span>/</span><span>{crumb}</span>
          </nav>
        )}
        <p className="eyebrow" style={{ marginBottom: 22 }}>{eyebrow}</p>
        <h1 className="display-l" style={{ marginBottom: lead ? 20 : 0, maxWidth: "20ch" }}>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

/* ---------------- STREFA ---------------- */
function ZonePage({ zoneId, navigate }) {
  const C = window.CONTENT;
  const z = C.zones.find(x => x.id === zoneId) || C.zones[0];
  const meetings = C.schedule.filter(s =>
    (z.id === "nowicjusz" && s.group.includes("Nowicjusza")) ||
    (z.id === "al-anon" && s.group.includes("Al-Anon")) ||
    (z.id === "dda" && s.group.includes("DDA"))
  );
  return (
    <main id="main" className="page">
      <section className="section-sm zone-hero" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <nav className="breadcrumb" style={{ marginBottom: 28 }}>
            <a onClick={() => navigate("#/")}>{C.ui.nav.start}</a><span>/</span><a onClick={() => navigate("#/strefy")}>{C.ui.nav.zones}</a><span>/</span><span>{z.name}</span>
          </nav>
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 56, alignItems: "center" }} className="grid-2">
            <div>
              <Ink name={z.ink} className="ink-auto" w={72} style={{ marginBottom: 24 }} aria-hidden="true" />
              <span className="chip" style={{ marginBottom: 18 }}>{z.tag}</span>
              <h1 className="display-xl" style={{ marginBottom: 22 }}>{z.name}</h1>
              <p className="lead">{z.lead}</p>
            </div>
            <span className="zone-illu"><Ink name={z.ink} alt="" /></span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64 }} className="grid-2">
            <div>
              <h2 className="display-m" style={{ marginBottom: 24 }}>{C.ui.zone.expect}</h2>
              <p className="lead dropcap" style={{ marginBottom: 36, fontSize: "1.12rem" }}>{z.intro}</p>
              <ul className="tick-list">
                {z.offer.map((o, i) => <li key={i}><Icon.check size={20} /> {o}</li>)}
              </ul>
            </div>
            <aside>
              {z.photo && (
                <div className="ph" style={{ aspectRatio: "4/5", marginBottom: 24 }}>
                  <img className="ph-img" src={z.photo} alt={z.photoAlt || ""} loading="lazy" />
                </div>
              )}
              <div className="card" style={{ marginBottom: 24 }}>
                <h3 className="display-m" style={{ fontSize: "1.25rem", marginBottom: 18 }}>{C.ui.zone.meetings}</h3>
                {meetings.length ? meetings.map((m, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 0", borderBottom: i < meetings.length - 1 ? "1px solid var(--line)" : "none" }}>
                    <span><span style={{ fontWeight: 600, display: "block" }}>{m.day}</span><span className="muted" style={{ fontSize: 13 }}>{m.room}</span></span>
                    <span className="time">{m.time}</span>
                  </div>
                )) : <p className="muted">{C.ui.zone.checkSchedule}</p>}
                <button className="btn-link" style={{ marginTop: 18 }} onClick={() => navigate("#/harmonogram")}>{C.ui.zone.fullSchedule} <Icon.arrow size={16} /></button>
              </div>
              <blockquote style={{ borderLeft: "2px solid var(--ink)", paddingLeft: 24, margin: 0 }}>
                <p className="poem" style={{ fontSize: "1.4rem" }}>„{z.quote}”</p>
              </blockquote>
            </aside>
          </div>
        </div>
      </section>

      {/* nawigacja między strefami */}
      <section className="section-sm">
        <div className="wrap">
          <hr className="rule" style={{ marginBottom: 40 }} />
          <div className="grid-3">
            {C.zones.filter(o => o.id !== z.id).map(o => {
              return (
                <a key={o.id} className="card hoverable" onClick={() => navigate(`#/strefa/${o.id}`)} style={{ cursor: "pointer", textDecoration: "none" }}>
                  <Ink name={o.ink} className="ink-auto" w={52} style={{ marginBottom: 18 }} aria-hidden="true" />
                  <h3 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 8 }}>{o.name}</h3>
                  <p className="muted" style={{ fontSize: 14 }}>{o.tag}</p>
                </a>
              );
            })}
            <a className="card hoverable" onClick={() => navigate("#/zapisy")} style={{ cursor: "pointer", background: "var(--ink)", color: "var(--on-ink)" }}>
              <Icon.arrow className="card-icon" size={36} style={{ color: "var(--on-ink)" }} />
              <h3 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 8, color: "var(--on-ink)" }}>{C.ui.zone.signups}</h3>
              <p style={{ fontSize: 14, opacity: .8 }}>{C.ui.zone.signupsSub}</p>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------------- O NAS (rozbudowana) ---------------- */
function AboutPage({ navigate }) {
  const C = window.CONTENT;
  return (
    <main id="main" className="page">
      <PageHero eyebrow={C.ui.about.eyebrow} crumb={C.ui.about.crumb} navigate={navigate}
        title={C.intro.title}
        lead={C.intro.body} />
      <section className="section">
        <div className="wrap">
          {/* motyw: od chaosu do spokoju */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(16px,4vw,52px)", flexWrap: "wrap", padding: "12px 0 12px" }}>
            <figure style={{ margin: 0, textAlign: "center" }}>
              <Ink name="scribbleDense" className="ink-auto" w={120} aria-hidden="true" style={{ margin: "0 auto" }} />
              <figcaption className="muted" style={{ fontSize: 13, marginTop: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>{C.ui.about.chaos}</figcaption>
            </figure>
            <Icon.arrow size={28} className="muted" style={{ color: "var(--ink-3)" }} />
            <figure style={{ margin: 0, textAlign: "center" }}>
              <Ink name="scribbleSwirl" className="ink-auto" w={120} aria-hidden="true" style={{ margin: "0 auto" }} />
              <figcaption className="muted" style={{ fontSize: 13, marginTop: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>{C.ui.about.work}</figcaption>
            </figure>
            <Icon.arrow size={28} style={{ color: "var(--ink-3)" }} />
            <figure style={{ margin: 0, textAlign: "center" }}>
              <Ink name="circleClean" className="ink-auto" w={120} aria-hidden="true" style={{ margin: "0 auto" }} />
              <figcaption className="muted" style={{ fontSize: 13, marginTop: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>{C.ui.about.calm}</figcaption>
            </figure>
          </div>
          <p className="muted" style={{ textAlign: "center", maxWidth: "44ch", margin: "20px auto 64px", fontStyle: "italic", fontFamily: "var(--font-display)", fontSize: "1.15rem" }}>
            {C.ui.about.path}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, marginTop: 0 }} className="grid-2">
            <div>
              <h2 className="display-m" style={{ marginBottom: 20 }}>{C.ui.about.missionTitle}</h2>
              <p className="ink2 dropcap" style={{ marginBottom: 20 }}>{C.ui.about.mission1}</p>
              <p className="ink2">{C.ui.about.mission2}</p>
            </div>
            <div>
              <h2 className="display-m" style={{ marginBottom: 20 }}>{C.ui.about.projectTitle}</h2>
              <p className="ink2" style={{ marginBottom: 20 }}>{C.ui.about.project1(C.org.project)}</p>
              <p className="ink2" style={{ marginBottom: 24 }}>{C.ui.about.project2(C.org.fund)}</p>
              <div className="stats">
                {C.stats.map((s, i) => <div className="stat" key={i}><div className="num">{s.num}</div><div className="lbl">{s.lbl}</div></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand navigate={navigate} />
    </main>
  );
}

/* ---------------- HARMONOGRAM (spotkania piątkowe) ---------------- */
function SchedulePage({ navigate }) {
  const C = window.CONTENT;
  const M = C.meeting;
  return (
    <main id="main" className="page">
      <PageHero eyebrow={C.ui.schedulePage.eyebrow} crumb={C.ui.schedulePage.crumb} navigate={navigate}
        title={C.ui.schedulePage.title}
        lead={C.statsNote} />
      <section className="section">
        <div className="wrap wrap-narrow">
          <div className="card" style={{ textAlign: "center", padding: "clamp(36px,5vw,64px)" }}>
            <p className="eyebrow no-rule" style={{ justifyContent: "center", marginBottom: 18 }}>{M.day}</p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem,7vw,4.5rem)", lineHeight: 1 }}>{M.time}</p>
            <p className="lead" style={{ marginTop: 20 }}>{M.place}</p>
            <p className="ink2" style={{ marginTop: 6 }}>{M.addr}</p>
            <p className="muted" style={{ marginTop: 20, maxWidth: "48ch", marginInline: "auto" }}>{M.note}</p>
          </div>
          <div className="ph" style={{ aspectRatio: "16/9", marginTop: 28 }}>
            <img className="ph-img" src="img/photos/dlonie-niebo.webp" alt={C.ui.ph.meetingHands} loading="lazy" />
          </div>
          <div className="card" style={{ marginTop: 28, background: "var(--bg-2)" }}>
            <h2 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 10 }}>{C.intro.title}</h2>
            <p className="ink2" style={{ marginBottom: 10 }}>{C.intro.body}</p>
            <p className="ink2">{C.intro.appeal}</p>
            <button className="btn-link" style={{ marginTop: 14 }} onClick={() => navigate("#/kontakt")}>{C.ui.common.contactUs} <Icon.arrow size={15} /></button>
          </div>
        </div>
      </section>
      <CtaBand navigate={navigate} />
    </main>
  );
}

/* ---------------- BIBLIOTECZKA ---------------- */
function LibraryPage({ navigate }) {
  const C = window.CONTENT;
  const { user } = useAuth();
  const [books, setBooks] = React.useState([]); const [mine, setMine] = React.useState([]); const [msg, setMsg] = React.useState("");
  const [q, setQ] = React.useState("");
  React.useEffect(() => { window.DData.listBooks().then(setBooks); if (user) window.DData.myReservations().then(setMine); }, [user]);
  const reservedByMe = (id) => mine.some((r) => r.bookId === id && r.status !== "returned");
  const onReserve = async (id) => {
    if (!user) return navigate("#/logowanie");
    if (!user.emailVerified) return setMsg(C.ui.libraryPage.verifyFirst);
    await window.DData.reserveBook(id); window.DData.myReservations().then(setMine);
  };
  const shown = books.filter((b) => (b.title + b.author).toLowerCase().includes(q.toLowerCase()));
  return (
    <main id="main" className="page">
      <PageHero eyebrow={C.ui.libraryPage.eyebrow} crumb={C.ui.libraryPage.crumb} navigate={navigate} title={C.ui.libraryPage.title} lead={C.ui.libraryPage.lead} />
      <section className="section"><div className="wrap">
        {msg && <p className="err-msg" style={{ marginBottom: 16 }}>{msg}</p>}
        <div className="field" style={{ maxWidth: 360, marginBottom: 24 }}><input placeholder={C.ui.libraryPage.search} value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="grid-3">
          {shown.map((b) => (
            <article className="card" key={b.id} style={{ display: "flex", flexDirection: "column" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", marginBottom: 6 }}>{b.title}</h3>
              <p className="muted" style={{ marginBottom: 16, flex: 1 }}>{b.author}</p>
              {reservedByMe(b.id)
                ? <span className="badge available"><span className="chip-dot"></span>{C.ui.libraryPage.reservedByYou}</span>
                : b.status === "available"
                  ? <button className="btn" onClick={() => onReserve(b.id)}>{user ? C.ui.libraryPage.reserve : C.ui.libraryPage.loginToReserve}</button>
                  : <span className="badge borrowed"><span className="chip-dot"></span>{C.ui.libraryPage.unavailable}</span>}
            </article>
          ))}
        </div>
      </div></section>
    </main>
  );
}

/* ---------------- AKTUALNOŚCI ---------------- */
/* "2026-07-31" -> "31 lipca 2026" (uk-UA dla wersji ukraińskiej) */
function fmtNewsDate(iso, lang) {
  const d = new Date(`${iso}T12:00:00`);
  if (isNaN(d)) return iso || "";
  return d.toLocaleDateString(lang === "ua" ? "uk-UA" : "pl-PL", { day: "numeric", month: "long", year: "numeric" });
}

function NewsPage({ navigate, lang }) {
  const C = window.CONTENT;
  const [news, setNews] = React.useState(null);
  React.useEffect(() => { window.DData.listNews().then(setNews).catch(() => setNews([])); }, []);
  const tr = (n, field) => (lang === "ua" && n[`${field}Ua`]) || n[field];
  const first = news && news[0];
  return (
    <main id="main" className="page">
      <PageHero eyebrow={C.ui.newsPage.eyebrow} crumb={C.ui.newsPage.crumb} navigate={navigate}
        title={C.ui.newsPage.title}
        lead={C.ui.newsPage.lead} />
      <section className="section">
        <div className="wrap">
          {news === null && <p className="muted">{C.ui.common.loading}</p>}
          {news && news.length === 0 && <p className="muted">{C.ui.newsPage.empty}</p>}
          {first && (
            <Reveal>
              <article className="card grid-2" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 0, padding: 0, overflow: "hidden", marginBottom: 48 }}>
                <div className="ph" style={{ aspectRatio: "16/10", borderRadius: 0, border: "none" }}>
                  <img className="ph-img" src="img/photos/spacer.webp" alt={C.ui.ph.walk} loading="lazy" />
                </div>
                <div style={{ padding: "clamp(28px,4vw,48px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <span style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
                    <span className="chip" style={{ padding: "4px 11px", fontSize: 12 }}>{first.tag}</span>
                    <span className="muted" style={{ fontSize: 13 }}>{fmtNewsDate(first.date, lang)}</span>
                  </span>
                  <h2 className="display-m" style={{ marginBottom: 16 }}>{tr(first, "title")}</h2>
                  <p className="ink2">{tr(first, "excerpt")}</p>
                </div>
              </article>
            </Reveal>
          )}
          {news && news.length > 1 && (
            <div className="grid-news">
              {news.slice(1).map((n, i) => (
                <Reveal key={n.id} style={{ transitionDelay: `${i * 0.06}s` }}>
                  <article className="card" style={{ display: "flex", flexDirection: "column", height: "100%", padding: 0, overflow: "hidden" }}>
                    <Placeholder ratio="16/10" label={C.ui.ph.photo} motif={i % 2 ? "star" : "grass"} style={{ borderRadius: 0, border: "none", borderBottom: "1px solid var(--line)" }} />
                    <div style={{ padding: 28, display: "flex", flexDirection: "column", flex: 1 }}>
                      <span style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
                        <span className="chip" style={{ padding: "3px 10px", fontSize: 12 }}>{n.tag}</span>
                        <span className="muted" style={{ fontSize: 13 }}>{fmtNewsDate(n.date, lang)}</span>
                      </span>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", marginBottom: 12, lineHeight: 1.2 }}>{tr(n, "title")}</h3>
                      <p className="muted" style={{ fontSize: 14.5, flex: 1 }}>{tr(n, "excerpt")}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { PageHero, ZonePage, AboutPage, SchedulePage, LibraryPage, NewsPage, fmtNewsDate });
