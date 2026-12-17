"use client";
import { useEffect, useState } from "react";
import Intro from "@/components/Intro";
import Site from "@/components/Site";

export default function Home() {
  // No storage: the intro plays on every load. Skip only affects this visit.
  const [done, setDone] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("lock", !done);
  }, [done]);
  return (
    <>
      {!done && <Intro onDone={() => setDone(true)} />}
      <Site />
    </>
  );
}
