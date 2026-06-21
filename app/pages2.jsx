/* ============================================================
   Desiderata — podstrony
   ZonePage, About, Schedule, Library, News, Recruitment, Contact, Privacy
   ============================================================ */
const { useState: uS, useMemo: uM } = React;

/* nagłówek podstrony */
function PageHero({ eyebrow, title, lead, navigate, crumb }) {
  return (
    <section className="section-sm zone-hero" style={{ paddingTop: 56 }}>
      <div className="wrap">
        {crumb && (
          <nav className="breadcrumb" style={{ marginBottom: 28 }} aria-label="Ścieżka">
            <a onClick={() => navigate("#/")}>Start</a><span>/</span><span>{crumb}</span>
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
            <a onClick={() => navigate("#/")}>Start</a><span>/</span><a onClick={() => navigate("#/strefy")}>Strefy wsparcia</a><span>/</span><span>{z.name}</span>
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
              <h2 className="display-m" style={{ marginBottom: 24 }}>Czego możesz się spodziewać</h2>
              <p className="lead dropcap" style={{ marginBottom: 36, fontSize: "1.12rem" }}>{z.intro}</p>
              <ul className="tick-list">
                {z.offer.map((o, i) => <li key={i}><Icon.check size={20} /> {o}</li>)}
              </ul>
            </div>
            <aside>
              <div className="card" style={{ marginBottom: 24 }}>
                <h3 className="display-m" style={{ fontSize: "1.25rem", marginBottom: 18 }}>Spotkania tej strefy</h3>
                {meetings.length ? meetings.map((m, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 0", borderBottom: i < meetings.length - 1 ? "1px solid var(--line)" : "none" }}>
                    <span><span style={{ fontWeight: 600, display: "block" }}>{m.day}</span><span className="muted" style={{ fontSize: 13 }}>{m.room}</span></span>
                    <span className="time">{m.time}</span>
                  </div>
                )) : <p className="muted">Sprawdź pełny harmonogram.</p>}
                <button className="btn-link" style={{ marginTop: 18 }} onClick={() => navigate("#/harmonogram")}>Pełny harmonogram <Icon.arrow size={16} /></button>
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
              <h3 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 8, color: "var(--on-ink)" }}>Zapisz się na warsztaty</h3>
              <p style={{ fontSize: 14, opacity: .8 }}>Bezpiecznie i bez zbędnych formalności.</p>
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
      <PageHero eyebrow="O nas" crumb="O nas" navigate={navigate}
        title="Trzeźwa wspólnota, która wyciąga rękę."
        lead={C.intro.body} />
      <section className="section">
        <div className="wrap">
          {/* motyw: od chaosu do spokoju */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(16px,4vw,52px)", flexWrap: "wrap", padding: "12px 0 12px" }}>
            <figure style={{ margin: 0, textAlign: "center" }}>
              <Ink name="scribbleDense" className="ink-auto" w={120} aria-hidden="true" style={{ margin: "0 auto" }} />
              <figcaption className="muted" style={{ fontSize: 13, marginTop: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>Chaos</figcaption>
            </figure>
            <Icon.arrow size={28} className="muted" style={{ color: "var(--ink-3)" }} />
            <figure style={{ margin: 0, textAlign: "center" }}>
              <Ink name="scribbleSwirl" className="ink-auto" w={120} aria-hidden="true" style={{ margin: "0 auto" }} />
              <figcaption className="muted" style={{ fontSize: 13, marginTop: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>Praca</figcaption>
            </figure>
            <Icon.arrow size={28} style={{ color: "var(--ink-3)" }} />
            <figure style={{ margin: 0, textAlign: "center" }}>
              <Ink name="circleClean" className="ink-auto" w={120} aria-hidden="true" style={{ margin: "0 auto" }} />
              <figcaption className="muted" style={{ fontSize: 13, marginTop: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>Spokój</figcaption>
            </figure>
          </div>
          <p className="muted" style={{ textAlign: "center", maxWidth: "44ch", margin: "20px auto 64px", fontStyle: "italic", fontFamily: "var(--font-display)", fontSize: "1.15rem" }}>
            Zdrowienie to droga od splątania do spokoju. Nie idziemy nią sami.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, marginTop: 0 }} className="grid-2">
            <div>
              <h2 className="display-m" style={{ marginBottom: 20 }}>Nasza misja</h2>
              <p className="ink2 dropcap" style={{ marginBottom: 20 }}>Stowarzyszenie Pomocy i Integracji Społecznej „Desiderata” prowadzi w Ozimku Klub Abstynenta — miejsce otwarte dla każdego, kto chce żyć w trzeźwości i wspierać w niej innych. Działamy lokalnie, blisko ludzi, bez wielkich słów.</p>
              <p className="ink2">Wierzymy, że zdrowienie dzieje się we wspólnocie. Dlatego tworzymy przestrzeń wolną od oceniania, w której doświadczenie jednej osoby staje się nadzieją dla drugiej.</p>
            </div>
            <div>
              <h2 className="display-m" style={{ marginBottom: 20 }}>Projekt Desiderata 2.0</h2>
              <p className="ink2" style={{ marginBottom: 20 }}>„{C.org.project}” to inicjatywa, dzięki której budujemy cyfrowe fundamenty naszej wspólnoty: nową stronę, biblioteczkę i narzędzia rekrutacji na warsztaty.</p>
              <p className="ink2" style={{ marginBottom: 24 }}>Projekt jest dofinansowany ze środków {C.org.fund}.</p>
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

/* ---------------- HARMONOGRAM (sortowalny) ---------------- */
function SchedulePage({ navigate }) {
  const C = window.CONTENT;
  const [sort, setSort] = uS({ key: "dayN", dir: 1 });
  const [filter, setFilter] = uS("Wszystkie");
  const types = ["Wszystkie", "Mityng otwarty", "Mityng zamknięty", "Grupa terapeutyczna", "Grupa rodzinna", "Spotkanie otwarte"];
  const rows = uM(() => {
    let r = [...C.schedule];
    if (filter !== "Wszystkie") r = r.filter(s => s.zone === filter);
    r.sort((a, b) => {
      let av = a[sort.key], bv = b[sort.key];
      if (typeof av === "string") return av.localeCompare(bv) * sort.dir;
      return (av - bv) * sort.dir;
    });
    return r;
  }, [sort, filter]);
  const th = (key, label) => (
    <th onClick={() => setSort(s => ({ key, dir: s.key === key ? -s.dir : 1 }))}>
      {label} {sort.key === key ? (sort.dir === 1 ? "↑" : "↓") : ""}
    </th>
  );
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Harmonogram mityngów" crumb="Harmonogram" navigate={navigate}
        title="Spotkania przez cały tydzień."
        lead="Tabela poniżej jest aktualizowana na bieżąco przez wolontariuszy. Kliknij nagłówek kolumny, by posortować, albo zawęź widok po typie spotkania." />
      <section className="section">
        <div className="wrap">
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
            {types.map(t => (
              <button key={t} className="chip" onClick={() => setFilter(t)}
                style={{ cursor: "pointer", background: filter === t ? "var(--ink)" : "transparent", color: filter === t ? "var(--on-ink)" : "var(--ink-2)", borderColor: filter === t ? "var(--ink)" : "var(--line-2)" }}>
                {t}
              </button>
            ))}
          </div>
          <div className="card" style={{ padding: 0, overflowX: "auto" }}>
            <table className="sched">
              <thead><tr>{th("dayN", "Dzień")}{th("time", "Godzina")}{th("group", "Grupa")}{th("zone", "Typ")}<th>Sala</th></tr></thead>
              <tbody>
                {rows.map((s, i) => (
                  <tr key={i}>
                    <td className="day">{s.day}</td>
                    <td className="time">{s.time}</td>
                    <td>{s.group}</td>
                    <td><span className="chip" style={{ padding: "4px 11px", fontSize: 12.5 }}>{s.zone}</span></td>
                    <td className="muted">{s.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 14, marginTop: 18, display: "flex", gap: 8, alignItems: "center" }}>
            <Icon.shield size={17} /> Mityngi otwarte są dostępne dla wszystkich. Mityngi zamknięte — dla osób z problemem alkoholowym.
          </p>
        </div>
      </section>
    </main>
  );
}

/* ---------------- BIBLIOTECZKA ---------------- */
function LibraryPage({ navigate }) {
  const C = window.CONTENT;
  const [q, setQ] = uS("");
  const [cat, setCat] = uS("Wszystkie");
  const [onlyAvail, setOnlyAvail] = uS(false);
  const cats = ["Wszystkie", ...Array.from(new Set(C.library.map(b => b.cat)))];
  const books = C.library.filter(b =>
    (cat === "Wszystkie" || b.cat === cat) &&
    (!onlyAvail || b.status === "available") &&
    (b.title.toLowerCase().includes(q.toLowerCase()) || b.author.toLowerCase().includes(q.toLowerCase()))
  );
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Wirtualna biblioteczka" crumb="Biblioteczka" navigate={navigate}
        title="Literatura, która pomaga zrozumieć."
        lead="Książki zakupione w ramach projektu Desiderata 2.0. Sprawdź status pozycji i zarezerwuj ją podczas najbliższego spotkania w klubie." />
      <section className="section">
        <div className="wrap">
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", marginBottom: 32 }}>
            <div className="field" style={{ margin: 0, flex: "1 1 260px" }}>
              <input placeholder="Szukaj tytułu lub autora…" value={q} onChange={e => setQ(e.target.value)} aria-label="Szukaj w biblioteczce" />
            </div>
            <select className="field" value={cat} onChange={e => setCat(e.target.value)} style={{ margin: 0, width: "auto", padding: "13px 15px", border: "1px solid var(--line-2)", borderRadius: "var(--radius)", background: "var(--surface)", color: "var(--ink)" }} aria-label="Kategoria">
              {cats.map(c => <option key={c}>{c}</option>)}
            </select>
            <label className="checkbox-card" style={{ padding: "11px 16px", margin: 0 }}>
              <input type="checkbox" checked={onlyAvail} onChange={e => setOnlyAvail(e.target.checked)} />
              <span className="cc-title" style={{ fontSize: 14 }}>Tylko dostępne</span>
            </label>
          </div>
          <div className="grid-3">
            {books.map((b, i) => (
              <Reveal key={i} style={{ transitionDelay: `${(i % 3) * 0.05}s` }}>
                <article className="card hoverable" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                  <div className="ph" style={{ aspectRatio: "3/4", marginBottom: 20, borderRadius: "var(--radius-img)" }}>
                    <Icon.book size={40} sw={1.2} />
                  </div>
                  <span className="chip" style={{ alignSelf: "flex-start", marginBottom: 12, padding: "3px 10px", fontSize: 12 }}>{b.cat}</span>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", marginBottom: 6, lineHeight: 1.2 }}>{b.title}</h3>
                  <p className="muted" style={{ fontSize: 14, marginBottom: 18, flex: 1 }}>{b.author}</p>
                  <span className={`badge ${b.status}`} style={{ alignSelf: "flex-start" }}><span className="chip-dot"></span>{b.status === "available" ? "Dostępna" : "Wypożyczona"}</span>
                </article>
              </Reveal>
            ))}
          </div>
          {books.length === 0 && <p className="muted" style={{ textAlign: "center", padding: 48 }}>Brak pozycji spełniających kryteria.</p>}
        </div>
      </section>
    </main>
  );
}

/* ---------------- AKTUALNOŚCI ---------------- */
function NewsPage({ navigate }) {
  const C = window.CONTENT;
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Aktualności" crumb="Aktualności" navigate={navigate}
        title="Co dzieje się w klubie."
        lead="Relacje z warsztatów, wydarzenia, komunikaty zarządu i zdjęcia z naszych spotkań." />
      <section className="section">
        <div className="wrap">
          {/* wyróżniony */}
          <Reveal>
            <a onClick={() => {}} className="card hoverable" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 0, padding: 0, overflow: "hidden", marginBottom: 48, cursor: "pointer" }}>
              <Placeholder ratio="16/10" label="Zdjęcie z warsztatu" motif="person" style={{ borderRadius: 0, border: "none" }} />
              <div style={{ padding: "clamp(28px,4vw,48px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
                  <span className="chip" style={{ padding: "4px 11px", fontSize: 12 }}>{C.news[0].tag}</span>
                  <span className="muted" style={{ fontSize: 13 }}>{C.news[0].date}</span>
                </span>
                <h2 className="display-m" style={{ marginBottom: 16 }}>{C.news[0].title}</h2>
                <p className="ink2" style={{ marginBottom: 24 }}>{C.news[0].excerpt}</p>
                <span className="btn-link" style={{ alignSelf: "flex-start" }}>Czytaj relację <Icon.arrow size={16} /></span>
              </div>
            </a>
          </Reveal>
          <div className="grid-news">
            {C.news.map((n, i) => (
              <Reveal key={i} style={{ transitionDelay: `${i * 0.06}s` }}>
                <article className="card hoverable" style={{ display: "flex", flexDirection: "column", height: "100%", padding: 0, overflow: "hidden", cursor: "pointer" }}>
                  <Placeholder ratio="16/10" label="Zdjęcie" motif={i % 2 ? "star" : "grass"} style={{ borderRadius: 0, border: "none", borderBottom: "1px solid var(--line)" }} />
                  <div style={{ padding: 28, display: "flex", flexDirection: "column", flex: 1 }}>
                    <span style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 14 }}>
                      <span className="chip" style={{ padding: "3px 10px", fontSize: 12 }}>{n.tag}</span>
                      <span className="muted" style={{ fontSize: 13 }}>{n.date}</span>
                    </span>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", marginBottom: 12, lineHeight: 1.2 }}>{n.title}</h3>
                    <p className="muted" style={{ fontSize: 14.5, flex: 1 }}>{n.excerpt}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { PageHero, ZonePage, AboutPage, SchedulePage, LibraryPage, NewsPage });
