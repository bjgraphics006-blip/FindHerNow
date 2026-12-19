
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const cities = [
  "New York", "Los Angeles", "Chicago", "Houston",
  "Phoenix", "Miami", "Atlanta", "Dallas",
  "San Diego", "San Francisco", "Seattle", "Las Vegas"
];

export default function NewAd() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { data: { user }, error: authError } =
        await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        router.push("/login");
        return;
      }

      const { error } = await supabase
        .from("advertisements")
        .insert({
          user_id: user.id,
          title: title.trim(),
          city,
          state: state.trim() || null,
          is_active: false
        });

      if (error) throw error;

      setMessage("Your advertisement has been submitted as inactive.");
      setTitle("");
      setCity("");
      setState("");

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell" style={{ paddingTop: 45, maxWidth: 600 }}>
      <Link className="brand" href="/">
        FindHer<span>Now</span>
      </Link>

      <h1 style={{ fontSize: 36 }}>Create an advertisement</h1>

      <p className="sub">
        Add your details to create your profile advertisement.
      </p>

      <form className="step" onSubmit={handleSubmit}>
        <label>
          Advertisement title
          <input
            required
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter your profile title"
            style={fieldStyle}
          />
        </label>

        <label>
          Select your city
          <select
            required
            value={city}
            onChange={e => setCity(e.target.value)}
            style={fieldStyle}
          >
            <option value="">Choose a city</option>
            {cities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          State
          <input
            required
            value={state}
            onChange={e => setState(e.target.value)}
            placeholder="Example: Florida"
            style={fieldStyle}
          />
        </label>

        <p><b>Publishing price: $5</b></p>

        {message && (
          <p className="notice" role="status">{message}</p>
        )}

        <button
          className="btn btn-primary"
          type="submit"
          disabled={busy}
        >
          {busy ? "Submitting..." : "Submit advertisement"}
        </button>
      </form>

      <p style={{ marginTop: 20 }}>
        <Link href="/dashboard">Return to dashboard</Link>
      </p>
    </main>
  );
}

const fieldStyle = {
  width: "100%",
  padding: 13,
  margin: "8px 0 18px",
  border: "1px solid #eee",
  borderRadius: 10
};
