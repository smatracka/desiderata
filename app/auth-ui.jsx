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
