// EP06: THE AI PLAYGROUND — Centralized AI Creative Production & Experiments
// Visualizes: IDEA -> PROMPT -> GENERATION -> REFINEMENT -> FINAL RESULT
// Illustrative/experimental demonstrations are clearly labeled and never claimed as commercial client campaigns.
export const AI_CATEGORIES = [
  { id: 'all', label: { en: 'All AI Labs', ar: 'كل التجارب' } },
  { id: 'ai-image', label: { en: 'AI Ad Images', ar: 'صور إعلانية AI' } },
  { id: 'ai-product', label: { en: 'AI Product Concepts', ar: 'مفاهيم منتجات AI' } },
  { id: 'ai-video', label: { en: 'AI Commercial Video', ar: 'فيديو إعلاني AI' } },
  { id: 'ai-motion', label: { en: 'AI Motion Graphics', ar: 'موشن جرافيك AI' } },
  { id: 'prompt-eng', label: { en: 'Prompt Engineering', ar: 'هندسة الأوامر' } },
  { id: 'img-transform', label: { en: 'Image Transformation', ar: 'تحويل الصور' } },
];

export const AI_WORKFLOW_STEPS = [
  { id: 'idea', step: '01', label: { en: 'IDEA', ar: 'الفكرة' } },
  { id: 'prompt', step: '02', label: { en: 'PROMPT', ar: 'الأمر الهندسي' } },
  { id: 'generation', step: '03', label: { en: 'GENERATION', ar: 'التوليد' } },
  { id: 'refinement', step: '04', label: { en: 'REFINEMENT', ar: 'المعالجة' } },
  { id: 'final', step: '05', label: { en: 'FINAL RESULT', ar: 'النتيجة النهائية' } },
];

export const AI_PROJECTS = [
  {
    id: 'ai-lab-01',
    title: { en: 'AI Product Staging Concept [Demo 01]', ar: 'تصور منتج بالذكاء الاصطناعي [تجربة 01]' },
    brandId: 'personal',
    category: 'ai-product',
    isExperimental: true,
    coverImage: 'assets/images/system-mockup-placeholder.svg',
    mediaPaths: ['assets/images/system-mockup-placeholder.svg'],
    beforeSrc: '', // Optional raw product photo for before/after slider
    afterSrc: '',  // Optional AI-staged final image
    description: {
      en: 'Illustrative AI playground concept demonstrating studio product staging from rough sketch to retouched ad visual.',
      ar: 'تجربة إبداعية توضيحية لتحويل فكرة منتج بسيطة إلى إعلان بصري متكامل بالذكاء الاصطناعي.',
    },
    promptSnippet: 'Commercial studio product photography, dramatic rim lighting, floating water droplets, electric lime accent reflection, 85mm lens, ultra-sharp textures --ar 4:5',
    stages: {
      idea: { en: 'Place a minimalist product in an energetic, high-contrast studio environment.', ar: 'وضع المنتج في بيئة استوديو ديناميكية عالية التباين.' },
      prompt: { en: 'Structured lighting, lens focal length, material texture, and color palette tokens.', ar: 'صياغة أوامر الإضاءة، البعد البؤري، خامات السطح، ولوحة الألوان.' },
      generation: { en: 'Generate multiple composition seeds and select the strongest silhouette.', ar: 'توليد عدة بدائل تكوينية واختيار أقوى زاوية بصرية.' },
      refinement: { en: 'Photoshop compositing, real label placement, color grading, and typography lockup.', ar: 'دمج المنتج الحقيقي، معالجة الإضاءة في فوتوشوب، وإضافة التايبوجرافي.' },
      final: { en: 'Campaign-ready key visual prepared for Meta & Instagram ad testing.', ar: 'تصميم نهائي جاهز لاختبارات الحملات الإعلانية.' },
    },
    order: 1,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'ai-lab-02',
    title: { en: 'AI Surreal Ad Key Visual [Demo 02]', ar: 'بوستر إعلاني سريالي بالذكاء الاصطناعي [تجربة 02]' },
    brandId: 'personal',
    category: 'ai-image',
    isExperimental: true,
    coverImage: 'assets/images/gallery-frame-placeholder.svg',
    mediaPaths: ['assets/images/gallery-frame-placeholder.svg'],
    beforeSrc: '',
    afterSrc: '',
    description: {
      en: 'Experimental AI advertising visual exploring oversized scale, bold color contrast, and scroll-stopping hooks.',
      ar: 'تجربة إعلانية بالذكاء الاصطناعي تعتمد على التكوين السريالي والتباين اللوني لجذب الانتباه.',
    },
    promptSnippet: 'Surreal advertising key visual, giant minimalist object in urban street, crisp daylight shadows, editorial magazine aesthetic, bold contrast',
    stages: {
      idea: { en: 'Turn an everyday product into a larger-than-life architectural landmark.', ar: 'تحويل منتج يومي إلى معلم بصري ضخم يخطف العين.' },
      prompt: { en: 'Define camera angle, sunlight direction, and realistic surface imperfections.', ar: 'تحديد زاوية الكاميرا واتجاه الشمس والتفاصيل الواقعية.' },
      generation: { en: 'Iterate environment scale and perspective alignment.', ar: 'تجربة نسب الحجم وضبط المنظور.' },
      refinement: { en: 'Clean up artifacts, match shadows, and add bold headline typography.', ar: 'تنظيف التفاصيل، مطابقة الظلال، وإضافة العنوان الإعلاني.' },
      final: { en: 'High-impact social poster concept ready for creative review.', ar: 'مفهوم بوستر إعلاني عالي التأثير.' },
    },
    order: 2,
    featured: true,
    visible: true,
    isPlaceholder: true,
  },
  {
    id: 'ai-lab-03',
    title: { en: 'AI Hybrid Commercial Video [Demo 03]', ar: 'فيديو إعلاني هجين AI [تجربة 03]' },
    brandId: 'personal',
    category: 'ai-video',
    isExperimental: true,
    coverImage: 'assets/images/episode1-frame.svg',
    mediaPaths: ['assets/images/episode1-frame.svg'],
    beforeSrc: '',
    afterSrc: '',
    description: {
      en: 'Illustrative hybrid workflow combining AI-generated motion shots with Premiere Pro pacing and sound design.',
      ar: 'تجربة دمج مشاهد الفيديو المولدة بالذكاء الاصطناعي مع المونتاج وهندسة الصوت.',
    },
    promptSnippet: 'Slow-motion cinematic push-in, neon purple and lime studio haze, dynamic particle trails, 24fps film grain',
    stages: {
      idea: { en: 'Create a 3-second impossible camera move as a high-retention video hook.', ar: 'تصميم حركة كاميرا مستحيلة في أول 3 ثوانٍ كـ Hook للفيديو.' },
      prompt: { en: 'Specify camera motion vector, lighting mood, and frame rate.', ar: 'تحديد حركة الكاميرا ومزاج الإضاءة ومعدل الإطارات.' },
      generation: { en: 'Generate base motion clips and upscale frame consistency.', ar: 'توليد اللقطات المتحركة وتحسين ثبات الإطارات.' },
      refinement: { en: 'Cut to beat, layer riser SFX, and grade alongside real footage.', ar: 'القص على الإيقاع، إضافة مؤثرات الصوت، وتوحيد الألوان.' },
      final: { en: 'Seamless hybrid Reel ready for social distribution.', ar: 'ريلز هجين متكامل جاهز للنشر.' },
    },
    order: 3,
    featured: false,
    visible: true,
    isPlaceholder: true,
  },
];
