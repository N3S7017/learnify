import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, credentials, flush, loadAccount } from "./storage.js";
import "./account.css";

const Account = createContext(null);

export function AccountMenu() {
  const {user, status, exit} = useContext(Account);
  return <div className="account-tools">
    {user.name && <button type="button" onClick={()=>flush().catch(()=>{})} aria-live="polite">
      {status || user.name}
    </button>}
    <button type="button" className="account-exit" onClick={exit}>
      {user.name ? "Sign out" : "Sign in"}
    </button>
  </div>;
}

export default function AccountGate({children}) {
  const [user,setUser] = useState(undefined);
  const [status,setStatus] = useState("");
  const [register,setRegister] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [show,setShow] = useState(false);
  const navigate = useNavigate();

  function enter(account) {
    loadAccount(account,setStatus);
    setUser(account);
    setError("");
  }
  useEffect(()=>{
    let active = true;
    api("session").then(account=>{
      if (active) enter(account.name ? account : null);
    }).catch(()=>{ if(active){setUser(null); setError("Accounts are unavailable. Try again or continue as a guest.");} });
    return ()=>{active=false;};
  },[]);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const body = await credentials(form.get("username"),form.get("password"));
      enter(await api(register ? "register" : "login",body));
    } catch (e) {
      setError({"401":"Check your username and password.","409":"That username is taken. Try another.",
        "429":"Too many attempts. Please wait ten minutes."}[e.message] || "Could not connect. Please try again.");
    } finally { setBusy(false); }
  }

  async function exit() {
    if (user.name) {
      try { await flush(); }
      catch { if (!window.confirm("Some changes are unsaved. Sign out anyway?")) return; }
      try { await api("logout",{}); }
      catch { setStatus("Sign out failed. Try again."); return; }
    }
    navigate("/",{replace:true});
    setShow(false);
    setRegister(false);
    enter(null);
  }

  if (user === undefined) return <main className="account-screen">Loading Learnify…</main>;
  if (user) return <Account.Provider value={{user,status,exit}}>{children}</Account.Provider>;

  return <main className="account-screen" dir="ltr">
    <section className="account-card">
      <div className="account-brand">
        <strong>Learn<span>ify</span></strong>
        <div className="greetings" aria-hidden="true">
          <span>¡Hola!</span><span lang="ar">مرحباً</span><span>Hallo!</span>
          <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="3">
            <circle cx="80" cy="80" r="69"/><ellipse cx="80" cy="80" rx="34" ry="69"/>
            <path d="M11 80h138M80 11v138M24 40Q80 70 136 40M24 120Q80 90 136 120"/>
          </svg>
        </div>
        <h2>Learn at your pace.</h2>
        <p>Keep your lessons, quiz results and study plan together across devices.</p>
      </div>
      <form onSubmit={submit}>
        <h1>{register ? "Create your account" : "Welcome back"}</h1>
        <p>{register ? "Choose a username you’ll remember." : "Sign in to pick up where you left off."}</p>
        <label>Username
          <input required name="username" autoComplete="username" pattern="[A-Za-z0-9_]{3,30}" title="3–30 letters, numbers or underscores" placeholder="Your username"/>
        </label>
        <label htmlFor="password">Password</label>
        <div className="pass-field">
          <input required id="password" name="password" type={show?"text":"password"} minLength={6} maxLength={128}
            autoComplete={register?"new-password":"current-password"} placeholder="At least 6 characters"/>
          <button type="button" onClick={()=>setShow(!show)}>{show?"Hide":"Show"}</button>
        </div>
        {register && <small>Use 3–30 letters, numbers or underscores for your username. Save your password. There’s no email reset.</small>}
        {error && <p role="alert">{error}</p>}
        <button className="account-primary" disabled={busy}>{busy?"Please wait…":register?"Create account":"Sign in"}</button>
        <div className="account-switch">{register?"Already have an account?":"New to Learnify?"} <button type="button" disabled={busy}
          onClick={()=>{setRegister(!register);setError("");setShow(false);}}>{register?"Sign in":"Create account"}</button></div>
        <button type="button" disabled={busy} className="account-guest" onClick={()=>enter({})}>Continue as guest</button>
        <small>Guest progress stays in this browser.</small>
      </form>
    </section>
  </main>;
}
