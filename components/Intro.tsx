"use client";
import { useEffect, useState } from "react";
import { CONFIG } from "@/config";
import { wait } from "@/lib/route";
import RockBreak from "./RockBreak";
import Streaks from "./Streaks";
import Journey from "./Journey";

type Phase = "rock" | "ready" | "journey" | "reveal";

export default function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("rock");
  const [motion, setMotion] = useState(false);
  const [bloom, setBloom] = useState(false);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(!still);
    wait(still ? 1500 : 3800).then(() => setPhase("ready"));
  }, []);

  useEffect(() => {
    if (phase !== "reveal") return;
    const t = setTimeout(onDone, 5000);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  async function toReveal() {
    setFlash(true); await wait(400);
    setPhase("reveal"); setFlash(false);
  }

  return (
    <>
      {motion && phase !== "reveal" && (
        <div className="journey">
          <Journey play={phase === "journey"} onBloom={() => setBloom(true)} onDone={toReveal} onFail={toReveal} />
          {phase === "journey" && !bloom && <div className="tint fill" />}
          {phase === "journey" && <Streaks />}
          {bloom && <div className="bloom" />}
        </div>
      )}
      {phase === "rock" && <RockBreak />}
      {phase === "ready" && (
        <div className="layer">
          <h2>Are you ready for Maximum Impact?</h2>
          <button className="btn caps" onClick={() => (motion ? setPhase("journey") : toReveal())}>Yes, I’m ready</button>
        </div>
      )}
      {phase === "reveal" && (
        <div className="layer light fade">
          <img src={CONFIG.VENUE_PHOTO} alt="The venue" className="venue" onError={(e) => (e.currentTarget.hidden = true)} />
          <h2>{CONFIG.VENUE}</h2>
          <p>{CONFIG.DATE_TEXT}</p>
          <button className="btn" onClick={onDone}>Enter the site</button>
        </div>
      )}
      <div className={`flash${flash ? " on" : ""}`} />
      <button className="skip" onClick={onDone}>Skip</button>
    </>
  );
}
