import { TRACKS, EVENT, REGISTER_URL } from '../../lib/tracks';

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="/" className="brand">
          <img src="/img/hamsterhub-logo.png" alt="" width="32" height="28" />
          <span>Hamster Hub</span>
        </a>
      </header>
      <main>
        <section className="hero-light">
          <div className="hook wide">
            <p className="eyebrow">{EVENT.name}</p>
            <h1><span className="nowrap">เตรียมตัวเข้ารอบพอร์ต</span> <span className="nowrap">ใน 3 วัน</span></h1>
            <p className="sub">
              ค่ายสำหรับน้องที่จะยื่นรอบพอร์ต{' '}
              <span className="nowrap">เลือกออกแบบผลงานของตัวเอง</span>{' '}
              <span className="nowrap">หรือทำพอร์ตจากผลงานที่มีให้โดดเด่น</span>
            </p>
            <p className="facts">{EVENT.dates} · {EVENT.place}</p>
            <div className="cta-pill">
              <span className="cta-info">
                <b>฿190</b>
              </span>
              <a className="btn" href={REGISTER_URL} data-pct-register="" data-register-source="home-hero">สมัคร</a>
            </div>
          </div>
        </section>

        <div className="dark-band">
        <section className="compare" id="tracks" aria-label="เปรียบเทียบ Track">
          {TRACKS.map((t) => (
            <article className={`card ${t.slug}`} key={t.slug}>
              <p className="tag">{t.tag}</p>
              <h2>{t.name}</h2>
              <p className="tagline">{t.tagline}</p>
              <div className="actions">
                <a className="btn" href={`/track/${t.slug}/`}>ดูรายละเอียด</a>
                <a className="link" href={REGISTER_URL} data-pct-register="" data-register-source={`home-${t.slug}`}>สมัคร ›</a>
              </div>
              <figure className={t.imageContain ? 'media contain' : 'media'}>
                <img src={t.image} alt={t.imageAlt} loading="lazy" />
                <figcaption>{t.imageCaption}</figcaption>
              </figure>
              <div className="specs">
                <p className="spec-label">สิ่งที่จะได้ทำ</p>
                <ul>
                  {t.skills.map((s) => (
                    <li key={s.text}>
                      <strong>{s.text}</strong>
                      <small>{s.detail}</small>
                    </li>
                  ))}
                </ul>
                <p className="spec-label">สิ่งที่ได้กลับไป</p>
                <p className="big">{t.output}</p>
                <p className="note">{t.outputNote}</p>
                <div className="actions end">
                  <a className="btn" href={`/track/${t.slug}/`}>ดูรายละเอียด</a>
                </div>
              </div>
            </article>
          ))}
        </section>
        </div>
      </main>
    </>
  );
}
