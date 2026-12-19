"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Ad = { id: string; title: string; city: string; state: string | null; is_active: boolean; created_at: string };

export default function Dashboard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [ads, setAds] = useState<Ad[]>([]);
  const [message, setMessage] = useState("Loading your account…");

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const supabase = createClient();
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError) throw userError;
        if (!user) {
          router.replace("/login");
          return;
        }
        if (!alive) return;
        setEmail(user.email ?? "");
        const { data, error } = await supabase
          .from("advertisements")
          .select("id,title,city,state,is_active,created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (error) throw error;
        if (!alive) return;
        setAds((data ?? []) as Ad[]);
        setMessage(data?.length ? "Your advertisements are listed below." : "You have not published an advertisement yet.");
      } catch (error) {
        if (alive) setMessage(error instanceof Error ? error.message : "Could not load your dashboard.");
      }
    }
    load();
    return () => { alive = false; };
  }, [router]);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <main className="shell" style={{ paddingTop: 55, maxWidth: 800 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <Link className="brand" href="/">FindHer<span>Now</span></Link>
        <button className="btn btn-light" onClick={signOut}>Log out</button>
      </div>
      <h1 style={{ fontSize: 42 }}>Member dashboard</h1>
      <div className="step">
        <p className="sub">Signed in as {email}</p>
        <p><b>Post price:</b> $5 · <b>Boost price:</b> $2 · <b>Listing expiry:</b> No automatic expiry</p>
        <p className="notice" role="status">{message}</p>
        {ads.map(ad => (
          <article key={ad.id} style={{ padding: 14, border: "1px solid #eee", borderRadius: 12, marginTop: 12 }}>
            <b>{ad.title}</b>
            <p className="sub">{ad.city}{ad.state ? `, ${ad.state}` : ""} · {ad.is_active ? "Active" : "Inactive"}</p>
          </article>
        ))}
        <p className="notice">Payment checkout, ad submission, image moderation and boost ranking are not active yet. Do not accept real payments until server-side payment verification and moderation are implemented.</p>
        <Link className="btn btn-primary" href="/">Return to home</Link>
      </div>
    </main>
  );
}
