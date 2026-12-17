import Link from "next/link";
import { notFound } from "next/navigation";
import { CONFIG } from "@/config";

export function generateStaticParams() {
  return CONFIG.SPEAKERS.map((s) => ({ slug: s.slug }));
}

export default async function SpeakerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = CONFIG.SPEAKERS.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <main className="bio wrap">
      <Link href="/#speakers" className="btn ghost">← All speakers</Link>
      <p className="eyebrow">Speaker · {s.topic}</p>
      <h1 className="grad1">{s.name}</h1>
      {s.photo && <img src={s.photo} alt={s.name} className="art" />}
      <p>{s.bio}</p>
      <p>For further enquiries, send a mail to <a href={`mailto:${CONFIG.EMAIL}`}>{CONFIG.EMAIL}</a>.</p>
    </main>
  );
}
