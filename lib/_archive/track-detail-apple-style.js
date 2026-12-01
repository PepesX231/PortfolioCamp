import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TRACKS, getTrack, REGISTER_URL, EVENT } from '../../../lib/tracks';

export const dynamicParams = false;
export function generateStaticParams() {
  return TRACKS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const t = getTrack((await params).slug);
  return t ? { title: `${t.tag} | ${EVENT.name}`, description: t.lead } : {};
}

export default async function TrackPage({ params }) {
  const t = getTrack((await params).slug);
  if (!t) notFound();
  const other = TRACKS.find((x) => x.slug !== t.slug);

  return (
    <>
      <header className="nav">
        <Link href="/" className="brand">Hamster Hub</Link>
        <a className="pill" href={REGISTER_URL}>สมัคร</a>
      </header>
      <main className={`detail ${t.slug}`}>
        <section className="hook">
          <p className="eyebrow">{t.tag}</p>
          <h1>{t.name}</h1>
          <p className="sub">{t.lead}</p>
          <div className="actions">
            <a className="btn" href={REGISTER_URL}>สมัครเข้าร่วมกิจกรรม</a>
            <Link className="link" href="/#tracks">เทียบกับอีก Track ›</Link>
          </div>
          <figure className="media wide">
            <img src={t.image} alt={t.imageAlt} />
            <figcaption>{t.imageCaption}</figcaption>
          </figure>
        </section>

        <section className="items">
          <h2>สิ่งที่จะได้ทำ</h2>
          <ul>
            {t.skills.map((s) => (
              <li key={s.text}>
                <strong>{s.text}</strong>
                <span className="body">{s.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="outcome">
          <p className="spec-label">สิ่งที่ได้กลับไป</p>
          <p className="big">{t.deliverables}</p>
          <p className="facts">{EVENT.dates} · {EVENT.place}</p>
          <div className="actions center">
            <a className="btn" href={REGISTER_URL}>สมัครเข้าร่วมกิจกรรม</a>
            <Link className="link" href={`/track/${other.slug}/`}>ดู {other.tag} ›</Link>
          </div>
        </section>
      </main>
    </>
  );
}
