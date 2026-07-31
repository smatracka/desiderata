/* ============================================================
   Desiderata — panel administratora
   ============================================================ */
function AdminPage({ navigate }) {
  const { user, loading } = useAuth();
  const [tab, setTab] = React.useState("zapisy");
  const [signups, setSignups] = React.useState([]); const [resv, setResv] = React.useState([]);
  const [events, setEvents] = React.useState([]); const [books, setBooks] = React.useState([]);
  const [news, setNews] = React.useState([]);
  React.useEffect(() => {
    if (!user?.isAdmin) return;
    window.DData.allSignups().then(setSignups); window.DData.allReservations().then(setResv);
    window.DData.listEvents().then(setEvents); window.DData.listBooks().then(setBooks);
    window.DData.listNews().then(setNews);
  }, [user]);
  if (loading) return <main className="page"><section className="section"><div className="wrap"><p className="muted">Ładowanie…</p></div></section></main>;
  if (!user?.isAdmin) { navigate("#/"); return null; }
  const setStatus = (id, status) => window.DData.setReservationStatus(id, status).then(() => window.DData.allReservations().then(setResv));
  return (
    <main id="main" className="page"><section className="section"><div className="wrap">
      <h1 className="display-l" style={{ marginBottom: 24 }}>Panel klubu</h1>
      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        {["zapisy", "rezerwacje", "wydarzenia", "ksiazki", "aktualnosci"].map((t) => (
          <button key={t} className="chip" style={{ background: tab === t ? "var(--ink)" : "transparent", color: tab === t ? "var(--on-ink)" : "var(--ink-2)" }} onClick={() => setTab(t)}>{t === "aktualnosci" ? "aktualności" : t === "ksiazki" ? "książki" : t}</button>
        ))}
      </div>
      {tab === "zapisy" && <table className="sched"><thead><tr><th>Osoba</th><th>Wydarzenie</th></tr></thead><tbody>
        {signups.map((s) => <tr key={s.id}><td>{s.displayName}</td><td>{events.find((e) => e.id === s.eventId)?.title || s.eventId}</td></tr>)}
      </tbody></table>}
      {tab === "rezerwacje" && <table className="sched"><thead><tr><th>Książka</th><th>Status</th><th>Akcja</th></tr></thead><tbody>
        {resv.map((r) => <tr key={r.id}>
          <td>{books.find((b) => b.id === r.bookId)?.title || r.bookId}</td><td>{r.status}</td>
          <td style={{ display: "flex", gap: 8 }}>
            <button className="btn-link" onClick={() => setStatus(r.id, "borrowed")}>Wydana</button>
            <button className="btn-link" onClick={() => setStatus(r.id, "returned")}>Zwrócona</button>
          </td></tr>)}
      </tbody></table>}
      {tab === "wydarzenia" && <EventsAdmin events={events} reload={() => window.DData.listEvents().then(setEvents)} />}
      {tab === "ksiazki" && <BooksAdmin books={books} reload={() => window.DData.listBooks().then(setBooks)} />}
      {tab === "aktualnosci" && <NewsAdmin news={news} reload={() => window.DData.listNews().then(setNews)} />}
    </div></section></main>
  );
}
function EventsAdmin({ events, reload }) {
  const [f, setF] = React.useState({ title: "", description: "" });
  const add = async () => { if (!f.title) return; await window.DData.createEvent({ ...f, active: true, startsAt: new Date() }); setF({ title: "", description: "" }); reload(); };
  return (<div>
    <div className="field"><label>Tytuł</label><input value={f.title} onChange={(e) => setF((s) => ({ ...s, title: e.target.value }))} /></div>
    <div className="field"><label>Opis</label><input value={f.description} onChange={(e) => setF((s) => ({ ...s, description: e.target.value }))} /></div>
    <button className="btn" onClick={add}>Dodaj wydarzenie</button>
    <hr className="rule" style={{ margin: "20px 0" }} />
    {events.map((e) => <div key={e.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}><span>{e.title}</span><button className="btn-link" onClick={() => window.DData.deleteEvent(e.id).then(reload)}>Usuń</button></div>)}
  </div>);
}
const BOOK_EMPTY = { title: "", author: "", category: "", status: "available" };
function BooksAdmin({ books, reload }) {
  const [f, setF] = React.useState(BOOK_EMPTY);
  const [editId, setEditId] = React.useState(null);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const save = async () => {
    if (!f.title) return;
    const { id, ...data } = f;
    if (editId) await window.DData.updateBook(editId, data);
    else await window.DData.createBook(data);
    setF(BOOK_EMPTY); setEditId(null); reload();
  };
  return (<div>
    <div className="field"><label>Tytuł</label><input value={f.title} onChange={set("title")} /></div>
    <div className="field"><label>Autor</label><input value={f.author} onChange={set("author")} /></div>
    <div className="field"><label>Kategoria</label><input value={f.category || ""} onChange={set("category")} /></div>
    <div className="field"><label>Status</label>
      <select value={f.status} onChange={set("status")}>
        <option value="available">dostępna</option>
        <option value="borrowed">wypożyczona</option>
      </select></div>
    <div style={{ display: "flex", gap: 10 }}>
      <button className="btn" onClick={save}>{editId ? "Zapisz zmiany" : "Dodaj książkę"}</button>
      {editId && <button className="btn btn-ghost" onClick={() => { setEditId(null); setF(BOOK_EMPTY); }}>Anuluj</button>}
    </div>
    <hr className="rule" style={{ margin: "20px 0" }} />
    {books.map((b) => <div key={b.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
      <span>{b.title} <span className="muted">({b.status === "available" ? "dostępna" : "wypożyczona"})</span></span>
      <span style={{ display: "flex", gap: 8, flex: "none" }}>
        <button className="btn-link" onClick={() => { setEditId(b.id); setF({ ...BOOK_EMPTY, ...b }); }}>Edytuj</button>
        <button className="btn-link" onClick={() => window.DData.deleteBook(b.id).then(reload)}>Usuń</button>
      </span>
    </div>)}
  </div>);
}
const NEWS_EMPTY = { date: "", tag: "", title: "", excerpt: "", titleUa: "", excerptUa: "" };
function NewsAdmin({ news, reload }) {
  const [f, setF] = React.useState(NEWS_EMPTY);
  const [editId, setEditId] = React.useState(null);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const save = async () => {
    if (!f.title || !f.date) return;
    const { id, ...data } = f;
    if (editId) await window.DData.updateNews(editId, data);
    else await window.DData.createNews(data);
    setF(NEWS_EMPTY); setEditId(null); reload();
  };
  const startEdit = (n) => { setEditId(n.id); setF({ ...NEWS_EMPTY, ...n }); };
  return (<div>
    <div className="field"><label>Data</label><input type="date" value={f.date} onChange={set("date")} /></div>
    <div className="field"><label>Etykieta (np. Komunikat, Wydarzenie)</label><input value={f.tag} onChange={set("tag")} /></div>
    <div className="field"><label>Tytuł</label><input value={f.title} onChange={set("title")} /></div>
    <div className="field"><label>Zajawka</label><input value={f.excerpt} onChange={set("excerpt")} /></div>
    <div className="field"><label>Tytuł (UA, opcjonalnie)</label><input value={f.titleUa} onChange={set("titleUa")} /></div>
    <div className="field"><label>Zajawka (UA, opcjonalnie)</label><input value={f.excerptUa} onChange={set("excerptUa")} /></div>
    <div style={{ display: "flex", gap: 10 }}>
      <button className="btn" onClick={save}>{editId ? "Zapisz zmiany" : "Dodaj aktualność"}</button>
      {editId && <button className="btn btn-ghost" onClick={() => { setEditId(null); setF(NEWS_EMPTY); }}>Anuluj</button>}
    </div>
    <hr className="rule" style={{ margin: "20px 0" }} />
    {news.map((n) => <div key={n.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
      <span>{n.date} · <strong>{n.title}</strong> <span className="muted">({n.tag})</span></span>
      <span style={{ display: "flex", gap: 8, flex: "none" }}>
        <button className="btn-link" onClick={() => startEdit(n)}>Edytuj</button>
        <button className="btn-link" onClick={() => window.DData.deleteNews(n.id).then(reload)}>Usuń</button>
      </span>
    </div>)}
  </div>);
}
Object.assign(window, { AdminPage });
