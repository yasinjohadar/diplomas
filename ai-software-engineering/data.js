/* ============================================================
   AI-Powered Software Engineering — Curriculum Data
   Stack: Laravel (Backend & Full-Stack) · React · Next.js · Flutter · Tauri · Docker
   Stage → Module → Unit → Lesson
   To add content: edit this file only. IDs are generated in script.js.
   Lesson format: ["English title", "العنوان العربي"]
============================================================ */

const PLATFORMS = {
  web:     { ar: "الويب",       en: "Web" },
  mobile:  { ar: "الموبايل",    en: "Mobile" },
  desktop: { ar: "سطح المكتب",  en: "Desktop" },
  devops:  { ar: "النشر",       en: "DevOps" }
};

const LEVELS = {
  beginner:     { ar: "مبتدئ",  en: "Beginner" },
  intermediate: { ar: "متوسط",  en: "Intermediate" },
  advanced:     { ar: "متقدم",  en: "Advanced" }
};

const STAGES = [
  {
    n: 1, icon: "server",
    ar: "الخلفية: Laravel و NestJS", en: "Backend: Laravel & NestJS",
    desc: "Laravel كخلفية رئيسية (PHP، قواعد البيانات، REST API، المصادقة، الاختبار)، ثم NestJS بـ TypeScript للخدمات الحديثة والفورية.",
    objectives: ["بناء خلفية Laravel منظمة وآمنة", "بناء خدمات NestJS بـ TypeScript", "تصميم REST API يخدم الويب والموبايل وسطح المكتب"],
    outcomes: ["واجهة API كاملة بمصادقة وصلاحيات", "خدمة NestJS فورية تكمّل Laravel", "معرفة متى نختار كل إطار"]
  },
  {
    n: 2, icon: "layout",
    ar: "الواجهة الأمامية: React و Next.js", en: "Frontend: React & Next.js",
    desc: "بناء واجهات تفاعلية بـ React، ثم مواقع سريعة وصديقة لمحركات البحث بـ Next.js مربوطة مع Laravel.",
    objectives: ["بناء واجهات React قابلة لإعادة الاستخدام", "استخدام Next.js للعرض من الخادم وتحسين SEO"],
    outcomes: ["تطبيق React يستهلك Laravel API", "موقع Next.js جاهز للنشر"]
  },
  {
    n: 3, icon: "layers",
    ar: "Laravel Full-Stack", en: "Full-Stack Laravel",
    desc: "تطبيق واحد متكامل يجمع Laravel و React عبر Inertia.js دون الحاجة لبناء API منفصل.",
    objectives: ["فهم متى نختار Full-Stack ومتى API + SPA", "بناء لوحة تحكم كاملة بـ Inertia و React"],
    outcomes: ["لوحة إدارة Full-Stack كاملة"]
  },
  {
    n: 4, icon: "app-window",
    ar: "الموبايل وسطح المكتب: Flutter و React Native و Tauri", en: "Mobile & Desktop: Flutter, React Native & Tauri",
    desc: "تطبيقات موبايل بـ Flutter و React Native، وتطبيق سطح مكتب بـ Tauri، وكلها متصلة بنفس خلفية Laravel.",
    objectives: ["بناء تطبيق Flutter منظم بمعمارية واضحة", "بناء تطبيق React Native بـ Expo استناداً إلى خبرة React", "بناء تطبيق Tauri خفيف مع React"],
    outcomes: ["تطبيق موبايل وتطبيق سطح مكتب متصلان بالخلفية"]
  },
  {
    n: 5, icon: "container",
    ar: "النشر بـ Docker", en: "Deployment with Docker",
    desc: "حاوية Laravel و Next.js وقواعد البيانات بـ Docker و Compose ونشرها على خادم حقيقي.",
    objectives: ["تشغيل المشروع بالكامل بأمر واحد", "النشر على خادم مع SSL ونشر آلي"],
    outcomes: ["مشروع منشور على الإنترنت بـ Docker"]
  },
  {
    n: 6, icon: "graduation-cap",
    ar: "مشروع التخرج", en: "Graduation Project",
    desc: "منتج واحد متكامل: خلفية Laravel و NestJS، لوحة إدارة، موقع Next.js، تطبيق موبايل بـ Flutter أو React Native، تطبيق Tauri، منشور بـ Docker.",
    objectives: ["تطبيق كل ما سبق في منتج حقيقي", "التخطيط والتسليم والعرض كفريق محترف"],
    outcomes: ["منتج متعدد المنصات منشور وموثّق", "ملف أعمال قوي لسوق العمل"]
  }
];

const MODULES = [
  /* ---------------- MODULE 01 — Laravel Backend ---------------- */
  {
    n: 1, stage: 1, level: "beginner", hours: 80, icon: "server",
    ar: "هندسة الخلفية بـ Laravel", en: "Backend Engineering with Laravel",
    platforms: ["web"],
    tech: ["PHP", "Laravel", "MySQL", "Pest"],
    desc: "من أساسيات PHP الحديثة إلى بناء خلفية Laravel احترافية: قواعد البيانات، REST API، المصادقة والصلاحيات، الطوابير، والاختبار.",
    objectives: ["كتابة PHP حديثة بأسلوب كائني التوجه", "بناء REST API منظم بـ Laravel", "تأمين الواجهات بالمصادقة والصلاحيات", "اختبار الميزات آلياً"],
    exercises: ["API لإدارة المهام مع مصادقة Sanctum", "نظام صلاحيات بالأدوار باستخدام Policies", "إرسال إشعارات بريدية عبر الطوابير"],
    outcomes: ["يبني خلفية Laravel جاهزة للإنتاج", "يصمم API يخدم أكثر من عميل"],
    ai: ["توليد الترحيلات والنماذج من وصف الجداول", "مراجعة الشيفرة لاكتشاف ثغرات الصلاحيات", "توليد اختبارات Pest للميزات"],
    prereq: [],
    units: [
      { ar: "أساسيات PHP الحديثة", en: "Modern PHP Essentials",
        practical: "بناء مجموعة أصناف PHP لإدارة متجر صغير باستخدام Composer و Namespaces.",
        ai: "طلب شرح الأخطاء من مساعد AI ومقارنة الحل المقترح بالحل اليدوي.",
        outcome: "يكتب PHP حديثة ومنظمة.",
        lessons: [["PHP 8 Syntax & Types", "صياغة PHP 8 والأنواع"], ["Functions & Arrays", "الدوال والمصفوفات"], ["OOP in PHP", "البرمجة كائنية التوجه في PHP"], ["Namespaces & Composer", "مساحات الأسماء و Composer"], ["Error Handling", "معالجة الأخطاء"]] },
      { ar: "أساسيات Laravel", en: "Laravel Fundamentals",
        practical: "إنشاء مشروع Laravel وبناء صفحات بسيطة بالتوجيه والمتحكمات والتحقق من المدخلات.",
        ai: "استخدام AI لشرح هيكل مشروع Laravel ودورة حياة الطلب.",
        outcome: "يفهم بنية Laravel ودورة الطلب.",
        lessons: [["Installation & Project Structure", "التثبيت وهيكل المشروع"], ["Routing", "التوجيه"], ["Controllers", "المتحكمات"], ["Requests & Validation", "الطلبات والتحقق"], ["Blade Basics", "أساسيات Blade"], ["Configuration & .env", "الإعدادات وملف .env"]] },
      { ar: "قواعد البيانات و Eloquent", en: "Database & Eloquent",
        practical: "تصميم قاعدة بيانات مدونة (مستخدمون، مقالات، تعليقات، وسوم) بالترحيلات والعلاقات والبيانات التجريبية.",
        ai: "توليد الترحيلات والمصانع من مخطط الجداول ثم مراجعتها.",
        outcome: "يدير البيانات بكفاءة مع Eloquent.",
        lessons: [["Migrations & Seeders", "الترحيلات والبذور"], ["Eloquent Models", "نماذج Eloquent"], ["Relationships", "العلاقات"], ["Query Builder & Scopes", "منشئ الاستعلامات والنطاقات"], ["Eager Loading & N+1", "التحميل المسبق ومشكلة N+1"], ["Factories", "المصانع Factories"]] },
      { ar: "بناء REST API", en: "Building REST APIs",
        practical: "بناء API كامل للمدونة مع Resources والترقيم والتصفية وتوثيق المسارات.",
        ai: "توليد توثيق API تلقائياً من المسارات والـ Resources.",
        outcome: "يصمم API متسقاً وموثقاً.",
        lessons: [["API Routes & Resources", "مسارات API و API Resources"], ["Form Requests", "Form Requests"], ["Pagination & Filtering", "الترقيم والتصفية"], ["Error Responses", "استجابات الأخطاء"], ["API Versioning", "إصدارات API"], ["API Documentation", "توثيق API"]] },
      { ar: "المصادقة والصلاحيات", en: "Authentication & Authorization",
        practical: "إضافة تسجيل دخول بـ Sanctum وأدوار (مدير، محرر، مستخدم) بصلاحيات عبر Policies.",
        ai: "مراجعة منطق الصلاحيات بالـ AI لاكتشاف الثغرات.",
        outcome: "يؤمّن الخلفية بمصادقة وصلاحيات صحيحة.",
        lessons: [["Sanctum Authentication", "المصادقة بـ Sanctum"], ["Token & SPA Auth", "مصادقة الرموز و SPA"], ["Gates & Policies", "Gates و Policies"], ["Roles & Permissions", "الأدوار والصلاحيات"], ["Security Best Practices", "أفضل ممارسات الأمان"]] },
      { ar: "ميزات متقدمة والاختبار", en: "Advanced Features & Testing",
        practical: "إضافة طابور لإرسال الإشعارات ورفع الملفات والتخزين المؤقت، مع اختبارات Pest لكل ميزة.",
        ai: "توليد اختبارات Pest للحالات الحدية بمساعدة AI.",
        outcome: "يبني ميزات خلفية متقدمة ومختبرة.",
        lessons: [["Queues & Jobs", "الطوابير والمهام"], ["Events & Listeners", "الأحداث والمستمعون"], ["Notifications & Mail", "الإشعارات والبريد"], ["File Storage", "تخزين الملفات"], ["Caching", "التخزين المؤقت"], ["Feature Testing with Pest", "اختبار الميزات بـ Pest"]] }
    ]
  },

  /* ---------------- MODULE 02 — NestJS ---------------- */
  {
    n: 2, stage: 1, level: "intermediate", hours: 45, icon: "network",
    ar: "هندسة الخلفية بـ NestJS", en: "Backend Engineering with NestJS",
    platforms: ["web"],
    tech: ["TypeScript", "Node.js", "NestJS", "Prisma", "Jest"],
    desc: "خلفيات Node.js منظمة بـ NestJS و TypeScript: الوحدات وحقن التبعيات، قواعد البيانات بـ Prisma، المصادقة بـ JWT، الخدمات الفورية، والاختبار.",
    objectives: ["فهم معمارية NestJS المبنية على الوحدات وحقن التبعيات", "بناء REST API آمن بـ TypeScript", "بناء خدمات فورية بـ WebSockets", "المقارنة بين Laravel و NestJS لاختيار الأنسب"],
    exercises: ["API لإدارة المنتجات بـ NestJS و Prisma", "خدمة دردشة وإشعارات فورية بـ WebSockets"],
    outcomes: ["يبني خلفية NestJS منظمة ومختبرة", "يدمج خدمة NestJS مع منظومة Laravel"],
    ai: ["توليد الوحدات والمتحكمات والـ DTOs من الوصف", "توليد اختبارات Jest للخدمات"],
    prereq: [1],
    units: [
      { ar: "TypeScript و Node.js للخلفية", en: "TypeScript & Node.js for Backend",
        practical: "بناء سكربت Node.js بـ TypeScript يقرأ ملفات ويستدعي API خارجياً.",
        ai: "استخدام AI لشرح المزخرفات Decorators وأنواع TypeScript بأمثلة.",
        outcome: "يكتب TypeScript صحيحة على الخادم.",
        lessons: [["Node.js Runtime & npm", "بيئة Node.js و npm"], ["TypeScript Essentials", "أساسيات TypeScript"], ["Classes & Decorators", "الأصناف والمزخرفات Decorators"], ["Async/Await in Node", "البرمجة غير المتزامنة في Node"]] },
      { ar: "أساسيات NestJS", en: "NestJS Fundamentals",
        practical: "إنشاء مشروع NestJS ببناء وحدة منتجات كاملة (Module و Controller و Service) مع التحقق من المدخلات.",
        ai: "توليد هيكل وحدة كاملة بأوامر CLI بمساعدة AI ثم مراجعتها.",
        outcome: "يفهم بنية NestJS وحقن التبعيات.",
        lessons: [["Project Structure & CLI", "هيكل المشروع و CLI"], ["Modules", "الوحدات Modules"], ["Controllers", "المتحكمات"], ["Providers & Dependency Injection", "المزودات وحقن التبعيات"], ["DTOs & Validation Pipes", "DTOs والتحقق بـ Pipes"]] },
      { ar: "قواعد البيانات بـ Prisma", en: "Database with Prisma",
        practical: "تصميم مخطط Prisma للمنتجات والطلبات مع العلاقات والترقيم والتصفية.",
        ai: "توليد مخطط Prisma من وصف الجداول ومراجعة العلاقات.",
        outcome: "يدير البيانات في NestJS بكفاءة.",
        lessons: [["Prisma Schema & Migrations", "مخطط Prisma والترحيلات"], ["CRUD with Prisma", "عمليات CRUD بـ Prisma"], ["Relations", "العلاقات"], ["Pagination & Filtering", "الترقيم والتصفية"]] },
      { ar: "المصادقة والأمان", en: "Auth & Security",
        practical: "إضافة تسجيل دخول JWT وأدوار بـ Guards ومعالجة موحدة للأخطاء.",
        ai: "مراجعة Guards ومنطق الصلاحيات بالـ AI لاكتشاف الثغرات.",
        outcome: "يؤمّن واجهات NestJS بشكل صحيح.",
        lessons: [["JWT Authentication with Passport", "المصادقة بـ JWT و Passport"], ["Guards & Roles", "Guards والأدوار"], ["Interceptors & Exception Filters", "Interceptors ومرشحات الاستثناءات"], ["Configuration & Environment", "الإعدادات ومتغيرات البيئة"]] },
      { ar: "ميزات متقدمة والاختبار", en: "Advanced Features & Testing",
        practical: "بناء خدمة إشعارات فورية بـ WebSockets وطابور مهام، مع توثيق Swagger واختبارات Jest.",
        ai: "توليد اختبارات Jest وتوثيق Swagger بمساعدة AI.",
        outcome: "يبني خدمات NestJS متقدمة ومختبرة.",
        lessons: [["WebSocket Gateways", "بوابات WebSockets"], ["Queues with BullMQ", "الطوابير بـ BullMQ"], ["Swagger Documentation", "التوثيق بـ Swagger"], ["Testing with Jest", "الاختبار بـ Jest"], ["Laravel vs NestJS: When to Choose", "Laravel مقابل NestJS: متى تختار كلاً منهما"]] }
    ]
  },

  /* ---------------- MODULE 03 — React ---------------- */
  {
    n: 3, stage: 2, level: "intermediate", hours: 60, icon: "atom",
    ar: "الواجهة الأمامية بـ React", en: "Frontend with React",
    platforms: ["web"],
    tech: ["JavaScript", "TypeScript", "React", "Tailwind CSS"],
    desc: "بناء واجهات تفاعلية بـ React: المكونات، الخطافات، إدارة الحالة، التوجيه، وجلب البيانات من Laravel API.",
    objectives: ["إتقان JavaScript الحديثة اللازمة لـ React", "بناء مكونات قابلة لإعادة الاستخدام", "إدارة الحالة وجلب البيانات من الخلفية"],
    exercises: ["لوحة مهام React متصلة بـ Laravel API", "نظام تسجيل دخول في الواجهة", "مكتبة مكونات صغيرة بـ Tailwind"],
    outcomes: ["يبني تطبيق React كاملاً متصلاً بالخلفية", "ينظم الشيفرة بمعمارية مكونات واضحة"],
    ai: ["توليد مكونات من وصف الواجهة ثم مراجعتها", "تحويل JavaScript إلى TypeScript", "شرح أخطاء React وإصلاحها"],
    prereq: [1],
    units: [
      { ar: "JavaScript الحديثة للـ React", en: "Modern JavaScript for React",
        practical: "حل تمارين على المصفوفات والكائنات والوعود، وجلب بيانات حقيقية من Laravel API.",
        ai: "استخدام AI لشرح الفروق بين الأساليب الحديثة والقديمة في JavaScript.",
        outcome: "يتقن JavaScript التي يحتاجها React.",
        lessons: [["ES6+ Syntax", "صياغة ES6+"], ["Array & Object Methods", "دوال المصفوفات والكائنات"], ["Modules", "الوحدات Modules"], ["Promises & Async/Await", "الوعود و Async/Await"], ["TypeScript Basics", "أساسيات TypeScript"]] },
      { ar: "أساسيات React", en: "React Fundamentals",
        practical: "بناء واجهة قائمة منتجات بالمكونات والخصائص والحالة ونموذج إضافة.",
        ai: "توليد هيكل المكونات من تصميم مبدئي ثم تحسينه.",
        outcome: "يبني واجهات React بالمكونات والحالة.",
        lessons: [["Components & JSX", "المكونات و JSX"], ["Props", "الخصائص Props"], ["State with useState", "الحالة بـ useState"], ["Events & Forms", "الأحداث والنماذج"], ["Lists & Conditional Rendering", "القوائم والعرض الشرطي"]] },
      { ar: "الخطافات وإدارة الحالة", en: "Hooks & State Management",
        practical: "بناء سلة مشتريات بحالة مشتركة عبر Context ثم Zustand، مع خطاف مخصص.",
        ai: "مقارنة حلول إدارة الحالة مع AI واختيار الأنسب للمشروع.",
        outcome: "يدير الحالة في التطبيقات المتوسطة والكبيرة.",
        lessons: [["useEffect", "useEffect"], ["useRef & useMemo", "useRef و useMemo"], ["Custom Hooks", "الخطافات المخصصة"], ["Context API", "Context API"], ["Zustand / Redux Toolkit", "Zustand و Redux Toolkit"]] },
      { ar: "React في التطبيقات الحقيقية", en: "Real-World React",
        practical: "تطبيق متعدد الصفحات يستهلك Laravel API مع تسجيل دخول ونماذج متحقق منها.",
        ai: "توليد طبقة الاتصال بالـ API من توثيق Laravel.",
        outcome: "يربط React بالخلفية بشكل احترافي.",
        lessons: [["React Router", "React Router"], ["Fetching Data from Laravel API", "جلب البيانات من Laravel API"], ["TanStack Query", "TanStack Query"], ["Form Validation", "التحقق من النماذج"], ["Styling with Tailwind CSS", "التنسيق بـ Tailwind CSS"]] },
      { ar: "جودة React", en: "React Quality",
        practical: "تحسين أداء التطبيق وكتابة اختبارات للمكونات الأساسية وبناء نسخة الإنتاج.",
        ai: "توليد اختبارات Vitest للمكونات بمساعدة AI.",
        outcome: "يكتب واجهات سريعة ومختبرة.",
        lessons: [["Component Architecture", "معمارية المكونات"], ["Performance Optimization", "تحسين الأداء"], ["Testing with Vitest", "الاختبار بـ Vitest"], ["Build with Vite", "البناء بـ Vite"]] }
    ]
  },

  /* ---------------- MODULE 04 — Next.js ---------------- */
  {
    n: 4, stage: 2, level: "intermediate", hours: 45, icon: "globe",
    ar: "تطبيقات الويب بـ Next.js", en: "Web Apps with Next.js",
    platforms: ["web"],
    tech: ["React", "Next.js", "TypeScript"],
    desc: "مواقع وتطبيقات ويب سريعة وصديقة لمحركات البحث بـ Next.js، مع خلفية Laravel للبيانات والمصادقة.",
    objectives: ["فهم App Router ومكونات الخادم والعميل", "اختيار أسلوب العرض المناسب SSR / SSG", "ربط Next.js بـ Laravel مع المصادقة"],
    exercises: ["موقع مدونة بـ Next.js يقرأ من Laravel API", "صفحات محمية بتسجيل دخول Sanctum"],
    outcomes: ["يبني موقع Next.js سريعاً وجاهزاً لمحركات البحث", "ينشر تطبيق Next.js للإنتاج"],
    ai: ["توليد الصفحات والتخطيطات من الوصف", "تحسين البيانات الوصفية لمحركات البحث"],
    prereq: [3],
    units: [
      { ar: "أساسيات Next.js", en: "Next.js Fundamentals",
        practical: "إنشاء موقع متعدد الصفحات بالتخطيطات والتنقل ومكونات الخادم والعميل.",
        ai: "استخدام AI لشرح الفرق بين مكونات الخادم والعميل بأمثلة.",
        outcome: "يفهم بنية Next.js الحديثة.",
        lessons: [["App Router", "App Router"], ["Pages & Layouts", "الصفحات والتخطيطات"], ["Navigation & Links", "التنقل والروابط"], ["Server vs Client Components", "مكونات الخادم مقابل العميل"]] },
      { ar: "البيانات والعرض", en: "Data & Rendering",
        practical: "عرض المقالات بـ SSG والصفحة الرئيسية بـ SSR مع إعادة التحقق وحالات التحميل.",
        ai: "مراجعة استراتيجية العرض والتخزين المؤقت لكل صفحة بالـ AI.",
        outcome: "يختار أسلوب العرض المناسب لكل صفحة.",
        lessons: [["Data Fetching", "جلب البيانات"], ["SSR, SSG & ISR", "العرض SSR و SSG و ISR"], ["Caching & Revalidation", "التخزين المؤقت وإعادة التحقق"], ["Loading & Error States", "حالات التحميل والأخطاء"]] },
      { ar: "Next.js مع Laravel", en: "Next.js with Laravel",
        practical: "ربط الموقع بـ Laravel API مع تسجيل دخول ومسارات محمية ونماذج بـ Server Actions.",
        ai: "توليد طبقة المصادقة بين Next.js و Sanctum ومراجعتها أمنياً.",
        outcome: "يبني تطبيق Next.js متكاملاً مع خلفية Laravel.",
        lessons: [["Consuming Laravel API", "استهلاك Laravel API"], ["Authentication with Sanctum", "المصادقة مع Sanctum"], ["Server Actions & Forms", "Server Actions والنماذج"], ["Middleware & Protected Routes", "Middleware والمسارات المحمية"]] },
      { ar: "الإنتاج", en: "Production",
        practical: "تحسين SEO والصور والخطوط وبناء نسخة الإنتاج وتجهيزها للنشر.",
        ai: "تحليل تقرير Lighthouse بالـ AI وترتيب التحسينات.",
        outcome: "يجهّز موقع Next.js للإنتاج.",
        lessons: [["SEO & Metadata", "SEO والبيانات الوصفية"], ["Image & Font Optimization", "تحسين الصور والخطوط"], ["Environment Variables", "متغيرات البيئة"], ["Build & Deployment", "البناء والنشر"]] }
    ]
  },

  /* ---------------- MODULE 05 — Laravel Full-Stack ---------------- */
  {
    n: 5, stage: 3, level: "advanced", hours: 45, icon: "layers",
    ar: "Laravel Full-Stack مع Inertia و React", en: "Full-Stack Laravel with Inertia & React",
    platforms: ["web"],
    tech: ["Laravel", "React", "Inertia.js", "Vite"],
    desc: "بناء تطبيق ويب متكامل في مشروع واحد: Laravel للخلفية و React للواجهة عبر Inertia.js، دون API منفصل.",
    objectives: ["المقارنة بين Full-Stack و API + SPA", "بناء صفحات React تُدار من متحكمات Laravel", "بناء لوحة تحكم كاملة بمصادقة وصلاحيات"],
    exercises: ["لوحة إدارة كاملة (CRUD، رفع ملفات، بحث)", "إشعارات فورية بـ Laravel Reverb"],
    outcomes: ["يبني تطبيق Full-Stack كاملاً بـ Laravel و React", "يختار المعمارية المناسبة لكل مشروع"],
    ai: ["توليد صفحات CRUD كاملة من النموذج", "مراجعة الشيفرة قبل الدمج"],
    prereq: [1, 3],
    units: [
      { ar: "مقدمة Full-Stack", en: "Full-Stack Laravel Overview",
        practical: "إنشاء مشروع Laravel بحزمة البداية مع React و Inertia وفهم هيكله.",
        ai: "مناقشة مزايا وعيوب كل معمارية مع AI لمشروع محدد.",
        outcome: "يفهم Inertia ومتى يستخدمها.",
        lessons: [["Monolith vs API + SPA", "التطبيق الموحد مقابل API + SPA"], ["Laravel Starter Kits", "حزم البداية في Laravel"], ["Inertia.js Concepts", "مفاهيم Inertia.js"], ["Vite Integration", "التكامل مع Vite"]] },
      { ar: "Laravel + Inertia + React", en: "Laravel + Inertia + React",
        practical: "بناء صفحات المستخدمين والمقالات بالنماذج والتحقق ورسائل التنبيه.",
        ai: "توليد صفحات React من متحكم Laravel وطلبات التحقق.",
        outcome: "يربط الواجهة والخلفية بسلاسة في مشروع واحد.",
        lessons: [["Pages & Layouts", "الصفحات والتخطيطات"], ["Shared Data & Props", "البيانات المشتركة والخصائص"], ["Forms & Validation", "النماذج والتحقق"], ["Authentication Flow", "مسار المصادقة"], ["Flash Messages", "رسائل التنبيه"]] },
      { ar: "ميزات التطبيق", en: "App Features",
        practical: "إضافة لوحة CRUD ورفع ملفات وبحث وترقيم وتحديثات فورية وصلاحيات في الواجهة.",
        ai: "استخدام وكيل برمجي لبناء ميزة كاملة ثم مراجعتها يدوياً.",
        outcome: "يبني لوحات تحكم احترافية.",
        lessons: [["CRUD Dashboard", "لوحة تحكم CRUD"], ["File Uploads", "رفع الملفات"], ["Search & Pagination", "البحث والترقيم"], ["Real-Time with Laravel Reverb", "التحديث الفوري بـ Laravel Reverb"], ["Roles in the UI", "الصلاحيات في الواجهة"]] },
      { ar: "المشروع التطبيقي", en: "Applied Project",
        practical: "بناء نظام إدارة مكمّل لمشروع التخرج من التخطيط حتى التسليم.",
        ai: "تحويل المتطلبات إلى خطة مهام ينفذها الطالب بمساعدة AI.",
        outcome: "يسلّم تطبيق Full-Stack كاملاً.",
        lessons: [["Planning the Project", "تخطيط المشروع"], ["Database Design", "تصميم قاعدة البيانات"], ["Building Features", "بناء الميزات"], ["Testing & Delivery", "الاختبار والتسليم"]] }
    ]
  },

  /* ---------------- MODULE 06 — Flutter ---------------- */
  {
    n: 6, stage: 4, level: "intermediate", hours: 60, icon: "smartphone",
    ar: "تطبيقات الموبايل بـ Flutter", en: "Mobile Apps with Flutter",
    platforms: ["mobile"],
    tech: ["Dart", "Flutter"],
    desc: "تطبيقات Android و iOS من شيفرة واحدة بـ Flutter، بمعمارية نظيفة وإدارة حالة بـ BLoC، متصلة بخلفية Laravel.",
    objectives: ["إتقان Dart وأساسيات Flutter", "تنظيم التطبيق بـ Cubit/BLoC والمعمارية النظيفة", "الربط مع Laravel API والنشر على المتاجر"],
    exercises: ["تطبيق موبايل للمدونة متصل بـ Laravel", "تسجيل دخول وتخزين محلي وإشعارات"],
    outcomes: ["يبني تطبيق موبايل كاملاً قابلاً للنشر", "ينظم الشيفرة بمعمارية قابلة للتوسع"],
    ai: ["توليد الشاشات من الوصف أو التصميم", "توليد طبقة البيانات من توثيق API"],
    prereq: [1],
    units: [
      { ar: "أساسيات Dart", en: "Dart Fundamentals",
        practical: "حل تمارين Dart على الأصناف والمجموعات والبرمجة غير المتزامنة.",
        ai: "مقارنة Dart بـ PHP و JavaScript بمساعدة AI لتسريع التعلم.",
        outcome: "يكتب Dart صحيحة وآمنة.",
        lessons: [["Variables & Types", "المتغيرات والأنواع"], ["Functions & Collections", "الدوال والمجموعات"], ["OOP in Dart", "البرمجة كائنية التوجه في Dart"], ["Async & Futures", "البرمجة غير المتزامنة و Future"], ["Null Safety", "الأمان من القيم الفارغة"]] },
      { ar: "أساسيات Flutter", en: "Flutter Fundamentals",
        practical: "بناء واجهات تطبيق متعدد الشاشات بالتنقل والنماذج والثيمات.",
        ai: "تحويل تصميم شاشة إلى ودجات Flutter ثم تحسينها.",
        outcome: "يبني واجهات Flutter متجاوبة.",
        lessons: [["Widgets", "الودجات"], ["Layouts", "التخطيطات"], ["Navigation", "التنقل"], ["Forms & Input", "النماذج والإدخال"], ["Themes & Responsive UI", "الثيمات والواجهات المتجاوبة"]] },
      { ar: "إدارة الحالة والمعمارية", en: "State & Architecture",
        practical: "إعادة تنظيم التطبيق بـ Cubit والمعمارية النظيفة وحقن التبعيات.",
        ai: "توليد طبقات Data و Domain و Presentation لميزة جديدة ومراجعتها.",
        outcome: "ينظم تطبيقات Flutter بشكل احترافي.",
        lessons: [["setState vs State Management", "setState مقابل إدارة الحالة"], ["Cubit & BLoC", "Cubit و BLoC"], ["Clean Architecture", "المعمارية النظيفة"], ["Dependency Injection", "حقن التبعيات"]] },
      { ar: "الربط مع Laravel", en: "Connecting to Laravel",
        practical: "ربط التطبيق بـ Laravel API مع تسجيل دخول Sanctum وتخزين محلي وإشعارات فورية.",
        ai: "توليد نماذج البيانات من استجابات API تلقائياً.",
        outcome: "يبني تطبيق موبايل متصلاً بالخلفية.",
        lessons: [["HTTP & Dio", "HTTP و Dio"], ["Authentication with Sanctum", "المصادقة مع Sanctum"], ["Local Storage", "التخزين المحلي"], ["Error Handling", "معالجة الأخطاء"], ["Push Notifications", "الإشعارات الفورية"]] },
      { ar: "النشر", en: "Deployment",
        practical: "بناء نسخة Android و iOS موقعة ورفعها للمتاجر.",
        ai: "كتابة وصف المتجر وملاحظات الإصدار بمساعدة AI.",
        outcome: "ينشر التطبيق على المتاجر.",
        lessons: [["Android Build", "بناء نسخة Android"], ["iOS Build", "بناء نسخة iOS"], ["Publishing to Stores", "النشر على المتاجر"]] }
    ]
  },

  /* ---------------- MODULE 07 — React Native ---------------- */
  {
    n: 7, stage: 4, level: "intermediate", hours: 45, icon: "tablet-smartphone",
    ar: "تطبيقات الموبايل بـ React Native", en: "Mobile Apps with React Native",
    platforms: ["mobile"],
    tech: ["React Native", "Expo", "TypeScript", "React"],
    desc: "تطبيقات Android و iOS بـ React Native و Expo، بنفس مهارات React والتفكير بالمكونات، ومتصلة بخلفية Laravel.",
    objectives: ["نقل خبرة React إلى تطبيقات الموبايل", "التنقل وإدارة الحالة والنماذج في React Native", "الربط مع Laravel API واستخدام قدرات الجهاز", "البناء والنشر على المتاجر بـ EAS"],
    exercises: ["تطبيق موبايل للمدونة متصل بـ Laravel", "تسجيل دخول وتخزين آمن وإشعارات فورية"],
    outcomes: ["يبني تطبيق React Native كاملاً قابلاً للنشر", "يقارن بين Flutter و React Native ويختار الأنسب للمشروع"],
    ai: ["تحويل مكونات React للويب إلى مكونات React Native", "توليد الشاشات وطبقة الاتصال بالـ API"],
    prereq: [3],
    units: [
      { ar: "أساسيات React Native", en: "React Native Fundamentals",
        practical: "إنشاء تطبيق Expo بشاشات بسيطة وقائمة عناصر بالمكونات الأساسية و Flexbox.",
        ai: "تحويل مكوّن React للويب إلى React Native بمساعدة AI ومقارنة الفروق.",
        outcome: "يبني واجهات موبايل بـ React Native.",
        lessons: [["React Native vs Flutter", "React Native مقابل Flutter"], ["Expo Setup", "الإعداد بـ Expo"], ["Core Components", "المكونات الأساسية"], ["Styling & Flexbox", "التنسيق و Flexbox"], ["Lists with FlatList", "القوائم بـ FlatList"]] },
      { ar: "التنقل والحالة", en: "Navigation & State",
        practical: "بناء تطبيق بتبويبات ومكدس شاشات وحالة مشتركة ونماذج متحقق منها.",
        ai: "توليد هيكل التنقل من خريطة الشاشات ثم مراجعته.",
        outcome: "ينظم تطبيقاً متعدد الشاشات بإدارة حالة واضحة.",
        lessons: [["Expo Router", "التنقل بـ Expo Router"], ["Tabs & Stacks", "التبويبات والمكدسات"], ["State with Zustand", "الحالة بـ Zustand"], ["Forms & Validation", "النماذج والتحقق"]] },
      { ar: "الربط مع Laravel", en: "Connecting to Laravel",
        practical: "ربط التطبيق بـ Laravel API مع تسجيل دخول Sanctum وتخزين آمن للرمز وإشعارات فورية.",
        ai: "إعادة استخدام طبقة الاتصال من مشروع React بمساعدة AI.",
        outcome: "يبني تطبيق موبايل متصلاً بالخلفية بأمان.",
        lessons: [["Fetching with TanStack Query", "جلب البيانات بـ TanStack Query"], ["Authentication with Sanctum", "المصادقة مع Sanctum"], ["Secure Storage", "التخزين الآمن"], ["Push Notifications", "الإشعارات الفورية"]] },
      { ar: "قدرات الجهاز والنشر", en: "Device Features & Publishing",
        practical: "إضافة الكاميرا والموقع، ثم بناء التطبيق بـ EAS Build ورفعه للمتاجر.",
        ai: "كتابة وصف المتجر وملاحظات الإصدار بمساعدة AI.",
        outcome: "ينشر تطبيق React Native على المتاجر.",
        lessons: [["Camera & Image Picker", "الكاميرا واختيار الصور"], ["Location", "الموقع الجغرافي"], ["EAS Build", "البناء بـ EAS Build"], ["Publishing to Stores", "النشر على المتاجر"]] }
    ]
  },

  /* ---------------- MODULE 08 — Tauri ---------------- */
  {
    n: 8, stage: 4, level: "intermediate", hours: 35, icon: "monitor",
    ar: "تطبيقات سطح المكتب بـ Tauri", en: "Desktop Apps with Tauri",
    platforms: ["desktop"],
    tech: ["Tauri", "Rust", "React"],
    desc: "تطبيقات سطح مكتب خفيفة وآمنة لـ Windows و macOS و Linux بـ Tauri، بواجهة React وخلفية Rust بسيطة.",
    objectives: ["فهم معمارية Tauri ومقارنتها بـ Electron", "استخدام أساسيات Rust للأوامر و IPC", "الوصول لقدرات النظام والنشر"],
    exercises: ["تطبيق مكتبي متصل بـ Laravel API", "ميزة حفظ ملفات وإشعارات محلية"],
    outcomes: ["يبني تطبيق سطح مكتب كاملاً للأنظمة الثلاثة"],
    ai: ["شرح رسائل مترجم Rust وإصلاحها", "توليد أوامر Tauri من الوصف"],
    prereq: [3],
    units: [
      { ar: "أساسيات Tauri", en: "Tauri Fundamentals",
        practical: "إنشاء مشروع Tauri مع React وفهم هيكله وتشغيله.",
        ai: "مقارنة Tauri و Electron بمساعدة AI من حيث الحجم والأمان.",
        outcome: "يفهم Tauri ويبدأ مشروعاً جديداً.",
        lessons: [["Desktop Apps Overview", "نظرة على تطبيقات سطح المكتب"], ["Tauri vs Electron", "Tauri مقابل Electron"], ["Project Setup with React", "إعداد المشروع مع React"], ["Project Structure", "هيكل المشروع"]] },
      { ar: "أساسيات Rust لـ Tauri", en: "Rust Basics for Tauri",
        practical: "كتابة أوامر Rust بسيطة تُستدعى من React عبر IPC.",
        ai: "استخدام AI لشرح مفاهيم الملكية في Rust بأمثلة قصيرة.",
        outcome: "يكتب أوامر Rust الأساسية لتطبيقه.",
        lessons: [["Rust Syntax Essentials", "أساسيات صياغة Rust"], ["Ownership Basics", "أساسيات الملكية"], ["Commands", "الأوامر Commands"], ["IPC", "الاتصال بين الواجهة والخلفية IPC"]] },
      { ar: "قدرات سطح المكتب", en: "Desktop Capabilities",
        practical: "إضافة حفظ الملفات ونوافذ حوار وإشعارات وشريط النظام وقاعدة SQLite محلية.",
        ai: "مراجعة إعدادات الأذونات بالـ AI لتقليل الصلاحيات غير الضرورية.",
        outcome: "يستفيد من قدرات النظام بأمان.",
        lessons: [["File System", "نظام الملفات"], ["Dialogs & Notifications", "نوافذ الحوار والإشعارات"], ["System Tray", "شريط النظام"], ["Local Database (SQLite)", "قاعدة بيانات محلية SQLite"], ["Permissions & Security", "الأذونات والأمان"]] },
      { ar: "الربط والنشر", en: "Integration & Distribution",
        practical: "ربط التطبيق بـ Laravel API وتحزيمه مع التحديث التلقائي للأنظمة الثلاثة.",
        ai: "كتابة سير عمل البناء للأنظمة الثلاثة بمساعدة AI.",
        outcome: "يوزّع تطبيق سطح المكتب ويحدّثه تلقائياً.",
        lessons: [["Connecting to Laravel API", "الربط مع Laravel API"], ["Packaging", "التحزيم"], ["Auto Updates", "التحديثات التلقائية"], ["Windows, macOS & Linux Builds", "البناء لـ Windows و macOS و Linux"]] }
    ]
  },

  /* ---------------- MODULE 09 — Docker ---------------- */
  {
    n: 9, stage: 5, level: "intermediate", hours: 30, icon: "container",
    ar: "النشر والتشغيل بـ Docker", en: "Deployment with Docker",
    platforms: ["devops"],
    tech: ["Docker", "Docker Compose", "Nginx", "GitHub Actions"],
    desc: "تشغيل المشروع كاملاً (Laravel و NestJS و Next.js و MySQL و Redis) بالحاويات، ثم نشره على خادم حقيقي بنشر آلي.",
    objectives: ["فهم الحاويات والصور والشبكات", "كتابة Dockerfile لـ Laravel و Next.js", "تشغيل كل الخدمات بـ Docker Compose والنشر على VPS"],
    exercises: ["بيئة تطوير كاملة بأمر واحد", "نشر المشروع على خادم مع SSL ونشر آلي"],
    outcomes: ["يشغّل وينشر أي مشروع بالحاويات"],
    ai: ["توليد Dockerfile وملفات Compose ومراجعتها", "تشخيص أخطاء البناء والتشغيل من السجلات"],
    prereq: [1, 2, 4],
    units: [
      { ar: "أساسيات Docker", en: "Docker Fundamentals",
        practical: "تشغيل حاويات جاهزة لـ MySQL و Redis والتعامل معها بالأوامر ووحدات التخزين.",
        ai: "استخدام AI لشرح أوامر Docker ومخرجاتها.",
        outcome: "يفهم الحاويات ويتعامل معها بثقة.",
        lessons: [["Containers vs VMs", "الحاويات مقابل الأجهزة الافتراضية"], ["Images & Containers", "الصور والحاويات"], ["Docker CLI", "أوامر Docker"], ["Volumes", "وحدات التخزين Volumes"], ["Networking", "الشبكات"]] },
      { ar: "كتابة Dockerfile", en: "Dockerfile",
        practical: "كتابة Dockerfile لتطبيق Laravel وآخر لـ Next.js بالبناء متعدد المراحل.",
        ai: "مراجعة Dockerfile بالـ AI لتقليل الحجم وسد الثغرات.",
        outcome: "يبني صور إنتاج صغيرة وآمنة.",
        lessons: [["Writing a Dockerfile", "كتابة Dockerfile"], ["Laravel Dockerfile", "Dockerfile لـ Laravel"], ["NestJS & Next.js Dockerfiles", "Dockerfile لـ NestJS و Next.js"], ["Multi-Stage Builds", "البناء متعدد المراحل"], ["Image Optimization", "تحسين حجم الصور"]] },
      { ar: "Docker Compose", en: "Docker Compose",
        practical: "تشغيل Laravel و NestJS و Next.js و MySQL و Redis و Nginx معاً بملف Compose واحد.",
        ai: "توليد ملف Compose من وصف الخدمات ثم ضبطه.",
        outcome: "يشغّل المشروع كاملاً بأمر واحد.",
        lessons: [["Compose Basics", "أساسيات Compose"], ["Laravel + MySQL + Redis Stack", "بيئة Laravel و MySQL و Redis"], ["Nginx Reverse Proxy", "Nginx كوكيل عكسي"], ["Environment Variables", "متغيرات البيئة"], ["Development Workflow", "سير عمل التطوير"]] },
      { ar: "النشر", en: "Deployment",
        practical: "نشر المشروع على خادم VPS مع نطاق وشهادة SSL ونشر آلي عبر GitHub Actions.",
        ai: "تشخيص فشل النشر من السجلات بمساعدة AI.",
        outcome: "ينشر المشروع على الإنترنت ويحدّثه آلياً.",
        lessons: [["Deploying to a VPS", "النشر على خادم VPS"], ["SSL & Domains", "شهادات SSL والنطاقات"], ["CI/CD with GitHub Actions", "النشر الآلي بـ GitHub Actions"], ["Logs & Backups", "السجلات والنسخ الاحتياطي"]] }
    ]
  },

  /* ---------------- MODULE 10 — Capstone ---------------- */
  {
    n: 10, stage: 6, level: "advanced", hours: 60, icon: "graduation-cap",
    ar: "مشروع التخرج: منتج متكامل متعدد المنصات", en: "Graduation Project: Complete Multi-Platform Product",
    platforms: ["web", "mobile", "desktop", "devops"],
    tech: ["Laravel", "NestJS", "React", "Next.js", "Inertia.js", "Flutter", "React Native", "Tauri", "Docker"],
    desc: "منتج حقيقي واحد يجمع كل ما سبق: خلفية Laravel، خدمة فورية بـ NestJS، لوحة إدارة Full-Stack، موقع Next.js، تطبيق موبايل بـ Flutter أو React Native، تطبيق Tauri، منشور بـ Docker.",
    objectives: ["تطبيق كل محاور الدبلوم في منتج واحد", "العمل بخطة وتسليمات واضحة", "نشر المنتج وتوثيقه وعرضه"],
    exercises: ["وثيقة المتطلبات وتصميم قاعدة البيانات وعقد API", "التنفيذ على مراحل مع مراجعة", "عرض نهائي لمنتج منشور"],
    outcomes: ["منتج متعدد المنصات منشور على الإنترنت", "ملف أعمال يثبت الجاهزية لسوق العمل"],
    ai: ["تحويل المتطلبات إلى خطة مهام", "مراجعة الشيفرة وتوليد الاختبارات والتوثيق"],
    prereq: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    units: [
      { ar: "التخطيط", en: "Planning",
        practical: "كتابة المتطلبات وتصميم قاعدة البيانات وعقد API للمنتج.",
        ai: "توليد قصص المستخدم ومخطط الجداول من فكرة المنتج ثم مراجعتها.",
        outcome: "خطة واضحة قابلة للتنفيذ.",
        lessons: [["Requirements & User Stories", "المتطلبات وقصص المستخدم"], ["Database Design", "تصميم قاعدة البيانات"], ["API Contract", "عقد API"]] },
      { ar: "الخلفية ولوحة الإدارة", en: "Backend & Admin",
        practical: "بناء Laravel API ولوحة الإدارة بـ Inertia و React مع المصادقة والأدوار، وخدمة إشعارات فورية بـ NestJS.",
        ai: "بناء الميزات بوكيل برمجي مع مراجعة كل تغيير.",
        outcome: "خلفية ولوحة إدارة جاهزتان.",
        lessons: [["Laravel API", "واجهة Laravel API"], ["Admin Dashboard (Inertia + React)", "لوحة الإدارة (Inertia + React)"], ["Authentication & Roles", "المصادقة والأدوار"], ["NestJS Real-Time Service", "خدمة الإشعارات الفورية بـ NestJS"]] },
      { ar: "تطبيقات العملاء", en: "Client Apps",
        practical: "بناء موقع Next.js وتطبيق موبايل (Flutter أو React Native حسب اختيار الطالب) وتطبيق Tauri على نفس الخلفية.",
        ai: "توليد طبقة الاتصال بالـ API لكل منصة من نفس العقد.",
        outcome: "ثلاث منصات متصلة بخلفية واحدة.",
        lessons: [["Next.js Website", "موقع Next.js"], ["Mobile App (Flutter or React Native)", "تطبيق الموبايل (Flutter أو React Native)"], ["Tauri Desktop App", "تطبيق Tauri"]] },
      { ar: "التسليم", en: "Delivery",
        practical: "اختبار المنتج ونشره بـ Docker وكتابة التوثيق وتقديم العرض النهائي.",
        ai: "توليد التوثيق وملاحظات الإصدار ومراجعتها.",
        outcome: "منتج منشور وموثّق ومعروض.",
        lessons: [["Testing", "الاختبار"], ["Docker Deployment", "النشر بـ Docker"], ["Documentation & Presentation", "التوثيق والعرض"]] }
    ]
  }
];

const TECH_STACK = [
  { key: "backend", ar: "الخلفية", en: "Backend", icon: "server", items: ["PHP", "Laravel", "MySQL", "Pest", "Node.js", "NestJS", "Prisma", "Jest"] },
  { key: "frontend", ar: "الواجهة الأمامية", en: "Frontend", icon: "layout", items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { key: "fullstack", ar: "Full-Stack", en: "Full-Stack", icon: "layers", items: ["Laravel", "Inertia.js", "React", "Vite"] },
  { key: "mobile", ar: "الموبايل", en: "Mobile", icon: "smartphone", items: ["Dart", "Flutter", "React Native", "Expo"] },
  { key: "desktop", ar: "سطح المكتب", en: "Desktop", icon: "monitor", items: ["Tauri", "Rust"] },
  { key: "devops", ar: "النشر", en: "DevOps", icon: "container", items: ["Docker", "Docker Compose", "Nginx", "GitHub Actions"] }
];
