/* ============================================================
   Desiderata — kontekst autoryzacji (AuthProvider + useAuth)
   ============================================================ */
const AuthCtx = React.createContext({ user: null, loading: true });
function AuthProvider({ children }) {
  const [state, setState] = React.useState({ user: null, loading: true });
  React.useEffect(() => {
    let unsub = () => {};
    const start = () => { unsub = window.DAuth.onAuthChange((user) => setState({ user, loading: false })); };
    if (window.DAuth) start();
    else window.addEventListener("firebase-ready", start, { once: true });
    return () => unsub();
  }, []);
  return <AuthCtx.Provider value={state}>{children}</AuthCtx.Provider>;
}
function useAuth() { return React.useContext(AuthCtx); }
Object.assign(window, { AuthProvider, useAuth });

/* ============================================================
   Desiderata — strony auth: RegisterPage, LoginPage, ResetPage
   ============================================================ */
function mapAuthErr(e) {
  const c = e?.code || "";
  if (c.includes("invalid-credential") || c.includes("wrong-password")) return "Błędny e-mail lub hasło.";
  if (c.includes("email-already-in-use")) return "Konto z tym e-mailem już istnieje.";
  if (c.includes("weak-password")) return "Hasło zbyt słabe (min. 6 znaków).";
  if (c.includes("popup-closed")) return "Logowanie Google przerwane.";
  return "Coś poszło nie tak. Spróbuj ponownie.";
}

function RegisterPage({ navigate }) {
  const [f, setF] = React.useState({ displayName: "", email: "", password: "", consent: false });
  const [err, setErr] = React.useState(""); const [done, setDone] = React.useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const submit = async (e) => {
    e.preventDefault(); setErr("");
    if (!f.displayName.trim()) return setErr("Podaj imię lub pseudonim.");
    if (!f.consent) return setErr("Wymagana zgoda na przetwarzanie danych.");
    try { await window.DAuth.register(f); setDone(true); }
    catch (e) { setErr(mapAuthErr(e)); }
  };
  if (done) return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l">Sprawdź skrzynkę</h1>
      <p className="lead">Wysłaliśmy link weryfikacyjny na {f.email}. Kliknij go, zanim zapiszesz się na wydarzenie lub zarezerwujesz książkę.</p>
      <button className="btn" onClick={() => navigate("#/logowanie")}>Przejdź do logowania</button>
    </div></section></main>
  );
  return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Załóż konto</h1>
      <form onSubmit={submit} noValidate>
        <div className="field"><label>Imię lub pseudonim</label><input value={f.displayName} onChange={set("displayName")} /></div>
        <div className="field"><label>E-mail</label><input type="email" value={f.email} onChange={set("email")} /></div>
        <div className="field"><label>Hasło</label><input type="password" value={f.password} onChange={set("password")} /></div>
        <label className={`checkbox-card ${f.consent ? "checked" : ""}`}><input type="checkbox" checked={f.consent} onChange={set("consent")} /><span className="cc-title" style={{ fontSize: 14 }}>Zgadzam się na przetwarzanie moich danych (imię, e-mail) w celu obsługi konta. Zob. Polityka Prywatności.</span></label>
        {err && <p className="err-msg" style={{ marginTop: 10 }}>{err}</p>}
        <button className="btn" style={{ marginTop: 20 }}>Załóż konto</button>
      </form>
      <hr className="rule" style={{ margin: "24px 0" }} />
      <button className="btn btn-ghost" onClick={() => window.DAuth.loginWithGoogle().then(() => navigate("#/konto")).catch((e)=>setErr(mapAuthErr(e)))}>Kontynuuj z Google</button>
    </div></section></main>
  );
}

function LoginPage({ navigate }) {
  const [f, setF] = React.useState({ email: "", password: "" });
  const [err, setErr] = React.useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = async (e) => { e.preventDefault(); setErr(""); try { await window.DAuth.login(f); navigate("#/konto"); } catch (e) { setErr(mapAuthErr(e)); } };
  return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Zaloguj się</h1>
      <form onSubmit={submit} noValidate>
        <div className="field"><label>E-mail</label><input type="email" value={f.email} onChange={set("email")} /></div>
        <div className="field"><label>Hasło</label><input type="password" value={f.password} onChange={set("password")} /></div>
        {err && <p className="err-msg">{err}</p>}
        <button className="btn" style={{ marginTop: 16 }}>Zaloguj</button>
      </form>
      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        <button className="btn-link" onClick={() => navigate("#/rejestracja")}>Załóż konto</button>
        <button className="btn-link" onClick={() => navigate("#/reset-hasla")}>Nie pamiętam hasła</button>
      </div>
      <hr className="rule" style={{ margin: "24px 0" }} />
      <button className="btn btn-ghost" onClick={() => window.DAuth.loginWithGoogle().then(() => navigate("#/konto")).catch((e)=>setErr(mapAuthErr(e)))}>Kontynuuj z Google</button>
    </div></section></main>
  );
}

function ResetPage({ navigate }) {
  const [email, setEmail] = React.useState(""); const [sent, setSent] = React.useState(false); const [err, setErr] = React.useState("");
  const submit = async (e) => { e.preventDefault(); try { await window.DAuth.sendPasswordReset(email); setSent(true); } catch (e) { setErr(mapAuthErr(e)); } };
  return (
    <main id="main" className="page"><section className="section"><div className="wrap wrap-narrow">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Reset hasła</h1>
      {sent ? <p className="lead">Jeśli konto istnieje, wysłaliśmy link do zmiany hasła na {email}.</p> :
      <form onSubmit={submit}><div className="field"><label>E-mail</label><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>{err && <p className="err-msg">{err}</p>}<button className="btn">Wyślij link</button></form>}
    </div></section></main>
  );
}

function AccountPage({ navigate }) {
  const { user, loading } = useAuth();
  const [signups, setSignups] = React.useState([]); const [resv, setResv] = React.useState([]);
  const [events, setEvents] = React.useState([]); const [books, setBooks] = React.useState([]);
  React.useEffect(() => {
    if (!user) return;
    Promise.all([window.DData.mySignups(), window.DData.myReservations(), window.DData.listEvents(), window.DData.listBooks()])
      .then(([s, r, e, b]) => { setSignups(s); setResv(r); setEvents(e); setBooks(b); });
  }, [user]);
  if (loading) return <main id="main" className="page"><section className="section"><div className="wrap"><p className="muted">Ładowanie…</p></div></section></main>;
  if (!user) { navigate("#/logowanie"); return null; }
  const eName = (id) => events.find((e) => e.id === id)?.title || "Wydarzenie";
  const bName = (id) => books.find((b) => b.id === id)?.title || "Książka";
  return (
    <main id="main" className="page"><section className="section"><div className="wrap">
      <h1 className="display-l" style={{ marginBottom: 8 }}>Cześć, {user.displayName}.</h1>
      {!user.emailVerified && <p className="err-msg" style={{ marginBottom: 24 }}>Twój e-mail nie jest zweryfikowany. <button className="btn-link" onClick={() => window.DAuth.resendVerification()}>Wyślij link ponownie</button></p>}
      <div className="grid-2">
        <div>
          <h2 className="display-m" style={{ marginBottom: 16 }}>Moje zapisy</h2>
          {signups.length ? signups.map((s) => (
            <div key={s.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
              <span>{eName(s.eventId)}</span>
              <button className="btn-link" onClick={() => window.DData.cancelSignup(s.id).then(() => setSignups((x) => x.filter((y) => y.id !== s.id)))}>Odwołaj</button>
            </div>
          )) : <p className="muted">Brak zapisów.</p>}
        </div>
        <div>
          <h2 className="display-m" style={{ marginBottom: 16 }}>Moje rezerwacje</h2>
          {resv.length ? resv.map((r) => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
              <span>{bName(r.bookId)} <span className="muted">({r.status})</span></span>
              {r.status === "pending" && <button className="btn-link" onClick={() => window.DData.cancelReservation(r.id).then(() => setResv((x) => x.filter((y) => y.id !== r.id)))}>Anuluj</button>}
            </div>
          )) : <p className="muted">Brak rezerwacji.</p>}
        </div>
      </div>
      <hr className="rule" style={{ margin: "32px 0" }} />
      <button className="btn-link" onClick={() => { if (confirm("Usunąć konto na stałe?")) window.DAuth.deleteAccount().then(() => navigate("#/")); }}>Usuń konto</button>
    </div></section></main>
  );
}
Object.assign(window, { AccountPage });

Object.assign(window, { LoginPage, RegisterPage, ResetPage, mapAuthErr });
