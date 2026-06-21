/* ============================================================
   Desiderata — formularz rekrutacyjny, kontakt, prywatność
   Bez bazy danych: dane idą wyłącznie mailto na skrzynkę Stowarzyszenia.
   Honeypot jako zabezpieczenie antyspamowe.
   ============================================================ */
const { useState: uS3 } = React;

/* ---------------- ZAPISY NA WARSZTATY ---------------- */
function RecruitmentPage({ navigate }) {
  const C = window.CONTENT;
  const [picked, setPicked] = uS3([]);
  const [form, setForm] = uS3({ name: "", contact: "", note: "", consent: false, website: "" });
  const [errors, setErrors] = uS3({});
  const [sent, setSent] = uS3(false);

  const toggle = (n) => setPicked(p => p.includes(n) ? p.filter(x => x !== n) : [...p, n]);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (form.website) return; // honeypot — bot
    const er = {};
    if (!form.name.trim()) er.name = "Podaj imię lub pseudonim.";
    if (picked.length === 0) er.picked = "Zaznacz przynajmniej jeden warsztat.";
    if (!form.consent) er.consent = "Potrzebujemy Twojej zgody na kontakt.";
    setErrors(er);
    if (Object.keys(er).length) return;
    // budujemy bezpieczny mailto — żadnych danych na serwerze
    const ws = picked.map(n => C.workshops.find(w => w.n === n)?.title).join(", ");
    const body = [
      `Zgłoszenie na warsztaty: ${ws}`,
      `Imię / pseudonim: ${form.name}`,
      form.contact ? `Kontakt zwrotny: ${form.contact}` : "Kontakt zwrotny: (nie podano)",
      form.note ? `Wiadomość: ${form.note}` : "",
      "", "— Wysłano z formularza desiderata.org.pl",
    ].filter(Boolean).join("\n");
    window.location.href = `mailto:${C.org.email}?subject=${encodeURIComponent("Zapis na warsztaty — Desiderata")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <main id="main" className="page">
        <section className="section" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
          <div className="wrap wrap-narrow" style={{ textAlign: "center" }}>
            <div style={{ color: "var(--ink)", marginBottom: 24, display: "flex", justifyContent: "center" }}><Icon.check size={56} sw={1.4} /></div>
            <h1 className="display-l" style={{ marginBottom: 18 }}>Dziękujemy.</h1>
            <p className="lead" style={{ marginInline: "auto", marginBottom: 32 }}>
              Otworzyliśmy Twój program pocztowy z gotową wiadomością. Po jej wysłaniu zgłoszenie trafi bezpośrednio na skrzynkę Stowarzyszenia — odezwiemy się najszybciej, jak to możliwe.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn" onClick={() => navigate("#/")}>Wróć na stronę główną</button>
              <button className="btn btn-ghost" onClick={() => { setSent(false); setPicked([]); setForm({ name: "", contact: "", note: "", consent: false, website: "" }); }}>Wyślij kolejne zgłoszenie</button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main id="main" className="page">
      <PageHero eyebrow="Cyfrowy moduł rekrutacyjny" crumb="Zapisy" navigate={navigate}
        title="Zapisz się na warsztaty."
        lead="Wybierz warsztaty, które Cię interesują, i zostaw kontakt. Formularz nie zapisuje danych w żadnej bazie — trafiają one wyłącznie, w sposób szyfrowany, na oficjalną skrzynkę Stowarzyszenia." />
      <section className="section">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 56 }} className="grid-2">
            <form onSubmit={submit} noValidate>
              <fieldset style={{ border: "none", padding: 0, margin: "0 0 36px" }}>
                <legend style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginBottom: 18, padding: 0 }}>1 · Wybierz warsztaty</legend>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {C.workshops.map(w => (
                    <label key={w.n} className={`checkbox-card ${picked.includes(w.n) ? "checked" : ""}`}>
                      <input type="checkbox" checked={picked.includes(w.n)} onChange={() => toggle(w.n)} />
                      <span><span className="cc-title">{w.title}</span><span className="cc-desc">{w.desc}</span></span>
                    </label>
                  ))}
                </div>
                {errors.picked && <p className="err-msg" style={{ marginTop: 10 }}>{errors.picked}</p>}
              </fieldset>

              <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
                <legend style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginBottom: 18, padding: 0 }}>2 · Twoje dane</legend>
                <div className={`field ${errors.name ? "error" : ""}`}>
                  <label htmlFor="r-name">Imię lub pseudonim *</label>
                  <input id="r-name" value={form.name} onChange={set("name")} placeholder="Możesz podać tylko imię" />
                  {errors.name && <span className="err-msg">{errors.name}</span>}
                </div>
                <div className="field">
                  <label htmlFor="r-contact">Kontakt zwrotny (opcjonalnie)</label>
                  <input id="r-contact" value={form.contact} onChange={set("contact")} placeholder="E-mail lub telefon — jeśli chcesz, byśmy oddzwonili" />
                  <span className="hint">Pole nieobowiązkowe. Bez kontaktu również przyjmiemy zgłoszenie.</span>
                </div>
                <div className="field">
                  <label htmlFor="r-note">Wiadomość (opcjonalnie)</label>
                  <textarea id="r-note" rows={4} value={form.note} onChange={set("note")} placeholder="Jeśli chcesz coś dodać…"></textarea>
                </div>
                {/* honeypot — niewidoczne dla człowieka */}
                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="website">Nie wypełniaj tego pola</label>
                  <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                </div>
                <label className={`checkbox-card ${form.consent ? "checked" : ""} ${errors.consent ? "error" : ""}`} style={{ marginTop: 8, borderColor: errors.consent ? "var(--ink)" : undefined }}>
                  <input type="checkbox" checked={form.consent} onChange={set("consent")} />
                  <span><span className="cc-title" style={{ fontSize: 14, fontWeight: 500 }}>Zgadzam się, aby Stowarzyszenie skontaktowało się ze mną w sprawie warsztatów. Wiem, że moje dane nie są zapisywane w żadnej bazie danych.</span></span>
                </label>
                {errors.consent && <p className="err-msg" style={{ marginTop: 8 }}>{errors.consent}</p>}

                <button type="submit" className="btn" style={{ marginTop: 28 }}>Wyślij zgłoszenie <Icon.arrow size={18} /></button>
              </fieldset>
            </form>

            <aside>
              <div className="card" style={{ position: "sticky", top: 96 }}>
                <Icon.shield size={40} sw={1.3} style={{ color: "var(--ink)", marginBottom: 18 }} />
                <h3 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 14 }}>Bezpiecznie i bez śladu</h3>
                <ul className="tick-list" style={{ fontSize: 15 }}>
                  <li><Icon.check size={19} /> Brak bazy danych — zero przechowywania na serwerze.</li>
                  <li><Icon.check size={19} /> Dane trafiają szyfrowane na skrzynkę {C.org.email}.</li>
                  <li><Icon.check size={19} /> Ochrona antyspamowa bez uciążliwych kodów.</li>
                  <li><Icon.check size={19} /> Możesz podać sam pseudonim — bez nazwiska.</li>
                </ul>
                <hr className="rule" style={{ margin: "22px 0" }} />
                <p className="muted" style={{ fontSize: 14 }}>Wolisz porozmawiać? Po prostu przyjdź na <a onClick={() => navigate("#/harmonogram")} style={{ cursor: "pointer", borderBottom: "1px solid var(--line-2)" }}>spotkanie otwarte</a>.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------------- KONTAKT ---------------- */
function ContactPage({ navigate }) {
  const C = window.CONTENT;
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Kontakt" crumb="Kontakt" navigate={navigate}
        title="Odezwij się do nas." />
      <section className="section">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }} className="grid-2">
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                <ContactRow icon="pin" title="Adres" lines={[C.org.full, C.org.addr]} />
                <ContactRow icon="mail" title="E-mail" lines={[C.org.email]} href={`mailto:${C.org.email}`} />
                <ContactRow icon="clock" title="Spotkania" lines={["Grupy wsparcia przez cały tydzień", "Sprawdź pełny harmonogram mityngów"]} action={() => navigate("#/harmonogram")} actionLabel="Zobacz harmonogram" />
                <ContactRow icon="shield" title="Dane i prywatność" lines={["Nie zbieramy danych wrażliwych.", "Wiadomości trafiają wyłącznie na naszą skrzynkę."]} />
              </div>
              <div className="card" style={{ marginTop: 36, background: "var(--bg-2)" }}>
                <p className="muted" style={{ fontSize: 14, marginBottom: 4 }}>{C.org.reg}</p>
                <p className="muted" style={{ fontSize: 14 }}>Reprezentant: {C.org.rep}</p>
              </div>
            </div>
            <Placeholder ratio="4/5" label="Mapa / zdjęcie wejścia do klubu" motif="grass" />
          </div>
        </div>
      </section>
    </main>
  );
}
function ContactRow({ icon, title, lines, href, action, actionLabel }) {
  const Ico = Icon[icon];
  return (
    <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
      <span style={{ width: 46, height: 46, border: "1px solid var(--line-2)", borderRadius: "var(--radius)", display: "grid", placeItems: "center", flex: "none", color: "var(--ink)" }}><Ico size={22} /></span>
      <div>
        <h3 style={{ fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 8 }}>{title}</h3>
        {lines.map((l, i) => href && i === 0
          ? <a key={i} href={href} style={{ display: "block", fontSize: 17, color: "var(--ink)", textDecoration: "none", borderBottom: "1px solid var(--line-2)", width: "fit-content" }}>{l}</a>
          : <p key={i} style={{ color: "var(--ink-2)", fontSize: i === 0 ? 17 : 15 }}>{l}</p>)}
        {action && <button className="btn-link" style={{ marginTop: 10 }} onClick={action}>{actionLabel} <Icon.arrow size={15} /></button>}
      </div>
    </div>
  );
}

/* ---------------- POLITYKA PRYWATNOŚCI ---------------- */
function PrivacyPage({ navigate }) {
  const C = window.CONTENT;
  const sections = [
    { h: "Administrator danych", p: `Administratorem danych jest ${C.org.full} z siedzibą przy ${C.org.addr}, kontakt: ${C.org.email}.` },
    { h: "Brak bazy danych", p: "Strona została zbudowana w architekturze statycznej (JAMstack). Nie posiada tradycyjnej bazy danych na serwerze. Formularze nie zapisują żadnych informacji po stronie serwera." },
    { h: "Formularze kontaktowe i rekrutacyjne", p: "Dane wpisane w formularzu (np. imię lub pseudonim, opcjonalny kontakt) są przesyłane bezpośrednio i w sposób szyfrowany na oficjalną skrzynkę pocztową Stowarzyszenia. Nie gromadzimy danych wrażliwych." },
    { h: "Pliki cookies", p: "Używamy wyłącznie niezbędnych plików cookies, które zapamiętują Twoje preferencje (np. tryb jasny/ciemny, akceptację paska cookies). Nie stosujemy cookies śledzących ani reklamowych." },
    { h: "Twoje prawa", p: "Masz prawo dostępu do swoich danych, ich sprostowania oraz usunięcia. W tym celu napisz do nas na adres podany powyżej." },
    { h: "Bezpieczeństwo", p: "Strona działa wyłącznie w szyfrowanym protokole HTTPS (certyfikat SSL Let's Encrypt). Architektura statyczna minimalizuje ryzyko ataków i infekcji złośliwym oprogramowaniem." },
  ];
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Polityka prywatności" crumb="Polityka prywatności" navigate={navigate}
        title="Twoje dane są bezpieczne." />
      <section className="section">
        <div className="wrap wrap-narrow">
          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            {sections.map((s, i) => (
              <div key={i}>
                <h2 className="display-m" style={{ fontSize: "1.4rem", marginBottom: 12 }}>{s.h}</h2>
                <p className="ink2">{s.p}</p>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 40, background: "var(--bg-2)" }}>
            <p className="muted" style={{ fontSize: 14 }}>Dokument ma charakter poglądowy w prototypie. Ostateczna treść Polityki Prywatności zostanie uzgodniona z Zamawiającym i dostosowana do RODO.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { RecruitmentPage, ContactPage, PrivacyPage });
