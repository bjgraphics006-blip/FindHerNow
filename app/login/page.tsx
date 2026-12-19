"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not log in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell" style={{ paddingTop: 55, maxWidth: 560 }}>
      <Link className="brand" href="/">FindHer<span>Now</span></Link>
      <h1 style={{ fontSize: 42 }}>Welcome back</h1>
      <form className="step" onSubmit={handleSubmit}>
        <label>Email address<br /><input required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" style={fieldStyle} /></label>
        <label>Password<br /><input required type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" placeholder="Your password" style={fieldStyle} /></label>
        {message && <p className="notice" role="alert">{message}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Signing in…" : "Log in"}</button>
      </form>
      <p className="sub" style={{ marginTop: 18 }}>New to FindHerNow? <Link href="/signup">Create an account</Link></p>
    </main>
  );
}

const fieldStyle = { width: "100%", padding: 13, margin: "8px 0 16px", border: "1px solid #eee", borderRadius: 10 };
