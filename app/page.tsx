"use client";

import {useMemo, useState} from "react";
import demo from "@/data/demo.json";
import {Athlete, Business, generatePitch} from "@/lib/model";

type Status = "idle"|"loading"|"ready";
export default function Home() {
  const [athlete,setAthlete]=useState<Athlete>(demo.athlete);
  const [businessIndex,setBusinessIndex]=useState(0);
  const [status,setStatus]=useState<Status>("idle");
  const [error,setError]=useState("");
  const [sent,setSent]=useState(false);
  const [copied,setCopied]=useState(false);
  const business=demo.businesses[businessIndex] as Business;
  const pitch=useMemo(()=>generatePitch(athlete,business),[athlete,business]);
  function update<K extends keyof Athlete>(key:K,value:Athlete[K]) {setAthlete(v=>({...v,[key]:value}));setStatus("idle");setSent(false)}
  function createPack(){
    setError("");
    if(athlete.name.trim().length<2||athlete.school.trim().length<2||athlete.achievement.trim().length<12){setError("Add your name, school, and a specific proof point of at least 12 characters.");return}
    if(athlete.followers<0||athlete.followers>10000000||athlete.engagementRate<0||athlete.engagementRate>100){setError("Audience metrics must be realistic non-negative values; engagement cannot exceed 100%.");return}
    setStatus("loading");setTimeout(()=>setStatus("ready"),450);
  }
  async function copyPitch(){
    const text=`${pitch.subject}\n\n${pitch.body}`;
    try {await navigator.clipboard.writeText(text)} catch {
      const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.appendChild(area);area.select();document.execCommand("copy");area.remove();
    }
    setCopied(true);setTimeout(()=>setCopied(false),1500)
  }
  return <main>
    <nav aria-label="Primary"><a className="brand" href="#top">Sponsor<span>Sprint</span></a><div className="navnote"><i/> Fictional demo · no outreach sent</div></nav>
    <header id="top" className="hero">
      <div><p className="eyebrow">LOCAL NIL, MADE SPECIFIC</p><h1>Turn your proof into a pitch a local business can say <em>yes</em> to.</h1><p className="lede">Pick a nearby business, match the story, and leave with a concrete ask and follow-up cadence—not another generic media kit.</p></div>
      <aside><strong>THE WEDGE</strong><p>From athlete stats to one named local business, with the ask attached.</p><small>Deterministic simulation. No AI or private data.</small></aside>
    </header>
    <section className="workspace" aria-label="Pitch studio">
      <div className="panel formpanel">
        <div className="stephead"><span>01</span><div><h2>Build your evidence card</h2><p>Use only claims you can prove.</p></div></div>
        <div className="grid two"><label>Name<input value={athlete.name} maxLength={60} onChange={e=>update("name",e.target.value)}/></label><label>School<input value={athlete.school} maxLength={80} onChange={e=>update("school",e.target.value)}/></label></div>
        <div className="grid two"><label>Sport<input value={athlete.sport} maxLength={60} onChange={e=>update("sport",e.target.value)}/></label><label>Market<input value={athlete.location} maxLength={80} onChange={e=>update("location",e.target.value)}/></label></div>
        <div className="grid two"><label>Followers <span>demo</span><input type="number" min="0" max="10000000" value={athlete.followers} onChange={e=>update("followers",Number(e.target.value))}/></label><label>Engagement % <span>demo</span><input type="number" min="0" max="100" step="0.1" value={athlete.engagementRate} onChange={e=>update("engagementRate",Number(e.target.value))}/></label></div>
        <label>Proof point<textarea value={athlete.achievement} maxLength={180} onChange={e=>update("achievement",e.target.value)}/><small>{athlete.achievement.length}/180 · Add an achievement or community role.</small></label>
        <div className="businesses" role="radiogroup" aria-label="Choose a demo business">{demo.businesses.map((b,i)=><button key={b.name} className={businessIndex===i?"biz selected":"biz"} role="radio" aria-checked={businessIndex===i} onClick={()=>{setBusinessIndex(i);setStatus("idle");setSent(false)}}><b>{b.name}</b><span>{b.category} · up to ${b.budget}</span></button>)}</div>
        {error&&<p role="alert" className="error">{error}</p>}
        <button className="primary" onClick={createPack} disabled={status==="loading"}>{status==="loading"?"Matching local fit…":"Generate pitch pack →"}</button>
      </div>
      <div className="panel resultpanel" aria-live="polite">
        {status==="idle"&&<div className="empty"><span>✦</span><h2>Your pitch pack will land here.</h2><p>We’ll show fit, the ask, copy, and a 7-day follow-up path.</p></div>}
        {status==="loading"&&<div className="empty"><div className="loader"/><h2>Scoring story × local fit</h2><p>Checking the strength of the specific ask.</p></div>}
        {status==="ready"&&<div className="result">
          <div className="scoreline"><div className="score"><b>{pitch.score}</b><span>/ 100 fit</span></div><div><p className="eyebrow">{pitch.tier}</p><h2>Ask for ${pitch.ask}</h2></div></div>
          <div className="why"><h3>Why this match</h3>{pitch.reasons.map(x=><p key={x}>✓ {x}</p>)}</div>
          <div className="pitch"><div><span>SUBJECT</span><b>{pitch.subject}</b></div><p>{pitch.body}</p><button onClick={copyPitch}>{copied?"Copied ✓":"Copy pitch"}</button></div>
          <div className="cadence"><h3>7-day follow-up</h3>{pitch.steps.map((x,i)=><div key={x}><span>{i===0?"TODAY":`DAY ${i===1?3:7}`}</span><p>{x}</p></div>)}</div>
          <button className={sent?"sent primary":"primary"} onClick={()=>setSent(v=>!v)}>{sent?"Marked sent ✓ · Undo":"Mark outreach sent"}</button>
          <p className="disclaimer">Demo-only local state. Nothing is transmitted or compliance-approved.</p>
        </div>}
      </div>
    </section>
    <section className="truth"><p className="eyebrow">WHY THIS, WHY NOW</p><div><article><b>19,061</b><span>small-college athletes doing commercial NIL deals in 2025–26, per the source report</span></article><article><b>$60</b><span>reported median college NIL deal—small, specific asks matter</span></article><article><b>0</b><span>monthly searches for core pitch keywords; outbound distribution is the test</span></article></div></section>
    <footer><b>SponsorSprint</b><p>{demo.disclaimer}</p><a href="https://www.ideabrowser.com/hub/ideas/today">Source idea ↗</a></footer>
  </main>
}
