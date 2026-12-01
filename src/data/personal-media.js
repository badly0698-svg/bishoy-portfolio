// Centralized Personal Behind-the-Scenes Media Registry (assets/personal/)
// Empty folders (design/, team/) are automatically hidden until actual media is added.
export const PERSONAL_BTS_CATEGORIES = [
  { id: 'all', label: { en: 'All Behind-the-Scenes', ar: 'كل الكواليس' } },
  { id: 'behind-scenes', label: { en: 'Creative Set', ar: 'كواليس الإنتاج' } },
  { id: 'shooting', label: { en: 'On-Set Shooting', ar: 'أثناء التصوير' } },
  { id: 'editing', label: { en: 'Editing Suite', ar: 'غرفة المونتاج' } },
  // 'design' and 'team' folders are currently empty and auto-hidden
];

export const PERSONAL_BTS_MEDIA = [
  {
    id: 'bts-main-01',
    folder: 'behind-scenes',
    type: 'image',
    src: 'assets/personal/behind-scenes/WhatsApp Image 2026-12-01 at 9.21.59 PM.jpeg',
    title: { en: 'Creative Production Behind The Scenes', ar: 'من كواليس الإنتاج الإبداعي' },
    caption: {
      en: 'On-location creative direction and production preparation.',
      ar: 'لحظة تحضير وتنفيذ من كواليس الإنتاج الإبداعي.',
    },
    tag: { en: 'BEHIND SCENES', ar: 'كواليس الإبداع' },
    order: 1,
    visible: true,
  },
  {
    id: 'bts-shoot-01',
    folder: 'shooting',
    type: 'image',
    src: 'assets/personal/shooting/WhatsApp Image 2026-12-01 at 9.21.59 PM (1).jpeg',
    title: { en: 'On-Set Camera & Framing', ar: 'ضبط الكاميرا والكادر في الموقع' },
    caption: {
      en: 'Framing and composition setup during live shooting.',
      ar: 'تجهيز الزوايا والكادر أثناء التصوير الميداني.',
    },
    tag: { en: 'SHOOTING', ar: 'التصوير' },
    order: 2,
    visible: true,
  },
  {
    id: 'bts-shoot-02',
    folder: 'shooting',
    type: 'image',
    src: 'assets/personal/shooting/WhatsApp Image 2026-12-01 at 9.22.07 PM.jpeg',
    title: { en: 'Production Lighting & Angle Check', ar: 'مراجعة الإضاءة وزوايا التصوير' },
    caption: {
      en: 'Capturing dynamic commercial angles on set.',
      ar: 'التقاط زوايا إعلانية ديناميكية أثناء الجلسة.',
    },
    tag: { en: 'SHOOTING', ar: 'التصوير' },
    order: 3,
    visible: true,
  },
  {
    id: 'bts-shoot-03',
    folder: 'shooting',
    type: 'image',
    src: 'assets/personal/shooting/WhatsApp Image 2026-12-01 at 9.22.07 PM (1).jpeg',
    title: { en: 'Live Shoot Execution', ar: 'تنفيذ جلسة التصوير' },
    caption: {
      en: 'Hands-on photography and videography session.',
      ar: 'من كواليس التصوير الفوتوغرافي والفيديو.',
    },
    tag: { en: 'SHOOTING', ar: 'التصوير' },
    order: 4,
    visible: true,
  },
  {
    id: 'bts-edit-01',
    folder: 'editing',
    type: 'image',
    src: 'assets/personal/editing/WhatsApp Image 2026-12-01 at 9.21.58 PM.jpeg',
    title: { en: 'Editing Workstation & Post-Production', ar: 'محطة المونتاج وما بعد الإنتاج' },
    caption: {
      en: 'Behind the editing desk: timeline assembly, pacing, and visual polish.',
      ar: 'من مكتب المونتاج: تجميع اللقطات وضبط الإيقاع والمعالجة البصرية.',
    },
    tag: { en: 'EDITING', ar: 'المونتاج' },
    order: 5,
    visible: true,
  },
];
