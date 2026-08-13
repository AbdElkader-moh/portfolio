export interface StatItem {
  value: string;
  label: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  location: string;
  detail?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export interface ProjectItem {
  name: string;
  period: string;
  description: string;
  points: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  icon: string;
  skills: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'mail' | 'github' | 'linkedin';
}

export interface PortfolioContent {
  nav: {
    links: { label: string; href: string }[];
    cta: string;
    themeToggleToLight: string;
    themeToggleToDark: string;
    langToggle: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Plain: string;
    titleLine2Gradient: string;
    lead: string;
    ctaProjects: string;
    ctaContact: string;
    ctaCV: string;
    stats: StatItem[];
    scrollAria: string;
  };
  about: {
    eyebrow: string;
    titlePlain: string;
    titleGradient: string;
    bio: string;
    languagesTitle: string;
    languages: LanguageItem[];
    education: EducationItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ProjectItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    lead: string;
    groups: SkillGroup[];
  };
  contact: {
    eyebrow: string;
    titlePlain: string;
    titleGradient: string;
    lead: string;
    ctaSayHello: string;
    links: SocialLink[];
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const CONTENT: Record<'en' | 'ar', PortfolioContent> = {
  en: {
    nav: {
      links: [
        { label: 'About', href: '#about' },
        { label: 'Experience', href: '#experience' },
        { label: 'Projects', href: '#projects' },
        { label: 'Skills', href: '#skills' },
        { label: 'Contact', href: '#contact' },
      ],
      cta: "Let's talk",
      themeToggleToLight: 'Switch to light mode',
      themeToggleToDark: 'Switch to dark mode',
      langToggle: 'العربية',
    },
    hero: {
      eyebrow: 'Backend Software Engineer',
      titleLine1: 'Building backend systems',
      titleLine2Plain: 'that ',
      titleLine2Gradient: 'actually hold up.',
      lead: "I'm Abdelkader Abouakkada — a computer engineering graduate and backend engineer who designs scalable, microservices-based systems with Java, Spring Boot, and Docker. I hold a dual degree between Alexandria and Northampton, and I've been shipping real APIs along the way.",
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch',
      ctaCV: 'Download CV',
      stats: [
        { value: '3.95', label: 'GPA' },
        { value: '2', label: 'Dual degrees' },
        { value: '13+', label: 'REST APIs shipped' },
        { value: '2', label: 'Internships' },
      ],
      scrollAria: 'Scroll to about section',
    },
    about: {
      eyebrow: 'About',
      titlePlain: 'Foundation first, ',
      titleGradient: 'shipping always.',
      bio: "I'm a backend-focused software engineer with a solid foundation in computer engineering and hands-on experience designing scalable, microservices-based backend systems using Java and Spring Boot. I like turning ambiguous requirements into RESTful APIs, clean data models, and pipelines that deploy themselves — with Docker and CI/CD doing the boring parts so the architecture can stay the interesting part. I'm looking to join a dynamic engineering team and keep growing as a backend developer.",
      languagesTitle: 'Languages',
      languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'English', level: 'Fluent' },
        { name: 'German', level: 'A2' },
      ],
      education: [
        {
          school: 'Arab Academy for Science and Technology',
          degree: 'B.Sc. Computer Engineering',
          period: 'Sep 2021 – Jul 2026',
          location: 'Alexandria, Egypt',
          detail: 'Graduated · GPA 3.95',
        },
        {
          school: 'University of Northampton',
          degree: 'B.Sc. Computer Engineering (Dual Degree)',
          period: 'Sep 2023 – Jul 2026',
          location: 'Northampton, England',
          detail: 'Graduated',
        },
      ],
    },
    experience: {
      eyebrow: 'Experience',
      title: "Where I've been building.",
      lead: 'Two internships, one recurring theme: turning specs into APIs that survive contact with real traffic.',
      items: [
        {
          company: 'DXC Technology',
          role: 'Software Engineer Intern',
          period: 'May 2026 – Jul 2026',
          location: 'Alexandria, Egypt',
          points: [
            'Built RESTful APIs in Spring Boot to ingest and serve simulated IoT sensor data (traffic, air pollution, street lighting), with scheduled jobs generating new readings every 1–5 minutes.',
            'Designed PostgreSQL/MySQL schemas with enum-constrained fields and implemented a configurable threshold engine to trigger real-time alerts and notifications.',
            'Containerized backend, frontend, and database services with Docker and built a Jenkins CI/CD pipeline for automated build, test, and deployment.',
            'Designed and implemented an OpenShift deployment pipeline for containerized services.',
            'Validated API correctness with Postman test suites and contributed to Selenium-based frontend regression testing.',
          ],
        },
        {
          company: 'Ejada',
          role: 'Software Engineer Intern',
          period: 'Jul 2025 – Aug 2025',
          location: 'Alexandria, Egypt',
          points: [
            'Developed 8 RESTful APIs using Spring Boot, following clean architecture principles.',
            'Integrated backend services across a 4-microservice architecture using Eureka Server, Spring Cloud, and Docker.',
            'Designed and documented API endpoints with Swagger for easy testing and client integration.',
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Projects',
      title: "Things I've shipped.",
      lead: 'A couple of systems that went from architecture diagram to running containers.',
      items: [
        {
          name: 'IoT Monitoring System',
          period: 'Spring 2026',
          description:
            'A full-stack environmental and traffic monitoring platform with real-time dashboards, filtering, sorting, and threshold-based alerts.',
          points: [
            'REST APIs and scheduled jobs simulate and persist sensor readings (traffic, air pollution, street lighting) on a 1–5 minute cycle.',
            'Containerized all services with Docker; Jenkins CI/CD pipeline automates build, test, and deployment.',
            'Backend and frontend test coverage via Postman API tests and Selenium (Page Object Model) UI regression tests.',
          ],
          tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Jenkins', 'Selenium'],
        },
        {
          name: 'Virtual Bank System',
          period: 'Jul 2025',
          description:
            'A distributed virtual banking system built as 5 Spring Boot microservices, following a domain-driven microservices architecture.',
          points: [
            'Configured a WSO2 API Gateway exposing 4 public APIs and 1 API product.',
            'Tested all endpoints with Postman and validated inter-service communication using WebClient and asynchronous flows.',
          ],
          tags: ['Java', 'Spring Boot', 'WSO2', 'SQL', 'Kafka', 'Postman'],
        },
      ],
    },
    skills: {
      eyebrow: 'Toolkit',
      title: 'What I build with.',
      lead: 'The stack I reach for when turning a spec into a running service.',
      groups: [
        { title: 'Backend', icon: '◆', skills: ['Java', 'Spring Boot', 'Spring Cloud', 'REST APIs', 'Microservices'] },
        { title: 'Data', icon: '▤', skills: ['SQL', 'PostgreSQL', 'MySQL', 'Kafka'] },
        { title: 'DevOps & Tooling', icon: '◈', skills: ['Docker', 'Jenkins', 'CI/CD', 'OpenShift', 'Git'] },
        { title: 'API & Integration', icon: '◇', skills: ['Postman', 'Swagger', 'WSO2', 'Eureka Server'] },
        {
          title: 'Soft Skills',
          icon: '◎',
          skills: ['Self-motivated', 'Leadership', 'Communication', 'Teamwork', 'Critical thinking'],
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      titlePlain: "Let's build something ",
      titleGradient: 'worth deploying.',
      lead: 'Open to backend engineering roles, internships, and interesting problems. The fastest way to reach me is email.',
      ctaSayHello: 'Say hello',
      links: [
        { label: 'abdelkader112002@gmail.com', href: 'mailto:abdelkader112002@gmail.com', icon: 'mail' },
        { label: 'github.com/AbdElkader-moh', href: 'https://github.com/AbdElkader-moh', icon: 'github' },
        {
          label: 'linkedin.com/in/abdelkader-abouakkada',
          href: 'https://www.linkedin.com/in/abdelkader-abouakkada-b02616298/',
          icon: 'linkedin',
        },
      ],
    },
    footer: {
      copyright: '© {year} Abdelkader Abouakkada. Built with Angular.',
      backToTop: 'Back to top ↑',
    },
  },

  ar: {
    nav: {
      links: [
        { label: 'نبذة', href: '#about' },
        { label: 'الخبرة', href: '#experience' },
        { label: 'المشاريع', href: '#projects' },
        { label: 'الأدوات', href: '#skills' },
        { label: 'تواصل', href: '#contact' },
      ],
      cta: 'لنتحدث',
      themeToggleToLight: 'التبديل إلى الوضع الفاتح',
      themeToggleToDark: 'التبديل إلى الوضع الداكن',
      langToggle: 'English',
    },
    hero: {
      eyebrow: 'مهندس برمجيات Backend',
      titleLine1: 'أبني أنظمة خلفية',
      titleLine2Plain: '',
      titleLine2Gradient: 'تصمد فعلاً في الإنتاج.',
      lead: 'أنا عبدالقادر أبوعكادة، خريج هندسة حاسوب ومهندس Backend، أُصمم أنظمة قابلة للتوسّع بمعمارية microservices باستخدام Java وSpring Boot وDocker. أحمل درجة جامعية مزدوجة بين الإسكندرية ونورثهامبتون، وبنيت واجهات برمجية (APIs) حقيقية على طول الطريق.',
      ctaProjects: 'المشاريع',
      ctaContact: 'تواصل معي',
      ctaCV: 'تحميل السيرة الذاتية',
      stats: [
        { value: '3.95', label: 'المعدل التراكمي' },
        { value: '2', label: 'شهادتان جامعيتان' },
        { value: '13+', label: 'واجهة API' },
        { value: '2', label: 'فترات تدريب' },
      ],
      scrollAria: 'الانتقال إلى قسم نبذة',
    },
    about: {
      eyebrow: 'نبذة',
      titlePlain: 'الأساس أولاً، ',
      titleGradient: 'والإنجاز دائمًا.',
      bio: 'أنا مهندس برمجيات متخصص في الـ Backend، ولديّ أساس متين في هندسة الحاسوب وخبرة عملية في تصميم أنظمة خلفية قابلة للتوسّع بمعمارية microservices باستخدام Java وSpring Boot. أستمتع بتحويل المتطلبات غير الواضحة إلى واجهات RESTful ونماذج بيانات نظيفة وخطوط بناء تُنشر نفسها تلقائيًا، بينما يتكفّل Docker وCI/CD بالجزء الروتيني ليبقى التركيز على المعمارية. أتطلّع للانضمام إلى فريق هندسي طموح ومواصلة النمو كمطوّر Backend.',
      languagesTitle: 'اللغات',
      languages: [
        { name: 'العربية', level: 'اللغة الأم' },
        { name: 'الإنجليزية', level: 'بطلاقة' },
        { name: 'الألمانية', level: 'A2' },
      ],
      education: [
        {
          school: 'الأكاديمية العربية للعلوم والتكنولوجيا',
          degree: 'بكالوريوس هندسة حاسوب',
          period: 'سبتمبر 2021 – يوليو 2026',
          location: 'الإسكندرية، مصر',
          detail: 'تخرّج · المعدل 3.95',
        },
        {
          school: 'جامعة نورثهامبتون',
          degree: 'بكالوريوس هندسة حاسوب (درجة مزدوجة)',
          period: 'سبتمبر 2023 – يوليو 2026',
          location: 'نورثهامبتون، إنجلترا',
          detail: 'تخرّج',
        },
      ],
    },
    experience: {
      eyebrow: 'الخبرة',
      title: 'أماكن عملت بها.',
      lead: 'فترتا تدريب، وفكرة واحدة متكررة: تحويل المتطلبات إلى واجهات API تصمد أمام الاستخدام الحقيقي.',
      items: [
        {
          company: 'DXC Technology',
          role: 'مهندس برمجيات متدرب',
          period: 'مايو 2026 – يوليو 2026',
          location: 'الإسكندرية، مصر',
          points: [
            'بناء واجهات RESTful باستخدام Spring Boot لاستقبال وعرض بيانات حساسات إنترنت الأشياء (المرور، تلوث الهواء، إنارة الشوارع)، مع مهام مجدولة تولّد قراءات جديدة كل 1–5 دقائق.',
            'تصميم قواعد بيانات PostgreSQL/MySQL بحقول مقيّدة بقيم Enum، وبناء محرك عتبات قابل للتهيئة لإطلاق تنبيهات وإشعارات لحظية.',
            'احتواء خدمات الـ backend والـ frontend وقاعدة البيانات باستخدام Docker، وبناء خط Jenkins CI/CD للبناء والاختبار والنشر التلقائي.',
            'تصميم وتنفيذ خط نشر على OpenShift للخدمات المُحتواة (containerized).',
            'التحقق من صحة الواجهات عبر مجموعات اختبار Postman، والمساهمة في اختبارات الانحدار للواجهة باستخدام Selenium.',
          ],
        },
        {
          company: 'Ejada',
          role: 'مهندس برمجيات متدرب',
          period: 'يوليو 2025 – أغسطس 2025',
          location: 'الإسكندرية، مصر',
          points: [
            'تطوير 8 واجهات RESTful باستخدام Spring Boot وفق مبادئ العمارة النظيفة (Clean Architecture).',
            'دمج خدمات الـ backend ضمن معمارية من 4 خدمات مصغّرة (microservices) باستخدام Eureka Server وSpring Cloud وDocker.',
            'تصميم وتوثيق نقاط النهاية (endpoints) باستخدام Swagger لتسهيل الاختبار والتكامل مع العملاء.',
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'المشاريع',
      title: 'أشياء قمت ببنائها.',
      lead: 'نظامان انتقلا من مخطط معماري إلى حاويات (containers) تعمل فعليًا.',
      items: [
        {
          name: 'نظام مراقبة إنترنت الأشياء (IoT)',
          period: 'ربيع 2026',
          description:
            'منصة متكاملة لمراقبة البيئة والمرور، بلوحات تحكم لحظية وفرز وتصفية وتنبيهات قائمة على عتبات محددة.',
          points: [
            'واجهات REST ومهام مجدولة تحاكي وتخزّن قراءات الحساسات (المرور، تلوث الهواء، إنارة الشوارع) كل 1–5 دقائق.',
            'احتواء كل الخدمات باستخدام Docker، وخط Jenkins CI/CD يؤتمت البناء والاختبار والنشر.',
            'تغطية اختبارية للـ backend والـ frontend عبر اختبارات Postman واختبارات انحدار الواجهة بأسلوب Page Object Model في Selenium.',
          ],
          tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Jenkins', 'Selenium'],
        },
        {
          name: 'نظام بنك افتراضي',
          period: 'يوليو 2025',
          description: 'نظام مصرفي افتراضي موزّع مبني من 5 خدمات مصغّرة بـ Spring Boot، وفق معمارية Domain-Driven.',
          points: [
            'إعداد بوابة WSO2 API Gateway بأربع واجهات عامة ومنتج API واحد.',
            'اختبار كل نقاط النهاية باستخدام Postman، والتحقق من التواصل بين الخدمات عبر WebClient وتدفقات غير متزامنة.',
          ],
          tags: ['Java', 'Spring Boot', 'WSO2', 'SQL', 'Kafka', 'Postman'],
        },
      ],
    },
    skills: {
      eyebrow: 'الأدوات',
      title: 'ما أستخدمه في البناء.',
      lead: 'الحزمة التقنية التي ألجأ إليها لتحويل المتطلبات إلى خدمة تعمل فعليًا.',
      groups: [
        {
          title: 'Backend',
          icon: '◆',
          skills: ['Java', 'Spring Boot', 'Spring Cloud', 'واجهات REST', 'معمارية Microservices'],
        },
        { title: 'البيانات', icon: '▤', skills: ['SQL', 'PostgreSQL', 'MySQL', 'Kafka'] },
        { title: 'DevOps والأدوات', icon: '◈', skills: ['Docker', 'Jenkins', 'CI/CD', 'OpenShift', 'Git'] },
        { title: 'الواجهات والتكامل', icon: '◇', skills: ['Postman', 'Swagger', 'WSO2', 'Eureka Server'] },
        {
          title: 'المهارات الشخصية',
          icon: '◎',
          skills: ['الدافعية الذاتية', 'القيادة', 'التواصل', 'العمل الجماعي', 'التفكير النقدي'],
        },
      ],
    },
    contact: {
      eyebrow: 'تواصل',
      titlePlain: 'لنبنِ شيئًا ',
      titleGradient: 'يستحق النشر.',
      lead: 'منفتح على فرص هندسة الـ Backend والتدريب والمشكلات المثيرة للاهتمام. أسرع طريقة للتواصل معي هي البريد الإلكتروني.',
      ctaSayHello: 'راسلني',
      links: [
        { label: 'abdelkader112002@gmail.com', href: 'mailto:abdelkader112002@gmail.com', icon: 'mail' },
        { label: 'github.com/AbdElkader-moh', href: 'https://github.com/AbdElkader-moh', icon: 'github' },
        {
          label: 'linkedin.com/in/abdelkader-abouakkada',
          href: 'https://www.linkedin.com/in/abdelkader-abouakkada-b02616298/',
          icon: 'linkedin',
        },
      ],
    },
    footer: {
      copyright: '© {year} عبدالقادر أبوعكادة. بُني باستخدام Angular.',
      backToTop: 'العودة للأعلى ↑',
    },
  },
};
