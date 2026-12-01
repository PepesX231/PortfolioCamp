export const REGISTER_URL = 'https://www.hamsterhub.co/portcamp';
export const EVENT = {
  name: 'Portfolio Camp for TCAS 1',
  dates: '4–6 ธันวาคม 2569',
  place: 'ออนไลน์ผ่าน Discord',
};
// Copy source: MAP's message of 2026-11-27 (Project Track is no longer "build a game").
export const TRACKS = [
  {
    slug: 'project',
    tag: 'Project Track',
    name: 'ยังไม่มีผลงาน',
    tagline: 'มาออกแบบผลงานของตัวเอง',
    image: '/img/project-game.png',
    imageAlt: 'ภาพผลงานนักเรียน',
    imageCaption: 'ผลงานจริง',
    skills: [
      { text: 'คิดไอเดียและคอนเซป', detail: 'หาสิ่งที่ชอบ แล้วตั้งคอนเซปที่เป็นตัวเรา' },
      { text: 'ออกแบบ ลงรายละเอียด', detail: 'เปลี่ยนไอเดียให้เป็นภาพที่ชัดเจน' },
      { text: 'วางแผนผลงาน', detail: 'แตกเป็นขั้นตอนเล็กๆ ที่ทำได้จริง' },
      { text: 'ฝึกนำเสนอไอเดีย', detail: 'เล่าให้คนฟังเข้าใจและอยากรู้ต่อ' },
    ],
    output: 'Game Document',
    outputNote: 'พร้อมแผนและการนำเสนอไอเดีย',
    lead: 'เริ่มจากศูนย์ แล้วออกแบบผลงานชิ้นแรกของตัวเอง',
    deliverables: 'ไอเดียโปรเจคของตัวเอง พร้อมแผนและการนำเสนอไอเดีย',
  },
  {
    slug: 'portfolio',
    tag: 'Portfolio Track',
    name: 'ต่อยอดผลงาน',
    tagline: 'ทำยังไงให้พอร์ตโดดเด่น',
    image: '/img/tcas70.png',
    imageAlt: 'โลโก้ TCAS70 mytcas.com',
    imageCaption: 'TCAS70',
    imageContain: true,
    skills: [
      { text: 'เขียน SOP', detail: 'เล่าเหตุผลที่อยากเรียน ด้วยเรื่องจริงของเรา' },
      { text: 'ออกแบบ Portfolio', detail: 'ทำพอร์ตให้น่าสนใจ อาจารย์อยากอ่าน' },
      { text: 'เขียนอธิบายผลงาน', detail: 'ไม่ใช่แค่บอกว่าทำอะไร แต่เล่าให้เห็นว่าคิดยังไง' },
      { text: 'ซ้อมนำเสนอ', detail: 'ซ้อมสัมภาษณ์ให้รอดและมั่นใจในห้องสัมภาษณ์' },
    ],
    output: 'พอร์ต 1 เล่ม',
    outputNote: 'พร้อมซ้อมนำเสนอผลงาน',
    lead: 'นำผลงานที่มีมาเขียนพอร์ต แล้วฝึกเล่าให้โดดเด่น',
    deliverables: 'พอร์ต 1 เล่ม พร้อมซ้อมนำเสนอผลงาน',
  },
];
export const getTrack = (slug) => TRACKS.find((t) => t.slug === slug);
