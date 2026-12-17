import Link from "next/link";
import { CONFIG } from "@/config";
import Countdown from "./Countdown";
import Flame from "./Flame";

const reg = { href: CONFIG.REGISTER, target: "_blank", rel: "noopener" };
const Mail = () => <a href={`mailto:${CONFIG.EMAIL}`}>{CONFIG.EMAIL}</a>;
const q = encodeURIComponent("Lagos Presbyterian Church Yaba Lagos");
const nav = ["about", "theme", "speakers", "schedule", "faq", "venue"];
const schedule: [string, string][] = [
  ["Arrival & registration", "Welcome, check-in and seating."],
  ["Opening session", "Worship and opening prayers."],
  ["The Word — Session One", "Theme: Audacity."],
  ["Break", "Refreshments and fellowship."],
  ["The Word — Session Two", "Dare to be different."],
  ["Closing & prayer", "Commissioning and closing prayers."]
];
const faq: [string, React.ReactNode][] = [
  ["When is Maximum Impact 2027?", CONFIG.DATE_TEXT + "."],
  ["Where exactly is the venue?", "The church auditorium, " + CONFIG.ADDRESS + "."],
  ["Who is Maximum Impact for?", "Everyone: teenagers, young adults, parents and grandparents, all under the same word."],
  ["Do I need to register?", "Yes. Register ahead of the day so the team can plan well for you."],
  ["Who do I contact for enquiries?", <>For further enquiries, send a mail to <Mail />.</>]
];
const Cal = () => <span className="ico">▦</span>;
const Pin = () => <span className="ico">⌖</span>;

export default function Site() {
  return (
    <main>
      <header className="top"><div className="wrap bar">
        <a href="#home" className="brand"><span className="logo"><Flame /></span><span><b>Maximum Impact</b><small>03 · 07 · 2027</small></span></a>
        <nav>{nav.map((n) => <a key={n} href={`#${n}`}>{n}</a>)}</nav>
        <a className="btn sm" {...reg}>Register ↗</a>
      </div></header>

      <section id="home" className="hero"><div className="wrap two">
        <div>
          <p className="eyebrow dot">{CONFIG.VENUE} presents</p>
          <h1><span>Maximum</span><span className="grad1">Impact</span></h1>
          <p className="meta"><Cal /> {CONFIG.DATE_TEXT}</p>
          <p className="meta"><Pin /> Lagos Presbyterian Church, Yaba</p>
          <p className="eyebrow">Countdown to Maximum Impact</p>
          <Countdown />
          <div className="row"><a className="btn" {...reg}>Register ↗</a><a className="btn ghost" href="#schedule">See the programme</a></div>
        </div>
        <div className="artwrap"><img className="art" src={CONFIG.ARTWORK} alt="Maximum Impact 2027 theme artwork: Audacity, dare to be different" /></div>
      </div></section>

      <section id="about"><div className="wrap split">
        <div><p className="eyebrow">About the programme</p><h2>A day set apart to catch the fire</h2></div>
        <div className="muted">
          <p>Maximum Impact is the gathering of {CONFIG.VENUE} — a day set apart for worship, the Word, and a fresh encounter with the fire of God.</p>
          <p>The 2027 edition holds on {CONFIG.DATE_TEXT} in the church auditorium in Yaba, Lagos. It is one house and one voice: teenagers, young adults, parents and grandparents all under the same word.</p>
          <p>Come expecting. Come with family and friends. Leave carrying something you cannot manufacture on your own.</p>
          <blockquote className="quote"><span>❝</span>Our prayer is simple: that you leave with the courage to live out your faith — at home, at work, at school, everywhere.</blockquote>
        </div>
      </div></section>

      <section id="theme"><div className="wrap">
        <p className="eyebrow">The theme</p>
        <h2>Audacity</h2>
        <p className="muted">Audacity is not noise. It is the quiet, stubborn courage to break limits and change things positively.</p>
        <p className="big grad2">Dare to be different</p>
        <div className="cards3">
          {["Dare to hear", "Dare to stand", "Dare to go"].map((t, i) => (
            <div className="card dare" key={t} tabIndex={0}><span className="num">0{i + 1}</span><h3>{t}</h3></div>
          ))}
        </div>
      </div></section>

      <section id="speakers"><div className="wrap">
        <p className="eyebrow">Speakers for the day</p>
        <h2>Voices for the day</h2>
        <p className="muted">Tap a speaker to read their biography.</p>
        <div className="cards4">
          {CONFIG.SPEAKERS.map((s) => (
            <Link key={s.slug} href={`/speakers/${s.slug}`} className="spk">
              <div className="spkTop"><span className="logo big"><Flame size={28} /></span><span className="pill">Coming soon</span></div>
              <div className="spkBody"><p className="eyebrow">Speaker</p><h3>{s.topic}</h3><p className="muted">{s.name}</p><p className="eyebrow go">Read biography</p></div>
            </Link>
          ))}
        </div>
      </div></section>

      <section id="schedule"><div className="wrap">
        <p className="eyebrow">Session schedule</p>
        <h2>The flow of the day</h2>
        <p className="muted">Session times will be confirmed closer to the day. Check back here for the final flow.</p>
        <div className="card flowcard">
          <div className="flowhead"><h3><Cal /> {CONFIG.DATE_TEXT}</h3><p className="muted"><Pin /> Church auditorium, {CONFIG.VENUE}</p></div>
          <ol className="flow">{schedule.map(([t, d]) => (
            <li key={t}><i /><div><b>{t}</b><span className="muted">{d}</span></div><em>Time to be confirmed</em></li>
          ))}</ol>
        </div>
      </div></section>

      <section id="faq"><div className="wrap narrow">
        <p className="eyebrow">Questions</p>
        <h2>Good to know</h2>
        <p className="muted">Everything you may want to ask before the day.</p>
        {faq.map(([a, b]) => <details key={a}><summary>{a}</summary><p className="muted">{b}</p></details>)}
      </div></section>

      <section id="register"><div className="wrap">
        <div className="regcard">
          <p className="eyebrow">Registration</p>
          <h2>Take your place</h2>
          <p className="muted">Register ahead of the day so the team can plan well for you.</p>
          <p className="meta"><Cal /> {CONFIG.DATE_TEXT}</p>
          <p className="meta"><Pin /> {CONFIG.VENUE}</p>
          <a className="btn" {...reg}>Register ↗</a>
        </div>
      </div></section>

      <section id="partner"><div className="wrap">
        <p className="eyebrow">Partner with us</p>
        <h2>Carry the fire with us</h2>
        <p className="muted">Maximum Impact is carried by people who believe in it.</p>
        <div className="cards3">
          <div className="card"><h3 className="or">Pray</h3><p className="muted">Stand with us in prayer in the weeks leading to the day.</p></div>
          <div className="card"><h3 className="or">Serve</h3><p className="muted">Join the team that makes the day work — from welcome to logistics.</p></div>
          <div className="card"><h3 className="or">Give</h3><p className="muted">Support the programme. Speak with the church office for giving details.</p></div>
        </div>
        <p className="muted">To pray, serve or give, send a mail to <Mail />.</p>
      </div></section>

      <section id="venue"><div className="wrap">
        <p className="eyebrow">Venue &amp; directions</p>
        <h2>Find us in Yaba</h2>
        <div className="venue2">
          <iframe title="Map" loading="lazy" src={`https://www.google.com/maps?q=${q}&output=embed`} />
          <div className="card info">
            <p><Pin /> {CONFIG.ADDRESS}</p>
            <p><span className="ico">✉</span> <Mail /></p>
            <p className="muted">For further enquiries, send a mail to <Mail />.</p>
            <a className="btn block" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Get directions ↗</a>
          </div>
        </div>
      </div></section>

      <footer><div className="wrap foot">
        <div><div className="brand"><img className="mini" src={CONFIG.ARTWORK} alt="Audacity theme artwork" /><span><b>Maximum Impact 2027</b><small className="or">Dare to be different</small></span></div>
          <p className="muted">A day of worship, the Word and fire — hosted by {CONFIG.VENUE}.</p></div>
        <div><b>{CONFIG.VENUE}</b><p className="muted">{CONFIG.DATE_TEXT}</p><p className="muted">{CONFIG.ADDRESS}</p><p className="muted">{CONFIG.EMAIL}</p></div>
        <nav>{[...nav, "register"].map((n) => <a key={n} href={`#${n}`}>{n}</a>)}</nav>
      </div>
      <div className="wrap legal"><span>© 2027 {CONFIG.VENUE}. All rights reserved.</span><span>Maximum Impact · Audacity — Dare to be different</span></div></footer>
    </main>
  );
}
