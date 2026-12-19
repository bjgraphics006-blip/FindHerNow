import Link from "next/link";
import { MapPin, Search, ShieldCheck, Heart, MessageCircle, ArrowRight } from "lucide-react";

const cities = ["New York, NY","Los Angeles, CA","Chicago, IL","Houston, TX","Phoenix, AZ","Miami, FL","Atlanta, GA","Dallas, TX","San Diego, CA","San Francisco, CA","Seattle, WA","Las Vegas, NV"];
const samples = [
  {name:"Profile preview", city:"Miami, FL", label:"New profiles appear first"},
  {name:"Profile preview", city:"New York, NY", label:"Verified profile"},
  {name:"Profile preview", city:"Los Angeles, CA", label:"Recently active"},
  {name:"Profile preview", city:"Chicago, IL", label:"Verified profile"}
];

export default function Home() {
  return (
    <>
      <header className="topbar"><div className="shell nav">
        <Link className="brand" href="/">FindHer<span>Now</span></Link>
        <nav className="navlinks"><a href="#browse">Browse</a><a href="#how">How it works</a><a href="#safety">Safety</a></nav>
        <div className="navactions"><Link className="btn btn-light" href="/login">Log in</Link><Link className="btn btn-primary" href="/signup">Join free</Link></div>
      </div></header>
      <main>
        <section className="hero"><div className="shell hero-grid">
          <div><div className="eyebrow">18+ · Adult dating community</div>
            <h1>Meet someone<br/>worth knowing.</h1>
            <p>Discover adult profiles, find people in your city, and start a genuine conversation. Browse for free across the United States.</p>
            <form className="searchbox" action="#browse">
              <select aria-label="Choose a city" name="city" defaultValue=""><option value="" disabled>Choose a city</option>{cities.map(c=><option key={c}>{c}</option>)}</select>
              <button className="btn btn-primary" type="submit"><Search size={17}/> Explore profiles</button>
            </form>
            <div className="notice">FindHerNow is for adults 18 and over. Profiles are subject to moderation and community rules.</div>
          </div>
          <div className="hero-art"><div className="hero-note"><strong>Discover people nearby</strong><small>Browse profiles and connect at your own pace.</small></div></div>
        </div></section>

        <section className="section" id="browse"><div className="shell">
          <div className="section-head"><div><div className="eyebrow">Explore the community</div><h2>Profiles across the USA</h2><p className="sub">A preview of the profile directory. Real member listings will appear after launch.</p></div><Link href="/signup" className="btn btn-light">Create a profile <ArrowRight size={16}/></Link></div>
          <div className="cards">{samples.map((p,i)=><article className="profile-card" key={i}><div className="photo-placeholder">Member photo after approval</div><div className="profile-info"><h3>{p.name}</h3><div className="meta"><MapPin size={13} style={{display:"inline",verticalAlign:"-2px"}}/> {p.city}</div><span className="tag">{p.label}</span></div></article>)}</div>
        </div></section>

        <section className="section" id="how" style={{background:"#fbf4f9"}}><div className="shell">
          <div className="section-head"><div><div className="eyebrow">Simple by design</div><h2>How FindHerNow works</h2><p className="sub">Free discovery for visitors, paid profile advertising for members who choose to promote themselves.</p></div></div>
          <div className="how">
            <div className="step"><Search size={22}/><b>Discover for free</b><p>Browse approved adult profiles and explore participating US cities without a browsing fee.</p></div>
            <div className="step"><Heart size={22}/><b>Create a profile</b><p>Adults can sign up, complete a profile, and submit photos for review before publication.</p></div>
            <div className="step"><MessageCircle size={22}/><b>Connect respectfully</b><p>Start conversations with mutual consent. Users can block and report profiles at any time.</p></div>
          </div>
        </div></section>

        <section className="section"><div className="shell"><div className="pricing">
          <div><div className="eyebrow" style={{color:"#efb4ca"}}>Profile advertising</div><h2>Be seen when you want.</h2><p>Pay to publish an approved profile advertisement. Keep it active, and choose when to boost it again.</p></div>
          <div><div className="price">$5 <span style={{fontSize:15,color:"#d5cbd9"}}>/ new post</span></div><p>One-time publication fee per advertisement.</p><div className="price">$2 <span style={{fontSize:15,color:"#d5cbd9"}}>/ boost</span></div><p>Move an eligible active advertisement to the top of the newest-first feed.</p></div>
        </div></div></section>

        <section className="section" id="safety"><div className="shell"><div className="section-head"><div><div className="eyebrow">Safety matters</div><h2>Adults only. Respect always.</h2><p className="sub">Age-gating, profile moderation, reporting, blocking and privacy controls are core launch requirements.</p></div><ShieldCheck size={42}/></div><p className="sub">FindHerNow is designed for lawful adult dating and consensual connections. It does not offer paid sexual services or facilitate prostitution, trafficking, coercion, or exploitation.</p></div></section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><span className="brand">FindHer<span>Now</span></span><span>© {new Date().getFullYear()} FindHerNow. Adults 18+ only.</span><span>Terms · Privacy · Safety</span></div></footer>
    </>
  );
}
