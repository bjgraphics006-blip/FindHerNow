"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function Signup() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adult, setAdult] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (!adult) {
      setMessage("You must confirm that you are 18 or older to create an account.");
      return;
    }
    if (password.length < 8) {
      setMessage("Choose a password with at least 8 characters.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { full_name: fullName.trim(), adult_self_attested: true } },
      });
      if (error) throw error;

      if (data.session) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setMessage("Account created. Check your email for the confirmation link, then log in.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not create your account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell" style={{ paddingTop: 55, maxWidth: 560 }}>
      <Link className="brand" href="/">FindHer<span>Now</span></Link>
      <h1 style={{ fontSize: 42 }}>Create your account</h1>
      <p className="sub">Create an account to manage your profile advertisement.</p>
      <form className="step" onSubmit={handleSubmit}>
        <label>Full name<br /><input required value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" placeholder="Your name" style={fieldStyle} /></label>
        <label>Email address<br /><input required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" style={fieldStyle} /></label>
        <label>Password<br /><input required type="password" minLength={8} value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" placeholder="At least 8 characters" style={fieldStyle} /></label>
        <label style={{ display: "flex", gap: 10, alignItems: "flex-start", margin: "8px 0 16px" }}>
          <input type="checkbox" checked={adult} onChange={e => setAdult(e.target.checked)} style={{ marginTop: 4 }} />
          <span>I confirm that I am 18 years of age or older.</span>
        </label>
        {message && <p className="notice" role="status">{message}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
        <p className="notice">Email confirmation may be required. This checkbox is only a self-attestation, not identity or age verification. Complete a proper age-assurance process before public launch.</p>
      </form>
      <p className="sub" style={{ marginTop: 18 }}>Already registered? <Link href="/login">Log in</Link></p>
    </main>
  );
}

const fieldStyle = { width: "100%", padding: 13, margin: "8px 0 16px", border: "1px solid #eee", borderRadius: 10 };
