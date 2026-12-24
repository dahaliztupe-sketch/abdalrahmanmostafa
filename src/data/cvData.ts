/**
 * Content for the /cv page.
 *
 * Every line here is a fact that is already published elsewhere on the site:
 * the academic record, the learning tracks, the projects and their labels, the
 * contact channels. Nothing is added that he has not stated, and the levels
 * ("practiced", "learning", "AI-assisted") are the same words the About page uses.
 *
 * No phone number: it is not published anywhere, and he can add one later.
 *
 * Kept short on purpose: this is a one-page CV. Each project carries the
 * AI-assisted disclosure in its subtitle so the honesty survives the trim.
 */

export interface CvEntry {
  title: string;
  subtitle?: string;
  period?: string;
  points?: string[];
}

export interface CvSkillGroup {
  label: string;
  items: { name: string; level: string }[];
}

export interface CvLink {
  label: string;
  value: string;
  href: string;
}

export interface CvContent {
  name: string;
  headline: string;
  location: string;
  summary: string;
  educationHeading: string;
  education: CvEntry[];
  courseworkHeading: string;
  studyHeading: string;
  study: CvEntry[];
  projectsHeading: string;
  projects: CvEntry[];
  skillsHeading: string;
  skills: CvSkillGroup[];
  practicalHeading: string;
  practical: string[];
  linksHeading: string;
  links: CvLink[];
  honestyNote: string;
  printLabel: string;
}

export const CV_CONTENT: Record<'en' | 'ar', CvContent> = {
  en: {
    name: 'Abdalrahman Mostafa',
    headline: 'Intelligent Computing / Computer Science student, first year',
    location: 'Cairo, Egypt',
    summary:
      'First-year Intelligent Computing student at Al-Azhar University in Cairo, self-learning programming since around age 12. Building a foundation in C++ and algorithms, learning Python alongside coursework, and shipping small projects that I direct and review myself. Looking for an internship, freelance work, or a collaboration in AI or software.',
    educationHeading: 'Education',
    education: [
      {
        title: 'BSc, Intelligent Computing / Computer Science',
        subtitle: 'Faculty of Science, Al-Azhar University, Cairo, Egypt',
        period: 'First year, first semester (current)',
      },
    ],
    courseworkHeading: 'Current coursework',
    studyHeading: 'Independent study',
    study: [
      {
        title: 'Harvard CS50x',
        subtitle: 'Independent, self-paced study, not certified',
        period: 'In progress, Week 3',
      },
      {
        title: 'Elzero Web School: C++ Programming Fundamentals',
        subtitle: 'Self-paced online track, not an institutional certificate',
        period: 'Completed track',
      },
    ],
    projectsHeading: 'Projects',
    projects: [
      {
        title: 'Neural Atlas',
        subtitle: 'Personal bilingual portfolio platform · built with AI tools under my direction',
        points: [
          'React, TypeScript, Tailwind, Firebase and Three.js, with content managed from an admin panel. Live and in development.',
        ],
      },
      {
        title: 'Kalmeron-Two',
        subtitle: 'Experimental platform for Arabic-speaking founders · AI-assisted',
        points: ['Live experiment: chat and sign-in work; payments are not enabled, and development is currently paused.'],
      },
      {
        title: 'WANASBRAND',
        subtitle: 'Completed Arabic online store · AI-assisted, finished by me',
        points: [
          'Collections, product pages, cart and cash-on-delivery checkout; started in Google AI Studio, then fixed, hardened and finished by me. Offered for exclusive sale as a whole; the public demo uses fictional data.',
        ],
      },
      {
        title: 'Free Work',
        subtitle: 'Arabic daily-work tool for a contractor · AI-assisted',
        points: [
          'Publishing available places, worker applications, per-site attendance and shift records, role-based accounts, and a printable monthly page. Built and demoed on made-up data; not yet used with real workers.',
        ],
      },
      {
        title: 'C++ learning and problem solving',
        subtitle: 'Structured personal practice',
        points: [
          'Moving from language fundamentals toward data structures and algorithmic decomposition.',
          'No public repository; the practice is kept locally.',
        ],
      },
      ],
    skillsHeading: 'Skills, at their real level',
    skills: [
      {
        label: 'Programming',
        items: [
          { name: 'C++', level: 'Practiced' },
          { name: 'Programming fundamentals', level: 'Practiced' },
          { name: 'Python', level: 'Learning now' },
          { name: 'Algorithms and problem solving', level: 'Developing' },
        ],
      },
      {
        label: 'Building software',
        items: [
          { name: 'TypeScript and React', level: 'Directing and reviewing AI-written code' },
          { name: 'Firebase and Firestore', level: 'Working knowledge, my own projects' },
          { name: 'Git, GitHub and Three.js', level: 'Working knowledge, used in Neural Atlas' },
        ],
      },
    ],
    practicalHeading: 'Practical experience',
    practical: ['Organising operational records and data in Microsoft Excel.'],
    linksHeading: 'Links',
    links: [
      { label: 'Portfolio', value: 'abdalrahman-neural-atlas.pages.dev', href: '/' },
      { label: 'GitHub', value: 'github.com/dahaliztupe-sketch', href: 'https://github.com/dahaliztupe-sketch' },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/abdalrahmanmostafa',
        href: 'https://www.linkedin.com/in/abdalrahmanmostafa',
      },
      { label: 'X', value: 'x.com/abdalrahman_mst', href: 'https://x.com/abdalrahman_mst' },
      { label: 'dev.to', value: 'dev.to/abdalrahman_mst', href: 'https://dev.to/abdalrahman_mst' },
      { label: 'Email', value: 'abdalrahman32008@gmail.com', href: 'mailto:abdalrahman32008@gmail.com' },
    ],
    honestyNote:
      'Labels are literal: in progress means not finished, practice means no real users, and AI-assisted means the code started with AI tools and I directed, reviewed and fixed it.',
    printLabel: 'Print or save as PDF',
  },
  ar: {
    name: 'عبدالرحمن مصطفى',
    headline: 'طالب الحوسبة الذكية / علوم الحاسب، السنة الأولى',
    location: 'القاهرة، مصر',
    summary:
      'طالب في السنة الأولى بالحوسبة الذكية بكلية العلوم، جامعة الأزهر بالقاهرة، وأتعلم البرمجة بنفسي منذ نحو سن الثانية عشرة. أبني أساسًا في ++C والخوارزميات، وأتعلم Python بجانب الدراسة، وأنفذ مشاريع صغيرة أديرها وأراجعها بنفسي. أبحث عن تدريب أو عمل حر أو تعاون في الذكاء الاصطناعي أو البرمجيات.',
    educationHeading: 'التعليم',
    education: [
      {
        title: 'بكالوريوس الحوسبة الذكية / علوم الحاسب',
        subtitle: 'كلية العلوم، جامعة الأزهر، القاهرة، مصر',
        period: 'السنة الأولى، الفصل الدراسي الأول (حاليًا)',
      },
    ],
    courseworkHeading: 'المقررات الحالية',
    studyHeading: 'دراسة مستقلة',
    study: [
      {
        title: 'Harvard CS50x',
        subtitle: 'دراسة مستقلة ذاتية الوتيرة، بلا شهادة',
        period: 'قيد التقدم، الأسبوع الثالث',
      },
      {
        title: 'مدرسة الزيرو: أساسيات البرمجة بلغة ++C',
        subtitle: 'مسار ذاتي الوتيرة، وليس شهادة من جهة تعليمية',
        period: 'مسار مكتمل',
      },
    ],
    projectsHeading: 'المشاريع',
    projects: [
      {
        title: 'أطلس الشبكات العصبية — Neural Atlas',
        subtitle: 'منصتي الشخصية ثنائية اللغة · بُني بأدوات ذكاء اصطناعي تحت إدارتي',
        points: [
          'React وTypeScript وTailwind وFirebase وThree.js، والمحتوى يُدار من لوحة تحكم. منشور وقيد التطوير.',
        ],
      },
      {
        title: 'كلميرون — Kalmeron-Two',
        subtitle: 'منصة تجريبية للمؤسسين الناطقين بالعربية · بمساعدة الذكاء الاصطناعي',
        points: ['تجربة حية: المحادثة وتسجيل الدخول يعملان؛ المدفوعات غير مفعّلة، والتطوير متوقف حاليًا.'],
      },
      {
        title: 'واناس براند — WANASBRAND',
        subtitle: 'متجر إلكتروني عربي مكتمل · بمساعدة الذكاء الاصطناعي، وأنهيته بنفسي',
        points: [
          'مجموعات وصفحات منتجات وسلة وإتمام طلب بالدفع عند الاستلام؛ بدأ في Google AI Studio ثم أصلحته وقوّيته وأنهيته. معروض للبيع الحصري كاملًا، والعرض العام ببيانات وهمية.',
        ],
      },
      {
        title: 'فري وورك — Free Work',
        subtitle: 'أداة عربية للعمل اليومي لمقاول · بمساعدة الذكاء الاصطناعي',
        points: [
          'نشر الأماكن المتاحة، وتقديم العمال، وسجلات حضور وورديات لكل موقع، وحسابات بحسب الدور، وصفحة شهرية للطباعة. مبنية ومعروضة ببيانات وهمية؛ لم تُستخدم بعد مع عمال حقيقيين.',
        ],
      },
      {
        title: 'تعلّم ++C وحل المشكلات',
        subtitle: 'تدريب شخصي منظم',
        points: [
          'الانتقال من أساسيات اللغة نحو هياكل البيانات والتفكيك الخوارزمي.',
          'لا يوجد مستودع عام؛ التدريب محفوظ لديّ.',
        ],
      },
      ],
    skillsHeading: 'المهارات بمستواها الحقيقي',
    skills: [
      {
        label: 'البرمجة',
        items: [
          { name: '++C', level: 'مُتدرَّب عليها' },
          { name: 'أساسيات البرمجة', level: 'مُتدرَّب عليها' },
          { name: 'Python', level: 'أتعلمها الآن' },
          { name: 'الخوارزميات وحل المشكلات', level: 'قيد التطوير' },
        ],
      },
      {
        label: 'بناء البرمجيات',
        items: [
          { name: 'TypeScript وReact', level: 'إدارة ومراجعة كود كتبه الذكاء الاصطناعي' },
          { name: 'Firebase وFirestore', level: 'معرفة عملية من مشاريعي' },
          { name: 'Git وGitHub وThree.js', level: 'معرفة عملية، مستخدمة في أطلس' },
        ],
      },
    ],
    practicalHeading: 'خبرة عملية',
    practical: ['تنظيم السجلات التشغيلية والبيانات في Microsoft Excel.'],
    linksHeading: 'الروابط',
    links: [
      { label: 'الموقع', value: 'abdalrahman-neural-atlas.pages.dev', href: '/' },
      { label: 'GitHub', value: 'github.com/dahaliztupe-sketch', href: 'https://github.com/dahaliztupe-sketch' },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/abdalrahmanmostafa',
        href: 'https://www.linkedin.com/in/abdalrahmanmostafa',
      },
      { label: 'X', value: 'x.com/abdalrahman_mst', href: 'https://x.com/abdalrahman_mst' },
      { label: 'dev.to', value: 'dev.to/abdalrahman_mst', href: 'https://dev.to/abdalrahman_mst' },
      { label: 'البريد', value: 'abdalrahman32008@gmail.com', href: 'mailto:abdalrahman32008@gmail.com' },
    ],
    honestyNote:
      'الوصف حرفي: «قيد التقدم» تعني لم تكتمل، و«تدريب» تعني بلا مستخدمين حقيقيين، و«بمساعدة الذكاء الاصطناعي» تعني أن الكود بدأ بأدوات ذكاء اصطناعي وأنا أدرته وراجعته وأصلحته.',
    printLabel: 'طباعة أو حفظ PDF',
  },
};
