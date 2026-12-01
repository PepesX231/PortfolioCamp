import fs from 'node:fs';
import path from 'node:path';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { TRACKS, getTrack, EVENT } from '../../../lib/tracks';
import { FOOTER_HTML } from '../../../lib/footer';

// Both track pages share one page shell: the original full landing page (all sections), ported so
// each track can be adjusted from here. Markup lives in lib/legacy-body.html, styles in ./legacy.css,
// ./hero-main.css and ./sections.css, behaviour in public/legacy-page.js. What differs per track
// (hero eyebrow and the highlight cards) is defined below.
// Read per render (not at import time) so edits to the HTML show up in `npm run dev` without a restart.
const readLegacyBody = () => fs.readFileSync(path.join(process.cwd(), 'lib', 'legacy-body.html'), 'utf8');

// ---------- highlight card pieces (images reused from the earlier versions of the page) ----------
const img = (src, pos) => `<img src="${src}" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}>`;
const imgContain = (src) => `<img class="contain" src="${src}" alt="" loading="lazy">`;
const PLACEHOLDER = (label = 'รอภาพ') => `<div class="ph" role="img" aria-label="${label}"><span>${label}</span></div>`;
const FAN = `<div class="fan"><img src="/img/dek/dek69-1.jpg" alt="" loading="lazy"><img src="/img/dek/dek69-13.jpg" alt="" loading="lazy"><img src="/img/dek/dek69-6.jpg" alt="" loading="lazy"></div>`;

const card = (title, text, media, badge = '') =>
  `<article class="benefit"><div class="body"><h3>${title}</h3><p>${text}</p></div><div class="media">${media}</div>${badge ? `<span class="badge">${badge}</span>` : ''}</article>`;

// Shared by both tracks
const SENIORS = card('รุ่นพี่มหาลัย', 'คุยกับน้องทุกคืน', FAN);
const HAMSVILLAGE = card('เรียนเหมือนเล่นเกม', 'ในหมู่บ้านออนไลน์ HamsVillage', img('/img/hv-2-opt.webp', '40% 40%'));

const HIGHLIGHTS = {
  portfolio: [
    card('พอร์ต 1 เล่ม', 'พร้อมยื่น TCAS รอบ 1', imgContain('/img/tcas70.png')),
    card('เปิด Portfolio รุ่นพี่', 'ดูพอร์ตจริงว่ารุ่นพี่เลือกผลงานและเล่าเรื่องยังไง', img('/img/portfolio-examples/ex-5.webp', '50% 30%')),
    SENIORS,
    HAMSVILLAGE,
    card('บูธโชว์ผลงาน', 'วันสุดท้ายของค่าย', img('/img/booth.webp', '50% 40%')),
  ],
  project: [
    // title uses an explicit <br> so it breaks between words instead of mid-phrase
    card('คิดและออกแบบ<br>ไอเดียเกม', 'เริ่มจากสิ่งที่ชอบ แล้วออกแบบเป็นเกมของตัวเอง', img('/img/heart.jpg'), 'ผลงานจริง'),
    card('วางแผนการ<br>ทำผลงาน', 'แตกงานเป็นขั้นตอนเล็กๆ ที่ทำได้จริง', img('/img/project-examples/ideas-board.webp', '40% 50%')),
    card('ฝึกนำเสนอไอเดีย', 'เล่าให้คนฟังเข้าใจและอยากรู้ต่อ', img('/img/project-examples/pitch-stage.webp', '50% 60%')),
    SENIORS,
    HAMSVILLAGE,
  ],
};

const EYEBROW = { portfolio: 'Portfolio Track', project: 'Project Track' };

// Portfolio Track hero: a gallery of real portfolio covers instead of the game clip.
const GALLERY = [1, 2, 3, 4]
  .map((n) => `<figure><img src="/img/portfolio-examples/ex-${n}.webp" alt="ตัวอย่างพอร์ตจริงของรุ่นพี่ ใบที่ ${n}" decoding="async"${n > 2 ? ' loading="lazy"' : ''}></figure>`)
  .join('');

const portfolioHero = () => `<section class="hero hero-main hero-gallery" id="hero" aria-labelledby="hero-title">
<p class="hm-eye">${EYEBROW.portfolio}</p>
<h1 id="hero-title" class="hm-title"><span>ทำพอร์ต</span> <span class="g blue">ใน 3 วัน</span></h1>
<div class="hm-gallery">${GALLERY}</div>
<p class="hm-note">ตัวอย่างพอร์ตจริงของรุ่นพี่</p>
<div class="hm-cta"><span>฿190<small>4–6 ธันวาคม 2569 · ออนไลน์ผ่าน Discord</small></span><a class="hm-btn" data-pct-register="" data-register-source="hero" href="https://www.hamsterhub.co/portcamp">สมัคร</a></div>
</section>`;

const heroFor = (slug) => slug === 'portfolio' ? portfolioHero() : `<section class="hero hero-main" id="hero" aria-labelledby="hero-title">
<p class="hm-eye">${EYEBROW[slug]}</p>
<h1 id="hero-title" class="hm-title"><span>สร้างผลงานที่น้องมั่นใจ</span><span class="g">ในรอบพอร์ต</span></h1>
<div class="hm-media"><video poster="/img/command-select-opt.webp" autoplay muted loop playsinline preload="none" aria-label="คลิปเกม COMMAND SELECT ผลงานจริงของน้องใน Hamster Hub"></video><span class="hm-src">ผลงานจริง: COMMAND SELECT</span><div class="hm-cta"><span>฿190<small>4–6 ธันวาคม 2569 · ออนไลน์ผ่าน Discord</small></span><a class="hm-btn" data-pct-register="" data-register-source="hero" href="https://www.hamsterhub.co/portcamp">สมัคร</a></div></div>
</section>`;

function buildBody(slug) {
  const cards = HIGHLIGHTS[slug];
  return readLegacyBody()
    .replace(/<section class="hero" id="hero"[\s\S]*?<\/section>/, () => heroFor(slug))
    .replace(
      /(<div class="gal store" id="bstore"[^>]*>)[\s\S]*?(<\/div><div class="hl-pager")/,
      (_, open, close) => `${open.replace(/aria-label="[^"]*"/, `aria-label="ไฮไลท์ ${cards.length} รายการ"`)}\n${cards.join('\n')}\n${close}`,
    )
    .replace(/<footer class="footer">[\s\S]*?<\/footer>/, () => FOOTER_HTML)
    .replace(/(data-register-source="nav"[^>]*>)สมัคร(<\/a>)/, '$1สมัครเข้าร่วมกิจกรรม$2')
    // Both tracks: nav is hidden at the very top (legacy-page.js reveals it on scroll) and a back chip
    // to the track chooser is shown instead.
    .replace('<header class="site-header">', '<header class="site-header nav-hidden">');
}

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

  return (
    <>
      <div data-track-page={t.slug} dangerouslySetInnerHTML={{ __html: buildBody(t.slug) }} />
      <Script src="/legacy-page.js" strategy="afterInteractive" />
    </>
  );
}
