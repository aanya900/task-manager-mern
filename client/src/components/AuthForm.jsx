import { useState } from "react";
import { api } from "../api";

export default function AuthForm({ onAuthenticated }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const data = await api(`/auth/${isLogin ? "login" : "register"}`, { method: "POST", body: JSON.stringify(form) });
      localStorage.setItem("token", data.token); onAuthenticated(data.user);
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  return <main className="auth-page"><section className="auth-card"><p className="eyebrow">TASKFLOW</p><h1>Make every task count.</h1><p className="muted">{isLogin ? "Welcome back — sign in to see your tasks." : "Create your free account and get organised."}</p>
    <form onSubmit={submit}>
      {!isLogin && <label>Name<input name="name" value={form.name} onChange={change} required placeholder="Your name" /></label>}
      <label>Email<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com" /></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="6" placeholder="At least 6 characters" /></label>
      {error && <p className="error">{error}</p>}<button disabled={loading}>{loading ? "Please wait..." : isLogin ? "Sign in" : "Create account"}</button>
    </form><p className="switch">{isLogin ? "New here?" : "Already have an account?"} <button type="button" onClick={() => { setIsLogin(!isLogin); setError(""); }}>{isLogin ? "Create account" : "Sign in"}</button></p>
  </section></main>;
}
