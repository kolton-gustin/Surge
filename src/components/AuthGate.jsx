import { useState } from "react";
import Header from "./Header.jsx";

function AuthGate({ onSignIn, onRegister, onResetPassword, error, message, clearFeedback, busy }) {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (mode === "signin") onSignIn({ email, password });
    else if (mode === "register") onRegister({ email, password });
    else onResetPassword(email);
  }

  const changeMode = (next) => { clearFeedback(); setMode(next); };

  return (
    <section className="page">
      <Header eyebrow="Your personal training space" title={mode === "signin" ? "Welcome back" : mode === "register" ? "Create account" : "Reset password"} />
      <form className="card auth-card" onSubmit={handleSubmit}>
        {mode === "reset" && <p className="subtle">Enter your email and we’ll send you a link to choose a new password.</p>}
        <label className="field">Email<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        {mode !== "reset" && <label className="field">Password<input type="password" minLength="6" autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} required /></label>}
        {mode === "signin" && <p className="auth-forgot"><button type="button" className="auth-switch" onClick={() => changeMode("reset")}>Forgot password?</button></p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        {message && <p className="auth-message" role="status">{message}</p>}
        <button className="button full" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "register" ? "Create account" : "Send reset link"}</button>
        <p className="auth-hint">{mode === "signin" ? "New to Surge?" : mode === "register" ? "Already have an account?" : "Remember your password?"} <button type="button" className="auth-switch" onClick={() => changeMode(mode === "signin" ? "register" : "signin")}>{mode === "signin" ? "Create one" : "Sign in"}</button></p>
      </form>
    </section>
  );
}

export function ResetPassword({ onSubmit, error, busy }) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [localError, setLocalError] = useState("");
  return <section className="page"><Header eyebrow="Account recovery" title="Choose a new password" /><form className="card auth-card" onSubmit={(event) => { event.preventDefault(); if (password !== confirmation) { setLocalError("Passwords don’t match."); return; } setLocalError(""); onSubmit(password); }}>
    <label className="field">New password<input type="password" minLength="6" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
    <label className="field">Confirm new password<input type="password" minLength="6" autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required /></label>
    {(localError || error) && <p className="form-error" role="alert">{localError || error}</p>}
    <button className="button full" disabled={busy}>{busy ? "Saving…" : "Save new password"}</button>
  </form></section>;
}

export default AuthGate;
