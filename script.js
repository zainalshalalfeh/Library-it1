// ===== SVG Icons =====
const icons = {
  Library: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="18" x="3" y="3" rx="1"/><path d="M7 3v18"/><path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"/></svg>`,
  BookOpen: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  BookOpenLg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  Search: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  ArrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  ExternalLink: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
  Shield: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
  Code: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  Brain: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>`,
  FolderKanban: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/></svg>`,
  Globe: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  Smartphone: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  Gamepad2: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1.803 0 2.819-.778 4-2l1.414-1.414A2 2 0 0 1 11.828 15h.344a2 2 0 0 1 1.414.586L15 17c1.181 1.222 2.197 2 4 2a3 3 0 0 0 3-3c0-1.544-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/></svg>`,
  Clapperboard: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>`,
  Monitor: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,
  Wrench: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
};

// ===== Category -> gradient class mapping =====
const gradientMap = {
  "cybersecurity": "grad-red-orange",
  "programming": "grad-blue-cyan",
  "ai": "grad-purple-pink",
  "project-management": "grad-green-emerald",
  "web-development": "grad-cyan-teal",
  "app-development": "grad-indigo-blue",
  "game-development": "grad-yellow-amber",
  "animation": "grad-pink-rose",
  "systems": "grad-slate-zinc",
  "tech-support": "grad-orange-red",
};

// ===== Data =====
const categories = [
  {
    id: "cybersecurity", title: "الأمن السيبراني", description: "حماية الأنظمة والشبكات من الهجمات الإلكترونية والتهديدات الرقمية", icon: "Shield",
    books: [
      { id: "cs1", title: "الأمن السيبراني - تعلم من الصفر حتى الاحتراف", author: "CybersCourse", description: "دليل شامل لفهم مبادئ الأمن السيبراني وأهم التقنيات المستخدمة في الحماية", url: "https://cyberscourse.com/cybersecurity-book/" },
      { id: "cs2", title: "القرصنة الإلكترونية وأمن المعلومات", author: "أحمد المشد", description: "كتاب شامل عن تقنيات القرصنة الإلكترونية وأساليب الحماية منها", url: "https://www.moswrat.com/books_view_50382.html" },
      { id: "cs3", title: "التشفير وأمن المعلومات", author: "متعدد", description: "فهم خوارزميات التشفير وتطبيقاتها في حماية البيانات والمعلومات", url: "https://arabicpdfs.com/%D8%A7%D9%84%D8%AA%D8%B4%D9%81%D9%8A%D8%B1-%D9%88%D8%A3%D9%85%D9%86-%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA-pdf/" },
      { id: "cs4", title: "أساسيات أمن المعلومات", author: "OWASP", description: "دليل أساسيات أمن تطبيقات الويب والبنية التحتية", url: "https://owasp.org/www-project-web-security-testing-guide/" },
    ],
  },
  {
    id: "programming", title: "البرمجة", description: "تعلم لغات البرمجة المختلفة وأساليب تطوير البرمجيات", icon: "Code",
    books: [
      { id: "pr1", title: "البرمجة بلغة بايثون", author: "أكاديمية حسوب", description: "كتاب شامل لتعلم لغة بايثون من الصفر حتى الاحتراف", url: "https://harmash.com/books/hsoub-python" },
      { id: "pr2", title: "البرمجة من الصفر إلى الاحتراف بلغة Python", author: "أحمد بوشفرة", description: "رحلة شاملة في عالم بايثون مع تطبيقات عملية", url: "https://www.ahmedbouchefra.com/pybook/" },
      { id: "pr3", title: "تعلم بايثون بأقل من أسبوع", author: "أحمد الخطيب", description: "دليلك لتعلم لغة بايثون من الصفر وإنشاء برامج عملية", url: "https://ahmad-khatib.com/books/learn-python-in-less-than-a-week-arabic-edition/" },
      { id: "pr4", title: "البرمجة بلغة بايثون - كتب عربية حرة", author: "DigitalOcean", description: "ترجمة عربية لكتاب How to Code in Python", url: "https://librebooks.org/how-to-code-in-python-arabic/" },
    ],
  },
  {
    id: "ai", title: "الذكاء الاصطناعي", description: "تعلم الآلة والتعلم العميق ومعالجة اللغات الطبيعية", icon: "Brain",
    books: [
      { id: "ai1", title: "الذكاء الاصطناعي للجميع", author: "د. علاء طعيمة", description: "كتاب شامل يمزج بين الأسلوب العلمي والحواري المبسط في شرح الذكاء الاصطناعي", url: "https://dlarabic.com/%D9%83%D8%AA%D8%A7%D8%A8-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D9%84%D9%84%D8%AC%D9%85%D9%8A%D8%B9/" },
      { id: "ai2", title: "التعلم العميق: المبادئ والمفاهيم والمناهج", author: "د. علاء طعيمة", description: "الشبكات العصبية والتعلم العميق بالعربية", url: "https://dlarabic.com/%D9%83%D8%AA%D8%A7%D8%A8-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%85-%D8%A7%D9%84%D8%B9%D9%85%D9%8A%D9%82-%D8%A7%D9%84%D8%AC%D8%B2%D8%A1-%D8%A7%D9%84%D8%A7%D9%88%D9%84-%D8%A7%D9%84%D9%85%D8%A8%D8%A7%D8%AF/" },
      { id: "ai3", title: "256 سؤال وجواب في التعلم الآلي والتعلم العميق", author: "د. علاء طعيمة", description: "أسئلة وأجوبة شاملة في التعلم الآلي وعلم البيانات", url: "https://dlarabic.com/%D9%83%D8%AA%D8%A7%D8%A8-256-%D8%B3%D8%A4%D8%A7%D9%84-%D9%88%D8%AC%D9%88%D8%A7%D8%A8-%D9%81%D9%8A-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%85-%D8%A7%D9%84%D8%A2%D9%84%D9%8A-%D9%88%D8%A7%D9%84%D8%AA%D8%B9/" },
      { id: "ai4", title: "الذكاء الاصطناعي", author: "عمر سليم", description: "كتاب شامل عن تاريخ وتطبيقات الذكاء الاصطناعي", url: "https://www.ktobati.com/book/%D9%83%D8%AA%D8%A7%D8%A8-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A" },
    ],
  },
  {
    id: "project-management", title: "إدارة المشاريع", description: "منهجيات إدارة المشاريع التقنية وأدوات التخطيط", icon: "FolderKanban",
    books: [
      { id: "pm1", title: "ITSM.express - إدارة خدمات تكنولوجيا المعلومات", author: "ITSM.express", description: "دليل شامل لإدارة خدمات IT بالعربية", url: "https://itsm.express/manual-v1.1-AR" },
      { id: "pm2", title: "Scrum Guide بالعربية", author: "Ken Schwaber & Jeff Sutherland", description: "الدليل الرسمي لمنهجية Scrum مترجم للعربية", url: "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Arabic.pdf" },
      { id: "pm3", title: "دليل Agile Practice Guide", author: "PMI", description: "دليل عملي لتطبيق المنهجيات الرشيقة في إدارة المشاريع", url: "https://www.pmi.org/disciplined-agile/agile" },
    ],
  },
  {
    id: "web-development", title: "تطوير المواقع", description: "تصميم وتطوير مواقع الويب الحديثة والتفاعلية", icon: "Globe",
    books: [
      { id: "wd1", title: "تعلم تطوير الويب - MDN", author: "Mozilla", description: "مرجع شامل لتعلم HTML, CSS, JavaScript وتطوير الويب", url: "https://developer.mozilla.org/ar/docs/Learn" },
      { id: "wd2", title: "React.js توثيق رسمي بالعربية", author: "Meta", description: "التوثيق الرسمي لمكتبة React لبناء واجهات المستخدم", url: "https://ar.react.dev/" },
      { id: "wd3", title: "Eloquent JavaScript", author: "Marijn Haverbeke", description: "كتاب مجاني شامل لتعلم جافاسكريبت الحديثة", url: "https://eloquentjavascript.net/" },
      { id: "wd4", title: "تعلم CSS بالعربية", author: "أكاديمية حسوب", description: "دليل شامل لتعلم CSS وتنسيق صفحات الويب", url: "https://wiki.hsoub.com/CSS" },
    ],
  },
  {
    id: "app-development", title: "تطوير التطبيقات", description: "بناء تطبيقات الهاتف المحمول لنظامي Android و iOS", icon: "Smartphone",
    books: [
      { id: "ad1", title: "تعلم فلاتر Flutter بالعربي", author: "Connect4Techs", description: "كتاب شامل لبناء تطبيقات متعددة المنصات باستخدام Flutter", url: "https://connect4techs.com/%D9%83%D8%AA%D8%A7%D8%A8-%D8%AA%D8%B9%D9%84%D9%85-%D9%81%D9%84%D8%A7%D8%AA%D8%B1flutter-%D8%A8%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A-pdf/" },
      { id: "ad2", title: "Flutter Documentation", author: "Google", description: "التوثيق الرسمي لإطار عمل Flutter لتطوير التطبيقات", url: "https://docs.flutter.dev/" },
      { id: "ad3", title: "Kotlin Documentation", author: "JetBrains", description: "التوثيق الرسمي للغة Kotlin لتطوير تطبيقات Android", url: "https://kotlinlang.org/docs/home.html" },
      { id: "ad4", title: "React Native Documentation", author: "Meta", description: "التوثيق الرسمي لإطار React Native لتطوير التطبيقات", url: "https://reactnative.dev/docs/getting-started" },
    ],
  },
  {
    id: "game-development", title: "تطوير الألعاب", description: "تصميم وبرمجة ألعاب الفيديو باستخدام محركات الألعاب", icon: "Gamepad2",
    books: [
      { id: "gd1", title: "تعلم برمجة الألعاب بمحرك Unity3D", author: "عماد عارف التوي", description: "كتاب من جزئين لتعلم تطوير الألعاب باستخدام Unity و C#", url: "https://books-library.website/free-609656673-download" },
      { id: "gd2", title: "Unreal Engine Documentation", author: "Epic Games", description: "التوثيق الرسمي لمحرك Unreal Engine لتطوير الألعاب", url: "https://docs.unrealengine.com/" },
      { id: "gd3", title: "Unity Learn", author: "Unity Technologies", description: "منصة Unity التعليمية الرسمية مع دروس ومشاريع عملية", url: "https://learn.unity.com/" },
      { id: "gd4", title: "Godot Engine Documentation", author: "Godot Community", description: "توثيق محرك Godot المجاني والمفتوح المصدر", url: "https://docs.godotengine.org/en/stable/" },
    ],
  },
  {
    id: "animation", title: "الرسوم المتحركة", description: "إنشاء الرسوم المتحركة ثنائية وثلاثية الأبعاد", icon: "Clapperboard",
    books: [
      { id: "an1", title: "Blender Documentation", author: "Blender Foundation", description: "التوثيق الرسمي لبرنامج Blender للنمذجة والتحريك ثلاثي الأبعاد", url: "https://docs.blender.org/manual/en/latest/" },
      { id: "an2", title: "Blender Fundamentals", author: "Blender Foundation", description: "سلسلة تعليمية رسمية لأساسيات Blender", url: "https://www.blender.org/support/tutorials/" },
      { id: "an3", title: "The Book of Shaders", author: "Patricio Gonzalez Vivo", description: "دليل تفاعلي لتعلم برمجة الرسوميات والشيدرز", url: "https://thebookofshaders.com/" },
      { id: "an4", title: "Animator's Survival Kit - Resources", author: "Richard Williams", description: "موارد ومبادئ الرسوم المتحركة الكلاسيكية", url: "https://www.animatorislandtutorials.com/" },
    ],
  },
  {
    id: "systems", title: "استخدام الأنظمة", description: "أنظمة التشغيل وإدارة البنية التحتية التقنية", icon: "Monitor",
    books: [
      { id: "sy1", title: "الإدارة المتقدمة لجنو/لينكس", author: "كتب عربية حرة", description: "كتاب متقدم في إدارة خوادم Linux وسطر الأوامر", url: "https://librebooks.org/gnu-linux-advanced-administration/" },
      { id: "sy2", title: "إدارة اللينكس", author: "أحمد نجيب الشهاوي", description: "كتاب شامل عن إدارة نظام Linux", url: "https://www.alarabimag.com/books/108-%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%84%D9%8A%D9%86%D9%83%D8%B3.html" },
      { id: "sy3", title: "AWS Documentation", author: "Amazon", description: "التوثيق الرسمي لخدمات الحوسبة السحابية من أمازون", url: "https://docs.aws.amazon.com/" },
      { id: "sy4", title: "Azure Documentation", author: "Microsoft", description: "التوثيق الرسمي لمنصة Microsoft Azure السحابية", url: "https://learn.microsoft.com/en-us/azure/" },
    ],
  },
  {
    id: "tech-support", title: "الدعم الفني وإدارة الأنظمة", description: "صيانة الأجهزة والدعم التقني وإدارة البنية التحتية", icon: "Wrench",
    books: [
      { id: "ts1", title: "ITSM.express بالعربية", author: "ITSM Community", description: "إطار عمل لإدارة خدمات تكنولوجيا المعلومات", url: "https://itsm.express/manual-v1.1-AR" },
      { id: "ts2", title: "CompTIA A+ Study Resources", author: "CompTIA", description: "مواد دراسية لشهادة CompTIA A+ في الدعم الفني", url: "https://www.comptia.org/certifications/a" },
      { id: "ts3", title: "Cisco Networking Academy", author: "Cisco", description: "أكاديمية سيسكو لتعلم الشبكات والدعم الفني", url: "https://www.netacad.com/" },
      { id: "ts4", title: "إدارة العمليات في أنظمة التشغيل", author: "عبدالله شحاته", description: "تقنيات تشخيص وحل مشاكل الأجهزة والبرمجيات", url: "https://www.alarabimag.com/books/5793-%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%B9%D9%85%D9%84%D9%8A%D8%A7%D8%AA-%D9%81%D9%8A-%D8%A7%D9%86%D8%B8%D9%85%D8%A9-%D8%A7%D9%84%D8%AA%D8%B4%D8%BA%D9%8A%D9%84.html" },
    ],
  },
];

// ===== State =====
let selectedCategory = null;
let searchQuery = "";

// ===== Render =====
function render() {
  const app = document.getElementById("app");
  
  if (selectedCategory) {
    const cat = categories.find(c => c.id === selectedCategory);
    app.innerHTML = renderCategorySection(cat);
    attachCategoryEvents();
  } else {
    app.innerHTML = renderHome();
    attachHomeEvents();
  }
}

function renderHome() {
  const filtered = categories.filter(c =>
    c.title.includes(searchQuery) ||
    c.description.includes(searchQuery) ||
    c.books.some(b => b.title.includes(searchQuery) || b.author.includes(searchQuery))
  );
  const totalBooks = categories.reduce((sum, c) => sum + c.books.length, 0);

  return `
    <div class="gradient-mesh" style="min-height:100vh">
      <header class="header glass-card">
        <div class="container">
          <div class="header-logo">
            <div class="header-icon neon-border" style="color:hsl(var(--primary))">${icons.Library}</div>
             <h2 class="header-title"><span class="neon-text">DataCore</span> Library</h2>
          </div>
          <div class="header-stats">
            ${icons.BookOpen}
            <span>${totalBooks} كتاب</span>
            <span style="margin:0 0.25rem">•</span>
            <span>${categories.length} قسم</span>
          </div>
        </div>
      </header>

      <section class="hero">
        <div class="hero-blob hero-blob-1 animate-pulse-glow"></div>
        <div class="hero-blob hero-blob-2 animate-pulse-glow"></div>
        <div class="container" style="position:relative;z-index:10">
          <div class="hero-badge glass-card neon-border">
            <span class="hero-badge-dot animate-pulse-glow"></span>
            مكتبة متخصصة في تكنولوجيا المعلومات
          </div>
          <h1>
            المكتبة الإلكترونية<br/>
            <span class="neon-text">لتكنولوجيا المعلومات</span>
          </h1>
          <p class="hero-desc">اكتشف مجموعة شاملة من الكتب العربية في مختلف مجالات تكنولوجيا المعلومات</p>
          <div class="search-wrap">
            ${icons.Search}
            <input id="searchInput" type="text" class="search-input" placeholder="ابحث عن كتاب أو قسم..." value="${searchQuery}" />
          </div>
        </div>
      </section>

      <section class="categories-section">
        <div class="container">
          <h2>تصفح الأقسام</h2>
          <div class="categories-grid">
            ${filtered.map(c => renderCategoryCard(c)).join("")}
          </div>
          ${filtered.length === 0 ? '<div class="empty-state">لم يتم العثور على نتائج</div>' : ''}
        </div>
      </section>

      <footer class="footer">
        <div class="container">
        <p>DataCore Library — مرجعك الشامل في تكنولوجيا المعلومات</p>
        </div>
      </footer>
    </div>
  `;
}

function renderCategoryCard(cat) {
  const gradClass = gradientMap[cat.id] || "grad-blue-cyan";
  return `
    <div class="category-card glass-card" data-category="${cat.id}">
      <div class="category-card-icon ${gradClass}" style="color:hsl(var(--primary))">
        ${icons[cat.icon] || ""}
      </div>
      <h3>${cat.title}</h3>
      <p>${cat.description}</p>
      <div class="category-card-meta">
        <span>${cat.books.length} كتاب</span>
        <span class="sep">•</span>
        <span style="color:hsl(var(--muted-foreground))">اضغط للتصفح</span>
      </div>
    </div>
  `;
}

function renderCategorySection(cat) {
  const gradClass = gradientMap[cat.id] || "grad-blue-cyan";
  return `
    <div class="gradient-mesh" style="min-height:100vh">
      <div class="container" style="padding-top:2rem;padding-bottom:2rem">
        <button class="back-btn" id="backBtn">
          ${icons.ArrowRight}
          العودة للأقسام
        </button>
        <div class="category-header">
          <div class="category-header-icon ${gradClass}" style="color:hsl(var(--primary))">
            ${icons[cat.icon] || ""}
          </div>
          <div>
            <h1>${cat.title}</h1>
            <p>${cat.description}</p>
          </div>
        </div>
        <div class="books-grid">
          ${cat.books.map(b => renderBookCard(b)).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderBookCard(book) {
  return `
    <a href="${book.url}" target="_blank" rel="noopener noreferrer" class="book-card glass-card">
      <div class="book-card-inner">
        <div class="book-card-thumb neon-border" style="color:hsl(var(--primary))">
          ${icons.BookOpenLg}
        </div>
        <div class="book-card-content">
          <div class="book-card-title-row">
            <h3>${book.title}</h3>
            <span class="ext-icon">${icons.ExternalLink}</span>
          </div>
          <p class="book-card-author">${book.author}</p>
          <p class="book-card-desc">${book.description}</p>
        </div>
      </div>
    </a>
  `;
}

// ===== Events =====
function attachHomeEvents() {
  const input = document.getElementById("searchInput");
  if (input) {
    input.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      render();
      // Re-focus and restore cursor
      const newInput = document.getElementById("searchInput");
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(searchQuery.length, searchQuery.length);
      }
    });
  }

  document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
      selectedCategory = card.dataset.category;
      render();
      window.scrollTo(0, 0);
    });
  });
}

function attachCategoryEvents() {
  const backBtn = document.getElementById("backBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      selectedCategory = null;
      render();
    });
  }
}

// ===== Init =====
render();
