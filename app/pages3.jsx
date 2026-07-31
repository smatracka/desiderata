/* ============================================================
   Desiderata — zapisy na wydarzenia (Firestore), kontakt, prywatność
   ============================================================ */
const { useState: uS3 } = React;

/* ---------------- ZAPISY NA WYDARZENIA ---------------- */
function EventsPage({ navigate }) {
  const { user } = useAuth();
  const [events, setEvents] = React.useState([]); const [mine, setMine] = React.useState([]); const [msg, setMsg] = React.useState("");
  const load = () => { window.DData.listEvents().then(setEvents); if (user) window.DData.mySignups().then(setMine); };
  React.useEffect(load, [user]);
  const signedUp = (id) => mine.some((s) => s.eventId === id);
  const onSign = async (id) => {
    if (!user) return navigate("#/logowanie");
    if (!user.emailVerified) return setMsg("Najpierw zweryfikuj e-mail (link wysłaliśmy przy rejestracji).");
    await window.DData.signUp(id); window.DData.mySignups().then(setMine);
  };
  return (
    <main id="main" className="page">
      <PageHero eyebrow="Wydarzenia i warsztaty" crumb="Zapisy" navigate={navigate} title="Zapisz się na warsztaty." lead="Wybierz wydarzenie i zapisz się jednym kliknięciem. Zapis trafia bezpiecznie do systemu klubu." />
      <section className="section"><div className="wrap">
        {msg && <p className="err-msg" style={{ marginBottom: 16 }}>{msg}</p>}
        <div className="grid-2">
          {events.map((e) => (
            <div className="card" key={e.id}>
              <h3 className="display-m" style={{ fontSize: "1.3rem", marginBottom: 8 }}>{e.title}</h3>
              <p className="ink2" style={{ marginBottom: 16 }}>{e.description}</p>
              {signedUp(e.id)
                ? <span className="badge available"><span className="chip-dot"></span>Jesteś zapisany</span>
                : <button className="btn" onClick={() => onSign(e.id)}>{user ? "Zapisz się" : "Zaloguj się, by się zapisać"}</button>}
            </div>
          ))}
        </div>
      </div></section>
    </main>
  );
}
Object.assign(window, { EventsPage });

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
                <ContactRow icon="phone" title="Telefony wsparcia" lines={C.help.phones.map((p) => `${p.name}${p.note ? ` (${p.note})` : ""}: ${p.label}`)} />
                <ContactRow icon="clock" title="Spotkania" lines={["Piątki o 17:00 — wstęp wolny", "Klub Zdrowia w Ozimku, ul. Wyzwolenia 41"]} action={() => navigate("#/harmonogram")} actionLabel="Szczegóły spotkań" />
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
    { h: "Administrator danych", p: `Administratorem jest ${C.org.full}, ${C.org.addr}, kontakt: ${C.org.email}.` },
    { h: "Jakie dane przetwarzamy", p: "Przy zakładaniu konta przetwarzamy imię/pseudonim oraz adres e-mail. Zapisy na wydarzenia i rezerwacje książek są powiązane z Twoim kontem." },
    { h: "Podstawa prawna i cel", p: "Dane przetwarzamy na podstawie Twojej zgody (art. 6 ust. 1 lit. a RODO) w celu obsługi konta, zapisów na wydarzenia i rezerwacji biblioteki." },
    { h: "Podmiot przetwarzający", p: "Dane przechowujemy w usłudze Google Firebase (Google Cloud) jako podmiocie przetwarzającym, w infrastrukturze UE." },
    { h: "Twoje prawa", p: 'Masz prawo dostępu, sprostowania i usunięcia danych. Konto możesz usunąć samodzielnie w zakładce „Konto” lub pisząc do nas.' },
    { h: "Okres przechowywania", p: "Dane przechowujemy do czasu usunięcia konta lub cofnięcia zgody." },
    { h: "Bezpieczeństwo", p: "Połączenie szyfrowane (HTTPS). Dostęp do danych chronią reguły bezpieczeństwa; dane widzi tylko ich właściciel oraz upoważniony zarząd klubu." },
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
            <p className="muted" style={{ fontSize: 14 }}>Niniejsza Polityka Prywatności dotyczy działającego serwisu z kontami użytkowników. Obowiązuje od momentu uruchomienia systemu rejestracji i logowania.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------------- WSPARCIE (członkostwo, składka, darowizna) ---------------- */
function SupportPage({ navigate, anchor }) {
  const C = window.CONTENT;
  const S = C.support;
  React.useEffect(() => {
    if (!anchor) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(`wsparcie-${anchor}`);
      if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: y, behavior: "smooth" }); }
    });
  }, [anchor]);
  const Account = () => (
    <div className="card" style={{ background: "var(--bg-2)", marginTop: 18 }}>
      <p className="muted" style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>Konto do wpłat</p>
      <p style={{ fontFamily: "var(--font-display)", fontSize: 19 }}>{S.account}</p>
      <p className="muted" style={{ fontSize: 14, marginTop: 8 }}>{C.org.full}, {C.org.addr}</p>
      <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>{S.accountNote}</p>
    </div>
  );
  return (
    <main id="main" className="page">
      <PageHero eyebrow={S.eyebrow} crumb="Wsparcie" navigate={navigate} title={S.title} lead={S.lead} />
      <section className="section">
        <div className="wrap wrap-narrow" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div className="card" id="wsparcie-czlonkostwo">
            <h2 className="display-m" style={{ marginBottom: 12 }}>{S.member.title}</h2>
            <p className="ink2" style={{ marginBottom: 18 }}>{S.member.body}</p>
            <a className="btn" href={`mailto:${C.org.email}?subject=${encodeURIComponent("Członkostwo w Stowarzyszeniu Desiderata")}`}>{S.member.cta} <Icon.arrow size={17} /></a>
          </div>
          <div className="card" id="wsparcie-skladka">
            <h2 className="display-m" style={{ marginBottom: 12 }}>{S.fee.title}</h2>
            <p className="ink2">{S.fee.body}</p>
            <Account />
          </div>
          <div className="card" id="wsparcie-darowizna">
            <h2 className="display-m" style={{ marginBottom: 12 }}>{S.donation.title}</h2>
            <p className="ink2">{S.donation.body}</p>
            <Account />
          </div>
        </div>
      </section>
      <HelpBand />
    </main>
  );
}

Object.assign(window, { ContactPage, PrivacyPage, SupportPage });
