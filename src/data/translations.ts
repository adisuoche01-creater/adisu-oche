import type { ProjectCategory, SkillCategoryKey } from './portfolioData';

export type LanguageCode = 'en' | 'am' | 'om';

export interface LanguageOption {
  code: LanguageCode;
  shortCode: string;
  regionTag: string;
  nativeName: string;
  englishName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortCode: 'EN', regionTag: 'US', nativeName: 'English', englishName: 'English' },
  { code: 'am', shortCode: 'አማ', regionTag: 'ET', nativeName: 'አማርኛ', englishName: 'Amharic' },
  { code: 'om', shortCode: 'OM', regionTag: 'ET', nativeName: 'Afaan Oromoo', englishName: 'Oromo' },
];

export interface ProjectTranslation {
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

export interface TranslationContent {
  nav: {
    about: string;
    projects: string;
    skills: string;
    education: string;
    certifications: string;
    contact: string;
    resume: string;
    menuLabel: string;
    closeMenu: string;
    languageMenuTitle: string;
    languageCount: string;
    themeLight: string;
    themeDark: string;
    cliLabel: string;
    searchShortcut: string;
  };
  hero: {
    universityKicker: string;
    greetingPrefix: string;
    nameHighlight: string;
    roles: string[];
    summary: string;
    locationText: string;
    selectedWorksBtn: string;
    resumePdfBtn: string;
    contactBtn: string;
    portraitStatus: string;
    portraitRole: string;
    portraitAlt: string;
    stats: {
      cgpaLabel: string;
      cgpaSub: string;
      projectsLabel: string;
      projectsSub: string;
      certsLabel: string;
      certsSub: string;
      downloadsLabel: string;
      downloadsSub: string;
    };
  };
  about: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    p1: string;
    p2: string;
    facts: {
      fieldLabel: string;
      fieldValue: string;
      levelLabel: string;
      levelValue: string;
      universityLabel: string;
      universityValue: string;
      goalLabel: string;
      goalValue: string;
    };
    services: {
      title: string;
      description: string;
    }[];
  };
  projects: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    categoryLabel: string;
    allTab: string;
    categoryNames: Record<ProjectCategory, string>;
    featuredLabel: string;
    searchPlaceholder: string;
    showingCount: (visible: number, total: number) => string;
    emptyState: string;
    clearFilters: string;
    viewDetails: string;
    closeModal: string;
    clearanceMockup: {
      headerTitle: string;
      library: string;
      finance: string;
      department: string;
      clearedStatus: string;
      pendingStatus: string;
      platformTag: string;
      trackerCaption: string;
    };
    items: Record<string, ProjectTranslation>;
  };
  skills: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    radarKicker: string;
    radarHeading: string;
    radarShortLabels: Record<SkillCategoryKey, string>;
    categories: Record<SkillCategoryKey, string>;
    searchPlaceholder: string;
    domainMasterySuffix: string;
    domainMasterySummary: (count: number) => string;
    averageLevelLabel: string;
    masteryUnit: string;
    levels: {
      expert: string;
      advanced: string;
      proficient: string;
      intermediate: string;
    };
    emptyState: string;
  };
  github: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    viewGithub: string;
    periodLast: string;
    period2026: string;
    stats: {
      reposLabel: string;
      reposSub: string;
      activeDaysLabel: string;
      activeDaysSub: string;
      contributionsLabel: string;
      lastPeriodSub: string;
      streakLabel: string;
      streakUnit: string;
      streakSub: string;
    };
    contributionsSummary: (total: number, periodText: string) => string;
    hoverHint: string;
    lessLabel: string;
    moreLabel: string;
    daysShort: [string, string, string];
    monthsShort: string[];
  };
  education: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    universityLocation: string;
    degreeTitle: string;
    cgpaLabel: string;
    courseworkHeading: string;
    coursework: string[];
    careerFocusHeading: string;
    careerFocus: string[];
    communityHeading: string;
    codersOrg: string;
    codersTitle: string;
    codersDesc: string;
    codersTags: string[];
    portfolioOrg: string;
    portfolioTitle: string;
    portfolioDesc: string;
    portfolioTags: string[];
  };
  certs: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    certificateLabel: string;
    viewLabel: string;
    items: Record<string, { title: string; issuer: string }>;
  };
  workflow: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  faq: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  cta: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    emailBtn: string;
    telegramBtn: string;
    formBtn: string;
  };
  contact: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    copiedLabel: string;
    copyLabel: string;
    profilesHeading: string;
    qrAlt: string;
    qrCaption: string;
    formHeading: string;
    requiredNote: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    minCharsHint: (count: number) => string;
    validationError: string;
    submitBtn: string;
    submitHelper: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
  cli: {
    title: string;
    welcome: string;
    inputPlaceholder: string;
    unknownCommand: string;
    helpText: string;
    aboutText: string;
  };
  commandPalette: {
    placeholder: string;
    noResults: string;
    goTo: string;
    toggleTheme: string;
    openCli: string;
    sendEmail: string;
    openGithub: string;
    openResume: string;
    projectPrefix: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationContent> = {
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      certifications: 'Certifications',
      contact: 'Contact',
      resume: 'Resume',
      menuLabel: 'Open menu',
      closeMenu: 'Close menu',
      languageMenuTitle: 'Language',
      languageCount: '3 Languages',
      themeLight: 'Light',
      themeDark: 'Dark',
      cliLabel: 'Terminal CLI',
      searchShortcut: 'Quick Jump (Ctrl+K)',
    },
    hero: {
      universityKicker: 'Werabe University IT Student · CGPA 3.33 / 4.0',
      greetingPrefix: "Hi, I'm",
      nameHighlight: 'Adisu Oche.',
      roles: [
        'Full-Stack Developer',
        'Database Developer',
        'Android Developer',
        'Future System Administrator',
      ],
      summary:
        'I am an Information Technology student passionate about building useful digital products, developing frontend and backend applications, and understanding the systems that keep technology running. My long-term goal is to become a System Administrator.',
      locationText: 'Wolaita Sodo, Ethiopia',
      selectedWorksBtn: 'Selected works',
      resumePdfBtn: 'Resume PDF',
      contactBtn: 'Contact me',
      portraitStatus: 'Open to roles',
      portraitRole: 'Werabe University · IT Student',
      portraitAlt: 'Portrait of Adisu Oche Zemedkun',
      stats: {
        cgpaLabel: 'Academic CGPA',
        cgpaSub: 'B.Sc. IT · in progress',
        projectsLabel: 'Projects built',
        projectsSub: 'Web, Android & Databases',
        certsLabel: 'Certifications',
        certsSub: 'Online platforms',
        downloadsLabel: 'Play Store downloads',
        downloadsSub: 'Android apps',
      },
    },
    about: {
      kicker: 'Get to know me',
      headingLead: 'About',
      headingAccent: 'Me',
      p1: 'My name is Adisu Oche Zemedkun. I am a fourth-year Information Technology student at Werabe University, Ethiopia. I am interested in software development, web technologies, databases, computer networks and practical IT support.',
      p2: 'I am developing skills across frontend and backend web development while building a foundation in systems and networking, aiming to contribute to dependable technology services.',
      facts: {
        fieldLabel: 'Field',
        fieldValue: 'Information Technology',
        levelLabel: 'Level',
        levelValue: 'Fourth Year',
        universityLabel: 'University',
        universityValue: 'Werabe University',
        goalLabel: 'Goal',
        goalValue: 'System Administrator',
      },
      services: [
        {
          title: 'Web Development',
          description: 'Responsive websites and web apps with HTML, CSS, JavaScript and PHP.',
        },
        {
          title: 'Database Systems',
          description: 'Designing and managing MySQL-backed management systems.',
        },
        {
          title: 'Android Apps',
          description: 'Building Android applications such as the WRU Clearance App.',
        },
        {
          title: 'IT Support & Networking',
          description: 'Troubleshooting, Windows administration and networking basics.',
        },
      ],
    },
    projects: {
      kicker: '01. Selected works',
      headingLead: 'Featured',
      headingAccent: 'Projects & Systems',
      subtitle: 'Android applications, web platforms and database management systems',
      categoryLabel: 'Category',
      allTab: 'All',
      categoryNames: {
        Android: 'Android',
        'Web App': 'Web App',
        Database: 'Database',
      },
      featuredLabel: 'Featured',
      searchPlaceholder: 'Search title, tech, or summary…',
      showingCount: (visible, total) => `Showing ${visible} of ${total} projects`,
      emptyState: 'No projects matched your current filter.',
      clearFilters: 'Reset filters',
      viewDetails: 'View details',
      closeModal: 'Close',
      clearanceMockup: {
        headerTitle: 'WRU Clearance',
        library: 'Library',
        finance: 'Finance',
        department: 'Dept',
        clearedStatus: 'Cleared',
        pendingStatus: 'Pending',
        platformTag: 'Android Java',
        trackerCaption: 'Student Clearance Tracker',
      },
      items: {
        'wru-clearance': {
          title: 'WRU Clearance App',
          subtitle: 'Android Student Clearance App',
          description:
            'Android app that helps students at Werabe University request and track their clearance from the library, finance and department.',
          metric: 'Tracks clearance status across departments',
        },
        'library-ms': {
          title: 'Library Management System',
          subtitle: 'Web-Based Library Administration',
          description:
            'Database-backed library project for book catalogues, member records, borrowing and returns, searching and availability.',
          metric: 'Books, members, borrowing and returns',
        },
        'school-ms': {
          title: 'School Management System',
          subtitle: 'Web-Based School Administration',
          description:
            'Manages students, teachers, classes and records in a structured database with simple CRUD operations.',
          metric: 'Student, teacher and class records',
        },
        'bank-ms': {
          title: 'Bank Management System',
          subtitle: 'Banking Records & Transactions',
          description:
            'Organizes customer and account information and models deposits, withdrawals, balance enquiries and transaction records.',
          metric: 'Accounts, deposits and withdrawals',
        },
        'hotel-ms': {
          title: 'Hotel Management System',
          subtitle: 'Booking & Billing System',
          description:
            'Handles room records, guest check-in and check-out, bookings and billing in a structured database.',
          metric: 'Rooms, guests, bookings and billing',
        },
        'pharmacy-ms': {
          title: 'Pharmacy Management System',
          subtitle: 'Medicine Inventory System',
          description:
            'Tracks medicine stock, suppliers, sales and expiry records so a pharmacy can manage its inventory.',
          metric: 'Stock, suppliers, sales and expiry',
        },
        'hospital-ms': {
          title: 'Hospital Management System',
          subtitle: 'Patient & Appointment Records',
          description:
            'Manages patient, doctor, appointment and treatment records in one organized database system.',
          metric: 'Patients, doctors and appointments',
        },
        'university-field-selection': {
          title: 'University & Field Selection Information System',
          subtitle: 'University Info & Field Guidance',
          description:
            'Web-based platform that provides university information and helps students explore departments and choose a field of study.',
          metric: 'Helps students choose a field of study',
        },
        'employee-ms': {
          title: 'Employee Management System',
          subtitle: 'Staff Records & Attendance',
          description:
            'Manages employee records, departments, positions and attendance in a structured database.',
          metric: 'Employees, departments and attendance',
        },
      },
    },
    skills: {
      kicker: '02. Capabilities',
      headingLead: 'Technical',
      headingAccent: 'Skills & Expertise',
      subtitle: 'Proficiency levels across programming, web development, databases and core IT concepts',
      radarKicker: 'Skill balance',
      radarHeading: 'Strength across domains',
      radarShortLabels: {
        languages: 'Languages',
        frontend: 'Frontend',
        tools: 'Tools & DB',
        core: 'Core IT',
      },
      categories: {
        languages: 'Programming Languages',
        frontend: 'Frameworks & Frontend',
        tools: 'Tools, Databases & Cloud',
        core: 'Core Methodologies & Security',
      },
      searchPlaceholder: 'Search skill…',
      domainMasterySuffix: 'Domain Mastery',
      domainMasterySummary: (count) => `Calculated mean proficiency across ${count} core technologies`,
      averageLevelLabel: 'Average level',
      masteryUnit: 'mastery',
      levels: {
        expert: 'Expert',
        advanced: 'Advanced',
        proficient: 'Proficient',
        intermediate: 'Intermediate',
      },
      emptyState: 'No matching skills found.',
    },
    github: {
      kicker: '03. Open Source',
      headingLead: 'GitHub Development',
      headingAccent: 'Activity & Contributions',
      subtitle: '@adisuoche01-creater · Open-source repositories & full-stack projects',
      viewGithub: 'View GitHub',
      periodLast: 'Last 12 months',
      period2026: '2026',
      stats: {
        reposLabel: 'Total repositories',
        reposSub: 'Public & featured',
        activeDaysLabel: 'Active days',
        activeDaysSub: 'Days with commits',
        contributionsLabel: 'Contributions',
        lastPeriodSub: 'Last 12 months',
        streakLabel: 'Longest streak',
        streakUnit: 'days',
        streakSub: 'Consistent commits',
      },
      contributionsSummary: (total, periodText) => `${total} total contributions recorded ${periodText}`,
      hoverHint: 'Hover any square to inspect date and count',
      lessLabel: 'Less',
      moreLabel: 'More',
      daysShort: ['Mon', 'Wed', 'Fri'],
      monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    education: {
      kicker: '04. Academic Background',
      headingLead: 'Academic Background &',
      headingAccent: 'Leadership',
      subtitle: 'Studying Information Technology at Werabe University with a focus on full-stack development and systems',
      universityLocation: 'Werabe University · Werabe, Ethiopia',
      degreeTitle: 'B.Sc. in Information Technology',
      cgpaLabel: 'CGPA',
      courseworkHeading: 'Core IT coursework',
      coursework: [
        'Data structures & algorithms',
        'Database systems & SQL',
        'Software engineering & system analysis',
        'Web development (client & server side)',
        'Mobile application development (Android)',
        'Computer networking',
        'Object-oriented programming (Java, C#)',
        'Operating systems',
      ],
      careerFocusHeading: 'Career focus',
      careerFocus: [
        'Aspiring System Administrator',
        'Full-stack web & database system development',
      ],
      communityHeading: 'Learning & Community',
      codersOrg: 'Udacity · 2025 – 2026',
      codersTitle: '5 Million Ethiopian Coders',
      codersDesc: 'National learning programme for Ethiopian developers.',
      codersTags: ['Android Developer Fundamentals', 'Data Fundamentals'],
      portfolioOrg: 'Personal projects',
      portfolioTitle: 'Management Systems Portfolio',
      portfolioDesc:
        'Built library, school, bank, hotel, pharmacy, hospital and employee systems plus an Android clearance app.',
      portfolioTags: ['9 featured projects', 'Active GitHub'],
    },
    certs: {
      kicker: '05. Verified Credentials',
      headingLead: 'Industry & Platform',
      headingAccent: 'Certifications',
      subtitle: 'Credentials earned through online learning platforms — click any card to view larger',
      certificateLabel: 'Verified certificate',
      viewLabel: 'Inspect',
      items: {
        'android-fundamentals': {
          title: 'Android Developer Fundamentals',
          issuer: 'Udacity · 5 Million Ethiopian Coders',
        },
        'data-fundamentals': {
          title: 'Global Chapters – Ethiopia – Data Fundamentals',
          issuer: 'Udacity',
        },
      },
    },
    workflow: {
      kicker: 'How I work',
      headingLead: 'My',
      headingAccent: 'Workflow',
      subtitle: 'From idea to a working system in four steps',
      steps: [
        {
          title: '01. Understand',
          description: 'Listen to the requirements, define the users, records and features the system must handle.',
        },
        {
          title: '02. Design',
          description: 'Plan the database structure and sketch a clean, responsive interface before writing code.',
        },
        {
          title: '03. Build',
          description: 'Develop the frontend and backend with HTML, CSS, JavaScript, PHP, Java and MySQL.',
        },
        {
          title: '04. Test & Deliver',
          description: 'Test every feature, fix issues and deliver a reliable, working system.',
        },
      ],
    },
    faq: {
      kicker: 'Good to know',
      headingLead: 'Frequently Asked',
      headingAccent: 'Questions',
      subtitle: 'Quick answers about me and my work',
      items: [
        {
          q: 'What kind of projects do you build?',
          a: 'Database-driven management systems (library, school, bank, hotel, pharmacy, hospital and employee), a web-based university information and field-selection system, and Android apps such as the WRU Clearance App.',
        },
        {
          q: 'Which technologies do you use?',
          a: 'HTML, CSS, JavaScript, PHP, Java, C# and VB.NET for development; MySQL and phpMyAdmin for databases; XAMPP, VS Code, Git & GitHub, Android Studio and Sketchware Pro as tools.',
        },
        {
          q: 'What are you studying?',
          a: 'I am a fourth-year B.Sc. Information Technology student at Werabe University with a CGPA of 3.33 / 4.0. My long-term goal is to become a System Administrator.',
        },
        {
          q: 'How can I contact you?',
          a: 'Email me at adisuoche01@gmail.com, call or WhatsApp +251 930 156 102, message me on Telegram, or use the contact form below. I am based in Wolaita Sodo, Ethiopia.',
        },
        {
          q: 'Where can I get your CV?',
          a: 'Click the “Resume” button at the top of the page to open or download my CV as a PDF.',
        },
      ],
    },
    cta: {
      kicker: 'Open to roles',
      headingLead: "Let's build something",
      headingAccent: 'great together',
      subtitle: 'Have a project, internship or opportunity in mind? I would love to hear about it.',
      emailBtn: 'Send an email',
      telegramBtn: 'Message on Telegram',
      formBtn: 'Use the form',
    },
    contact: {
      kicker: '06. Contact',
      headingLead: 'Get In',
      headingAccent: 'Touch',
      subtitle: 'Open for IT roles, internships and collaborations. Reach out directly or send a message below',
      emailLabel: 'Email address',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Location',
      copiedLabel: 'Copied',
      copyLabel: 'Copy',
      profilesHeading: 'Online profiles',
      qrAlt: 'Portfolio QR code',
      qrCaption: 'Scan to open or save portfolio link',
      formHeading: 'Send Direct Message',
      requiredNote: 'Required fields',
      nameLabel: 'Your full name',
      namePlaceholder: 'e.g. Sara Tesfaye',
      emailInputLabel: 'Your email address',
      emailPlaceholder: 'e.g. sara@company.com',
      subjectLabel: 'Subject / role context',
      subjectPlaceholder: 'e.g. Internship opportunity',
      messageLabel: 'Your message',
      messagePlaceholder: 'Describe your project or opportunity…',
      minCharsHint: (count) => `${count}/10 min chars`,
      validationError: 'Please complete all required fields (minimum 10 characters in message).',
      submitBtn: 'Send message to Adisu',
      submitHelper: 'Opens your email client with the message pre-filled.',
    },
    footer: {
      tagline: 'IT Student · Wolaita Sodo, Ethiopia',
      rights: '© Adisu Oche Zemedkun. All Rights Reserved.',
    },
    cli: {
      title: 'adisu@developer-portfolio:~',
      welcome: "Welcome to Adisu's Developer CLI. Type 'help' to view available commands.",
      inputPlaceholder: "Type 'help', 'about', 'skills', 'projects', 'contact', or 'sudo hire'…",
      unknownCommand: "Unknown command. Type 'help' to see supported commands.",
      helpText: 'Available commands: about, skills, projects, contact, sudo hire, clear',
      aboutText: 'Adisu Oche Zemedkun — 4th-year IT student, Werabe University. Goal: System Administrator.',
    },
    commandPalette: {
      placeholder: 'Search sections, languages, or projects…',
      noResults: 'No matching actions found',
      goTo: 'Jump to',
      toggleTheme: 'Toggle light / dark theme',
      openCli: 'Open developer CLI',
      sendEmail: 'Send email to Adisu',
      openGithub: 'Open GitHub profile',
      openResume: 'Open Resume PDF',
      projectPrefix: 'Project',
    },
  },

  am: {
    nav: {
      about: 'ስለ እኔ',
      projects: 'ፕሮጀክቶች',
      skills: 'ክህሎቶች',
      education: 'ትምህርት',
      certifications: 'ሰርተፊኬቶች',
      contact: 'አግኙኝ',
      resume: 'ሲቪ (Resume)',
      menuLabel: 'ሜኑ ክፈት',
      closeMenu: 'ሜኑ ዝጋ',
      languageMenuTitle: 'ቋንቋ ይምረጡ',
      languageCount: '3 ቋንቋዎች',
      themeLight: 'ብርሃን',
      themeDark: 'ጨለማ',
      cliLabel: 'ተርሚናል CLI',
      searchShortcut: 'ፈጣን ፍለጋ (Ctrl+K)',
    },
    hero: {
      universityKicker: 'የወራቤ ዩኒቨርሲቲ የIT ተማሪ · CGPA 3.33 / 4.0',
      greetingPrefix: 'ሰላም፣ እኔ',
      nameHighlight: 'አዲሱ ኦቼ ነኝ።',
      roles: [
        'ሙሉ-ቁልል ድር አልሚ (Full-Stack)',
        'የዳታቤዝ አልሚ (Database Developer)',
        'የAndroid መተግበሪያ አልሚ',
        'የወደፊት ሲስተም አድሚኒስትሬተር',
      ],
      summary:
        'እኔ ጠቃሚ ዲጂታል ምርቶችን መገንባት፣ የፊት እና የኋላ ክፍል አፕሊኬሽኖችን ማዘጋጀት እና ቴክኖሎጂን የሚያንቀሳቅሱ ሲስተሞችን መረዳት የሚወድ የኢንፎርሜሽን ቴክኖሎጂ ተማሪ ነኝ። የረጅም ጊዜ ግቤ ሲስተም አድሚኒስትሬተር መሆን ነው።',
      locationText: 'ወላይታ ሶዶ፣ ኢትዮጵያ',
      selectedWorksBtn: 'የተመረጡ ሥራዎች',
      resumePdfBtn: 'ሲቪ (PDF)',
      contactBtn: 'አግኙኝ',
      portraitStatus: 'ለሥራ ዝግጁ',
      portraitRole: 'ወራቤ ዩኒቨርሲቲ · የIT ተማሪ',
      portraitAlt: 'የአዲሱ ኦቼ ዘመድኩን ፎቶ',
      stats: {
        cgpaLabel: 'አካዳሚክ CGPA',
        cgpaSub: 'B.Sc. IT · በሂደት ላይ',
        projectsLabel: 'የተገነቡ ፕሮጀክቶች',
        projectsSub: 'ድር፣ Android እና ዳታቤዝ',
        certsLabel: 'ሰርተፊኬቶች',
        certsSub: 'የመስመር ላይ መድረኮች',
        downloadsLabel: 'የPlay Store ውርዶች',
        downloadsSub: 'የAndroid መተግበሪያዎች',
      },
    },
    about: {
      kicker: 'እኔን ይወቁ',
      headingLead: 'ስለ',
      headingAccent: 'እኔ',
      p1: 'ስሜ አዲሱ ኦቼ ዘመድኩን ይባላል። በወራቤ ዩኒቨርሲቲ፣ ኢትዮጵያ የአራተኛ ዓመት የኢንፎርሜሽን ቴክኖሎጂ ተማሪ ነኝ። በሶፍትዌር ልማት፣ በድር ቴክኖሎጂዎች፣ በዳታቤዝ፣ በኮምፒውተር ኔትወርክ እና በተግባራዊ IT ድጋፍ ላይ ፍላጎት አለኝ።',
      p2: 'የፊትና የኋላ ክፍል የድር ልማት ክህሎቶችን እያዳበርኩ ከሲስተም እና ከኔትወርክ መሠረት እየገነባሁ ነው፤ ዓላማዬ ታማኝ የቴክኖሎጂ አገልግሎቶችን ማበርከት ነው።',
      facts: {
        fieldLabel: 'የትምህርት ዘርፍ',
        fieldValue: 'ኢንፎርሜሽን ቴክኖሎጂ',
        levelLabel: 'ደረጃ',
        levelValue: 'አራተኛ ዓመት',
        universityLabel: 'ዩኒቨርሲቲ',
        universityValue: 'ወራቤ ዩኒቨርሲቲ',
        goalLabel: 'ግብ',
        goalValue: 'ሲስተም አድሚኒስትሬተር',
      },
      services: [
        {
          title: 'የድር ልማት (Web Development)',
          description: 'በHTML፣ CSS፣ JavaScript እና PHP ምላሽ ሰጪ ድረ-ገጾች እና የድር መተግበሪያዎች መገንባት።',
        },
        {
          title: 'የዳታቤዝ ሲስተሞች',
          description: 'በMySQL የተደገፉ የአስተዳደር ሲስተሞችን መንደፍ እና ማስተዳደር።',
        },
        {
          title: 'የAndroid መተግበሪያዎች',
          description: 'እንደ WRU Clearance App ያሉ የAndroid ሞባይል መተግበሪያዎችን መገንባት።',
        },
        {
          title: 'የIT ድጋፍ እና ኔትወርኪንግ',
          description: 'ችግሮችን መፍታት (Troubleshooting)፣ የWindows አስተዳደር እና መሠረታዊ ኔትወርኪንግ።',
        },
      ],
    },
    projects: {
      kicker: '01. የተመረጡ ሥራዎች',
      headingLead: 'ተመራጭ',
      headingAccent: 'ፕሮጀክቶች እና ሲስተሞች',
      subtitle: 'የAndroid መተግበሪያዎች፣ የድር መድረኮች እና የዳታቤዝ አስተዳደር ሲስተሞች',
      categoryLabel: 'ምድብ',
      allTab: 'ሁሉም',
      categoryNames: {
        Android: 'Android',
        'Web App': 'የድር መተግበሪያ',
        Database: 'ዳታቤዝ',
      },
      featuredLabel: 'ተመራጭ',
      searchPlaceholder: 'ርዕስ፣ ቴክኖሎጂ ወይም ማጠቃለያ ይፈልጉ…',
      showingCount: (visible, total) => `ከ${total} ፕሮጀክቶች ${visible} እየታዩ ነው`,
      emptyState: 'ከፍለጋዎ ጋር የሚዛመድ ፕሮጀክት አልተገኘም።',
      clearFilters: 'ማጣሪያ አጽዳ',
      viewDetails: 'ዝርዝር ይመልከቱ',
      closeModal: 'ዝጋ',
      clearanceMockup: {
        headerTitle: 'WRU ክሊራንስ',
        library: 'ቤተ-መጻሕፍት',
        finance: 'ፋይናንስ',
        department: 'ክፍል',
        clearedStatus: 'ጸድቋል',
        pendingStatus: 'በሂደት',
        platformTag: 'Android Java',
        trackerCaption: 'የተማሪ ክሊራንስ መከታተያ',
      },
      items: {
        'wru-clearance': {
          title: 'WRU Clearance መተግበሪያ',
          subtitle: 'የተማሪዎች የAndroid ክሊራንስ መተግበሪያ',
          description:
            'በወራቤ ዩኒቨርሲቲ ተማሪዎች ከቤተ-መጻሕፍት፣ ከፋይናንስ እና ከትምህርት ክፍል ክሊራንስ እንዲጠይቁ እና ሁኔታውን እንዲከታተሉ የሚያግዝ የAndroid መተግበሪያ።',
          metric: 'በክፍሎች መካከል የክሊራንስ ሁኔታን ይከታተላል',
        },
        'library-ms': {
          title: 'የቤተ-መጻሕፍት አስተዳደር ሲስተም',
          subtitle: 'በድር ላይ የተመሠረተ የቤተ-መጻሕፍት አስተዳደር',
          description:
            'ለመጻሕፍት ዝርዝር፣ የአባላት መዝገብ፣ የብድርና መመለስ ሂደት፣ ፍለጋ እና ተገኝነት በዳታቤዝ የተደገፈ የቤተ-መጻሕፍት ሲስተም።',
          metric: 'መጻሕፍት፣ አባላት፣ ብድር እና መመለስ',
        },
        'school-ms': {
          title: 'የትምህርት ቤት አስተዳደር ሲስተም',
          subtitle: 'በድር ላይ የተመሠረተ የትምህርት ቤት አስተዳደር',
          description:
            'ተማሪዎችን፣ መምህራንን፣ ክፍሎችን እና መዝገቦችን በተደራጀ ዳታቤዝ በቀላል CRUD አሠራር ያስተዳድራል።',
          metric: 'የተማሪዎች፣ የመምህራን እና የክፍል መዝገቦች',
        },
        'bank-ms': {
          title: 'የባንክ አስተዳደር ሲስተም',
          subtitle: 'የባንክ መዝገቦች እና ግብይቶች',
          description:
            'የደንበኞችን እና የሂሳብ መረጃዎችን ያደራጃል እንዲሁም ተቀማጭ፣ ወጪ፣ ቀሪ ሂሳብ ማጣሪያ እና የግብይት መዝገቦችን ያስተናግዳል።',
          metric: 'ሂሳቦች፣ ተቀማጭ ገንዘብ እና ወጪዎች',
        },
        'hotel-ms': {
          title: 'የሆቴል አስተዳደር ሲስተም',
          subtitle: 'የቦታ ማስያዝ እና የክፍያ ሲስተም',
          description:
            'የክፍል መዝገቦችን፣ የእንግዳ መግቢያና መውጫ፣ ቦታ ማስያዝ እና የክፍያ ሂሳብን በተደራጀ ዳታቤዝ ያስተዳድራል።',
          metric: 'ክፍሎች፣ እንግዶች፣ ማስያዝ እና ክፍያ',
        },
        'pharmacy-ms': {
          title: 'የፋርማሲ አስተዳደር ሲስተም',
          subtitle: 'የመድኃኒት ክምችት አስተዳደር ሲስተም',
          description:
            'ፋርማሲ ክምችቱን በአግባቡ እንዲያስተዳድር የመድኃኒት መጠን፣ አቅራቢዎች፣ ሽያጭ እና የአገልግሎት ጊዜ ማብቂያ መዝገቦችን ይከታተላል።',
          metric: 'ክምችት፣ አቅራቢዎች፣ ሽያጭ እና የማብቂያ ቀን',
        },
        'hospital-ms': {
          title: 'የሆስፒታል አስተዳደር ሲስተም',
          subtitle: 'የታካሚ እና የቀጠሮ መዝገቦች',
          description:
            'የታካሚ፣ የዶክተር፣ የቀጠሮ እና የሕክምና መዝገቦችን በአንድ የተደራጀ የዳታቤዝ ሲስተም ውስጥ ያስተዳድራል።',
          metric: 'ታካሚዎች፣ ዶክተሮች እና ቀጠሮዎች',
        },
        'university-field-selection': {
          title: 'የዩኒቨርሲቲ እና የትምህርት መስክ ምርጫ መረጃ ሲስተም',
          subtitle: 'የዩኒቨርሲቲ መረጃ እና የመስክ ምርጫ መመሪያ',
          description:
            'የዩኒቨርሲቲ መረጃ የሚሰጥ እና ተማሪዎች ትምህርት ክፍሎችን እንዲመረምሩና የትምህርት መስክ እንዲመርጡ የሚያግዝ የድር መድረክ።',
          metric: 'ተማሪዎች የትምህርት መስክ እንዲመርጡ ያግዛል',
        },
        'employee-ms': {
          title: 'የሠራተኞች አስተዳደር ሲስተም',
          subtitle: 'የሠራተኞች መዝገብ እና ክትትል',
          description:
            'የሠራተኞችን መዝገብ፣ የሥራ ክፍሎችን፣ የሥራ መደቦችን እና የመገኘት ክትትልን በተደራጀ ዳታቤዝ ያስተዳድራል።',
          metric: 'ሠራተኞች፣ ክፍሎች እና የመገኘት ክትትል',
        },
      },
    },
    skills: {
      kicker: '02. ችሎታዎች',
      headingLead: 'የቴክኒክ',
      headingAccent: 'ክህሎቶች እና ብቃት',
      subtitle: 'በፕሮግራሚንግ፣ በድር ልማት፣ በዳታቤዝ እና በመሠረታዊ IT ጽንሰ-ሀሳቦች ያለ የብቃት ደረጃ',
      radarKicker: 'የክህሎት ሚዛን',
      radarHeading: 'በዘርፎች ያለ ጥንካሬ',
      radarShortLabels: {
        languages: 'ቋንቋዎች',
        frontend: 'Frontend',
        tools: 'መሣሪያዎች እና DB',
        core: 'መሠረታዊ IT',
      },
      categories: {
        languages: 'የፕሮግራሚንግ ቋንቋዎች',
        frontend: 'ፍሬምዎርኮች እና Frontend',
        tools: 'መሣሪያዎች፣ ዳታቤዝ እና ክላውድ',
        core: 'መሠረታዊ ዘዴዎች እና ደህንነት',
      },
      searchPlaceholder: 'ክህሎት ይፈልጉ…',
      domainMasterySuffix: 'የዘርፍ ብቃት',
      domainMasterySummary: (count) => `በ${count} ዋና ቴክኖሎጂዎች የተሰላ አማካይ ብቃት`,
      averageLevelLabel: 'አማካይ ደረጃ',
      masteryUnit: 'ብቃት',
      levels: {
        expert: 'ባለሙያ',
        advanced: 'ከፍተኛ',
        proficient: 'ብቁ',
        intermediate: 'መካከለኛ',
      },
      emptyState: 'ምንም የሚዛመድ ክህሎት አልተገኘም።',
    },
    github: {
      kicker: '03. ክፍት ምንጭ',
      headingLead: 'የGitHub ልማት',
      headingAccent: 'እንቅስቃሴ እና አስተዋጽኦ',
      subtitle: '@adisuoche01-creater · የክፍት ምንጭ ማከማቻዎች እና ሙሉ-ቁልል ፕሮጀክቶች',
      viewGithub: 'GitHub ይመልከቱ',
      periodLast: 'ያለፉት 12 ወራት',
      period2026: '2026',
      stats: {
        reposLabel: 'ጠቅላላ ማከማቻዎች',
        reposSub: 'ይፋዊ እና ተመራጭ',
        activeDaysLabel: 'ንቁ ቀናት',
        activeDaysSub: 'ኮሚት የተደረገባቸው ቀናት',
        contributionsLabel: 'አስተዋጽኦዎች',
        lastPeriodSub: 'ያለፉት 12 ወራት',
        streakLabel: 'ረጅሙ ተከታታይ ቀናት',
        streakUnit: 'ቀናት',
        streakSub: 'ተከታታይ አስተዋጽኦ',
      },
      contributionsSummary: (total, periodText) => `${periodText} ውስጥ የተመዘገቡ ጠቅላላ ${total} አስተዋጽኦዎች`,
      hoverHint: 'ቀኑን እና ብዛቱን ለማየት ካሬውን ይንኩ ወይም ያሳርፉ',
      lessLabel: 'ትንሽ',
      moreLabel: 'ብዙ',
      daysShort: ['ሰኞ', 'ረቡዕ', 'ዓርብ'],
      monthsShort: ['ጃን', 'ፌብ', 'ማር', 'ኤፕ', 'ሜይ', 'ጁን', 'ጁላ', 'ኦገ', 'ሴፕ', 'ኦክ', 'ኖቬ', 'ዲሴ'],
    },
    education: {
      kicker: '04. የትምህርት ዳራ',
      headingLead: 'የትምህርት ዳራ እና',
      headingAccent: 'አመራር',
      subtitle: 'በወራቤ ዩኒቨርሲቲ በሙሉ-ቁልል ልማት እና ሲስተሞች ላይ በማተኮር ኢንፎርሜሽን ቴክኖሎጂ በማጥናት ላይ',
      universityLocation: 'ወራቤ ዩኒቨርሲቲ · ወራቤ፣ ኢትዮጵያ',
      degreeTitle: 'B.Sc. በኢንፎርሜሽን ቴክኖሎጂ',
      cgpaLabel: 'CGPA',
      courseworkHeading: 'ዋና የIT ትምህርቶች',
      coursework: [
        'የዳታ መዋቅሮች እና አልጎሪዝሞች (DSA)',
        'የዳታቤዝ ሲስተሞች እና SQL',
        'የሶፍትዌር ምህንድስና እና ሲስተም ትንተና',
        'የድር ልማት (Client እና Server side)',
        'የሞባይል መተግበሪያ ልማት (Android)',
        'የኮምፒውተር ኔትወርኪንግ',
        'Object-Oriented Programming (Java, C#)',
        'ኦፕሬቲንግ ሲስተሞች (Operating Systems)',
      ],
      careerFocusHeading: 'የሙያ ትኩረት',
      careerFocus: [
        'የወደፊት ሲስተም አድሚኒስትሬተር',
        'ሙሉ-ቁልል ድር እና የዳታቤዝ ሲስተም ልማት',
      ],
      communityHeading: 'ትምህርት እና ማህበረሰብ',
      codersOrg: 'Udacity · 2025 – 2026',
      codersTitle: '5 ሚሊዮን የኢትዮጵያ ኮደሮች',
      codersDesc: 'ለኢትዮጵያውያን አልሚዎች የተዘጋጀ ሀገር አቀፍ የመማሪያ መርሐግብር።',
      codersTags: ['Android Developer Fundamentals', 'Data Fundamentals'],
      portfolioOrg: 'የግል ፕሮጀክቶች',
      portfolioTitle: 'የአስተዳደር ሲስተሞች ፖርትፎሊዮ',
      portfolioDesc:
        'የቤተ-መጻሕፍት፣ ትምህርት ቤት፣ ባንክ፣ ሆቴል፣ ፋርማሲ፣ ሆስፒታል እና የሠራተኞች ሲስተሞችን ከAndroid ክሊራንስ መተግበሪያ ጋር ገንብቻለሁ።',
      portfolioTags: ['9 ተመራጭ ፕሮጀክቶች', 'ንቁ GitHub'],
    },
    certs: {
      kicker: '05. የተረጋገጠ ትምህርት',
      headingLead: 'የኢንዱስትሪ እና የመድረክ',
      headingAccent: 'ሰርተፊኬቶች',
      subtitle: 'በመስመር ላይ የትምህርት መድረኮች የተገኙ ሰርተፊኬቶች — ለማስፋት ካርዱን ይንኩ',
      certificateLabel: 'የተረጋገጠ ሰርተፊኬት',
      viewLabel: 'ተመልከት',
      items: {
        'android-fundamentals': {
          title: 'Android Developer Fundamentals',
          issuer: 'Udacity · 5 ሚሊዮን የኢትዮጵያ ኮደሮች',
        },
        'data-fundamentals': {
          title: 'Global Chapters – Ethiopia – Data Fundamentals',
          issuer: 'Udacity',
        },
      },
    },
    workflow: {
      kicker: 'የአሠራር ሂደት',
      headingLead: 'የእኔ',
      headingAccent: 'የሥራ ሂደት',
      subtitle: 'ከሀሳብ እስከ ሙሉ ሥራ የሚሰራ ሲስተም በአራት ደረጃዎች',
      steps: [
        {
          title: '01. መረዳት',
          description: 'መስፈርቶችን ማዳመጥ፣ ተጠቃሚዎችን፣ መዝገቦችን እና ሲስተሙ የሚፈልጋቸውን ባህሪያት መለየት።',
        },
        {
          title: '02. ንድፍ (Design)',
          description: 'ኮድ ከመጻፍ በፊት የዳታቤዝ መዋቅርን ማቀድ እና ንጹህ ምላሽ ሰጪ በይነገጽ መንደፍ።',
        },
        {
          title: '03. መገንባት',
          description: 'በHTML፣ CSS፣ JavaScript፣ PHP፣ Java እና MySQL የፊት እና የኋላ ክፍሎችን መገንባት።',
        },
        {
          title: '04. መፈተሽ እና ማቅረብ',
          description: 'እያንዳንዱን ባህሪ መሞከር፣ ስህተቶችን ማረም እና አስተማማኝ ሲስተም ማቅረብ።',
        },
      ],
    },
    faq: {
      kicker: 'ጠቃሚ መረጃ',
      headingLead: 'በተደጋጋሚ የሚጠየቁ',
      headingAccent: 'ጥያቄዎች',
      subtitle: 'ስለ እኔ እና ስለ ሥራዬ ፈጣን መልሶች',
      items: [
        {
          q: 'ምን ዓይነት ፕሮጀክቶችን ትገነባለህ?',
          a: 'በዳታቤዝ የተደገፉ የአስተዳደር ሲስተሞችን (ቤተ-መጻሕፍት፣ ትምህርት ቤት፣ ባንክ፣ ሆቴል፣ ፋርማሲ፣ ሆስፒታል እና ሠራተኞች)፣ የዩኒቨርሲቲ መረጃና የመስክ ምርጫ ድር ሲስተም፣ እንዲሁም እንደ WRU Clearance App ያሉ የAndroid መተግበሪያዎችን እገነባለሁ።',
        },
        {
          q: 'የትኞቹን ቴክኖሎጂዎች ትጠቀማለህ?',
          a: 'ለልማት HTML፣ CSS፣ JavaScript፣ PHP፣ Java፣ C# እና VB.NET፤ ለዳታቤዝ MySQL እና phpMyAdmin፤ እንዲሁም XAMPP፣ VS Code፣ Git & GitHub፣ Android Studio እና Sketchware Pro እጠቀማለሁ።',
        },
        {
          q: 'ምን እያጠናህ ነው?',
          a: 'በወራቤ ዩኒቨርሲቲ የ4ኛ ዓመት የB.Sc. ኢንፎርሜሽን ቴክኖሎጂ ተማሪ ነኝ (CGPA 3.33 / 4.0)። የረጅም ጊዜ ግቤ ሲስተም አድሚኒስትሬተር መሆን ነው።',
        },
        {
          q: 'እንዴት ላገኝህ እችላለሁ?',
          a: 'በadisuoche01@gmail.com ኢሜይል ይላኩ፣ በ+251 930 156 102 ይደውሉ ወይም WhatsApp ይጠቀሙ፣ በTelegram መልዕክት ይላኩ ወይም ከታች ያለውን ቅጽ ይጠቀሙ። አድራሻዬ ወላይታ ሶዶ፣ ኢትዮጵያ ነው።',
        },
        {
          q: 'ሲቪህን (CV) ከየት ማግኘት እችላለሁ?',
          a: 'በገጹ ላይ ያለውን “ሲቪ (Resume)” ቁልፍ በመጫን የእኔን CV በPDF መክፈት ወይም ማውረድ ይችላሉ።',
        },
      ],
    },
    cta: {
      kicker: 'ለሥራ ዝግጁ',
      headingLead: 'በጋራ ድንቅ ነገር',
      headingAccent: 'እንገንባ',
      subtitle: 'ፕሮጀክት፣ የሥራ ልምምድ (Internship) ወይም የሥራ ዕድል አለዎት? ከእርስዎ ጋር መነጋገር ደስ ይለኛል።',
      emailBtn: 'ኢሜይል ላክ',
      telegramBtn: 'በTelegram ጻፍ',
      formBtn: 'ቅጹን ተጠቀም',
    },
    contact: {
      kicker: '06. እንገናኝ',
      headingLead: 'በቀጥታ',
      headingAccent: 'አግኙኝ',
      subtitle: 'ለIT ሥራዎች፣ ለልምምድ እና ለትብብር ዝግጁ ነኝ። በቀጥታ ይደውሉ ወይም ከታች መልዕክት ይላኩ',
      emailLabel: 'የኢሜይል አድራሻ',
      phoneLabel: 'ስልክ / WhatsApp',
      locationLabel: 'አድራሻ',
      copiedLabel: 'ተቀድቷል',
      copyLabel: 'ቅዳ',
      profilesHeading: 'የመስመር ላይ መገለጫዎች',
      qrAlt: 'የፖርትፎሊዮ QR ኮድ',
      qrCaption: 'የፖርትፎሊዮ አገናኝን ለመክፈት ስካን ያድርጉ',
      formHeading: 'ቀጥታ መልዕክት ይላኩ',
      requiredNote: 'የግዴታ መስኮች',
      nameLabel: 'ሙሉ ስምዎ',
      namePlaceholder: 'ለምሳሌ ሳራ ተስፋዬ',
      emailInputLabel: 'የኢሜይል አድራሻዎ',
      emailPlaceholder: 'ለምሳሌ sara@company.com',
      subjectLabel: 'ርዕስ / የሥራ ሁኔታ',
      subjectPlaceholder: 'ለምሳሌ የሥራ ልምምድ ዕድል',
      messageLabel: 'መልዕክትዎ',
      messagePlaceholder: 'ስለ ፕሮጀክትዎ ወይም ዕድሉ ይግለጹ…',
      minCharsHint: (count) => `${count}/10 ዝቅተኛ ፊደላት`,
      validationError: 'እባክዎ ሁሉንም አስፈላጊ መስኮች ይሙሉ (ቢያንስ 10 ፊደላት በመልዕክቱ ውስጥ)።',
      submitBtn: 'መልዕክቱን ለአዲሱ ላክ',
      submitHelper: 'መልዕክቱ ተዘጋጅቶ የኢሜይል መተግበሪያዎን ይከፍታል።',
    },
    footer: {
      tagline: 'የIT ተማሪ · ወላይታ ሶዶ፣ ኢትዮጵያ',
      rights: '© Adisu Oche Zemedkun። መብቱ በሕግ የተጠበቀ ነው።',
    },
    cli: {
      title: 'adisu@developer-portfolio:~',
      welcome: "ወደ አዲሱ Developer CLI እንኳን በደህና መጡ። ትዕዛዞችን ለማየት 'help' ይጻፉ።",
      inputPlaceholder: "'help', 'about', 'skills', 'projects', 'contact', ወይም 'sudo hire' ይጻፉ…",
      unknownCommand: "ያልታወቀ ትዕዛዝ። የሚሰሩ ትዕዛዞችን ለማየት 'help' ይጻፉ።",
      helpText: 'ትዕዛዞች: about, skills, projects, contact, sudo hire, clear',
      aboutText: 'አዲሱ ኦቼ ዘመድኩን — በወራቤ ዩኒቨርሲቲ የ4ኛ ዓመት የIT ተማሪ። ግብ: ሲስተም አድሚኒስትሬተር።',
    },
    commandPalette: {
      placeholder: 'ክፍሎችን፣ ቋንቋዎችን ወይም ፕሮጀክቶችን ይፈልጉ…',
      noResults: 'ምንም ውጤት አልተገኘም',
      goTo: 'ወደ ክፍል ሂድ',
      toggleTheme: 'ብርሃን / ጨለማ ገጽታ ቀይር',
      openCli: 'Developer CLI ክፈት',
      sendEmail: 'ለአዲሱ ኢሜይል ላክ',
      openGithub: 'GitHub ክፈት',
      openResume: 'ሲቪ (PDF) ክፈት',
      projectPrefix: 'ፕሮጀክት',
    },
  },

  om: {
    nav: {
      about: "Waa'ee koo",
      projects: 'Pirojektoota',
      skills: 'Dandeettii',
      education: 'Barnoota',
      certifications: 'Sertifikeetota',
      contact: 'Na qunnamaa',
      resume: 'CV (Resume)',
      menuLabel: 'Meenuu bani',
      closeMenu: 'Meenuu cufi',
      languageMenuTitle: 'Afaan filadhu',
      languageCount: 'Afaan 3',
      themeLight: 'Ifaa',
      themeDark: 'Dukkana',
      cliLabel: 'Terminal CLI',
      searchShortcut: 'Barbaacha saffisaa (Ctrl+K)',
    },
    hero: {
      universityKicker: 'Barataa IT Yunivarsiitii Warabee · CGPA 3.33 / 4.0',
      greetingPrefix: 'Akkam, ani',
      nameHighlight: 'Adisu Oche dha.',
      roles: [
        'Misoomsaa Full-Stack',
        'Misoomsaa Kuusaa Deetaa',
        'Misoomsaa Android',
        'Bulchaa Sirnaa Egeree (SysAdmin)',
      ],
      summary:
        "Ani barataa Teknooloojii Odeeffannoo oomishoota dijitaalaa faayidaa qaban ijaaruu, appilikeeshinoota fuula duraa fi duubaa misoomsuu, fi sirnoota teknooloojii sochoosan hubachuu jaallatu dha. Kaayyoon koo kan yeroo dheeraa Bulchaa Sirnaa (System Administrator) ta'uu dha.",
      locationText: 'Walayittaa Sooddoo, Itoophiyaa',
      selectedWorksBtn: 'Hojiiwwan filataman',
      resumePdfBtn: 'CV (PDF)',
      contactBtn: 'Na qunnamaa',
      portraitStatus: 'Hojiif qophii',
      portraitRole: 'Yunivarsiitii Warabee · Barataa IT',
      portraitAlt: 'Suuraa Adisu Oche Zemedkun',
      stats: {
        cgpaLabel: 'CGPA Barnootaa',
        cgpaSub: 'B.Sc. IT · itti fufaa jira',
        projectsLabel: 'Pirojektoota ijaaraman',
        projectsSub: 'Weebii, Android fi Deetaabeesii',
        certsLabel: 'Sertifikeetota',
        certsSub: 'Waltajjiiwwan toora intarneetii',
        downloadsLabel: 'Buufata Play Store',
        downloadsSub: 'Appilikeeshinoota Android',
      },
    },
    about: {
      kicker: "Waa'ee koo beeki",
      headingLead: "Waa'ee",
      headingAccent: 'Koo',
      p1: "Maqaan koo Adisu Oche Zemedkun jedhama. Ani barataa waggaa afraffaa Teknooloojii Odeeffannoo Yunivarsiitii Warabee, Itoophiyaa dha. Misooma sofutweerii, teknooloojii weebii, kuusaa deetaa, networkii kompiyuuteraa fi deeggarsa IT hojiirra oolaa irratti fedhii qaba.",
      p2: "Dandeettii misooma weebii fuula duraa fi duubaa horachaa, bu'uura sirnootaa fi networkii ijaaraa jira; kaayyoon koo tajaajila teknooloojii amanamaa kennuu dha.",
      facts: {
        fieldLabel: 'Damee barnootaa',
        fieldValue: 'Teknooloojii Odeeffannoo',
        levelLabel: 'Sadarkaa',
        levelValue: 'Waggaa Afraffaa',
        universityLabel: 'Yunivarsiitii',
        universityValue: 'Yunivarsiitii Warabee',
        goalLabel: 'Kaayyoo',
        goalValue: 'Bulchaa Sirnaa (SysAdmin)',
      },
      services: [
        {
          title: 'Misooma Weebii (Web Development)',
          description: 'Weebsaayitoota fi appilikeeshinoota weebii HTML, CSS, JavaScript fi PHP fayyadamuun ijaaruu.',
        },
        {
          title: 'Sirnoota Kuusaa Deetaa',
          description: 'Sirnoota bulchiinsaa MySQL irratti hundaa’an qindeessuu fi bulchuu.',
        },
        {
          title: 'Appilikeeshinoota Android',
          description: 'Appilikeeshinoota Android kan akka WRU Clearance App misoomsuu.',
        },
        {
          title: 'Deeggarsa IT fi Networkii',
          description: "Rakkoo furuu (Troubleshooting), bulchiinsa Windows fi bu'uura networkii.",
        },
      ],
    },
    projects: {
      kicker: '01. Hojiiwwan filataman',
      headingLead: 'Pirojektoota',
      headingAccent: 'Filatamoo fi Sirnoota',
      subtitle: 'Appilikeeshinoota Android, waltajjiiwwan weebii fi sirnoota bulchiinsa kuusaa deetaa',
      categoryLabel: 'Ramaddii',
      allTab: 'Hunda',
      categoryNames: {
        Android: 'Android',
        'Web App': 'Appii Weebii',
        Database: 'Kuusaa Deetaa',
      },
      featuredLabel: 'Filatamaa',
      searchPlaceholder: 'Mata duree, teknooloojii ykn ibsa barbaadi…',
      showingCount: (visible, total) => `Pirojektoota ${total} keessaa ${visible} agarsiisaa jira`,
      emptyState: 'Pirojektiin ulaagaa barbaachaa waliin walsimu hin argamne.',
      clearFilters: 'Calaltuu haqi',
      viewDetails: "Bal'inaan ilaali",
      closeModal: 'Cufi',
      clearanceMockup: {
        headerTitle: 'WRU Clearance',
        library: 'Mana Kitaabaa',
        finance: 'Faayinaansii',
        department: 'Kutaa',
        clearedStatus: 'Mirkan.',
        pendingStatus: 'Eegaa',
        platformTag: 'Android Java',
        trackerCaption: 'Hordoffii Clearance Barataa',
      },
      items: {
        'wru-clearance': {
          title: 'Appii WRU Clearance',
          subtitle: 'Appii Android Qulqulleessa Barattootaa',
          description:
            'Appii Android barattoonni Yunivarsiitii Warabee mana kitaabaa, faayinaansii fi kutaa barnootaa irraa hayyama (clearance) gaafachuu fi hordofuuf gargaaru.',
          metric: 'Haala clearance kutaalee hunda keessatti hordofa',
        },
        'library-ms': {
          title: 'Sirna Bulchiinsa Mana Kitaabaa',
          subtitle: 'Bulchiinsa Mana Kitaabaa Weebii Irratti Hundaa’e',
          description:
            'Pirojektii kuusaa deetaa kaataalogii kitaabotaa, galmee miseensotaa, liqii fi deebii, barbaachaa fi argama hordofu.',
          metric: 'Kitaabota, miseensota, liqii fi deebii',
        },
        'school-ms': {
          title: 'Sirna Bulchiinsa Mana Barumsaa',
          subtitle: 'Bulchiinsa Mana Barumsaa Weebii',
          description:
            'Barattoota, barsiisota, kutaalee fi galmeewwan kuusaa deetaa qindaa’e keessatti hojii CRUD salphaan bulcha.',
          metric: 'Galmee barattootaa, barsiisotaa fi kutaalee',
        },
        'bank-ms': {
          title: 'Sirna Bulchiinsa Baankii',
          subtitle: 'Galmee Baankii fi Daldalaa',
          description:
            'Odeeffannoo maamiltootaa fi herregaa qindeessa; kuufama, baasii, madaallii hafee fi galmee daldalaa raawwata.',
          metric: 'Herregota, kuufama fi baasii',
        },
        'hotel-ms': {
          title: 'Sirna Bulchiinsa Hoteelaa',
          subtitle: 'Sirna Qabsiisa Kutaa fi Kaffaltii',
          description:
            'Galmee kutaa, seensaa fi ba’iinsa keessummootaa, qabsiisaa fi kaffaltii kuusaa deetaa qindaa’e keessatti bulcha.',
          metric: 'Kutaalee, keessummoota, qabsiisaa fi kaffaltii',
        },
        'pharmacy-ms': {
          title: 'Sirna Bulchiinsa Faarmaasii',
          subtitle: 'Sirna Qabeenya Qorichaa',
          description:
            'Faarmaasiin qabeenya isaa akka bulchuuf kuufama qorichaa, dhiyeessitoota, gurgurtaa fi guyyaa tajaajilaan ala ta’uu hordofa.',
          metric: 'Kuufama, dhiyeessitoota, gurgurtaa fi yeroo darbuu',
        },
        'hospital-ms': {
          title: 'Sirna Bulchiinsa Hospitaalaa',
          subtitle: 'Galmee Dhukkubsataa fi Beellamaa',
          description:
            'Galmee dhukkubsattootaa, dooktorootaa, beellamaa fi yaalaa sirna kuusaa deetaa qindaa’e tokko keessatti bulcha.',
          metric: 'Dhukkubsattoota, dooktoroota fi beellamoota',
        },
        'university-field-selection': {
          title: 'Sirna Odeeffannoo Yunivarsiitii fi Filannoo Damee Barnootaa',
          subtitle: 'Odeeffannoo Yunivarsiitii fi Qajeelfama Damee',
          description:
            'Waltajjii weebii odeeffannoo yunivarsiitii kennuu fi barattoonni kutaalee barnootaa qoratanii damee barnootaa akka filatan gargaaru.',
          metric: 'Barattoonni damee barnootaa akka filatan gargaara',
        },
        'employee-ms': {
          title: 'Sirna Bulchiinsa Hojjettootaa',
          subtitle: 'Galmee Hojjettootaa fi Hordoffii Argama',
          description:
            'Galmee hojjettootaa, kutaalee hojii, gita hojii fi hordoffii argamaa kuusaa deetaa qindaa’e keessatti bulcha.',
          metric: 'Hojjettoota, kutaalee fi argama',
        },
      },
    },
    skills: {
      kicker: '02. Dandeettiiwwan',
      headingLead: 'Dandeettii',
      headingAccent: 'Teekniikaa fi Ogummaa',
      subtitle: 'Sadarkaa dandeettii pirograamingii, misooma weebii, kuusaa deetaa fi yaad-rimee IT bu’uuraa',
      radarKicker: 'Madaallii dandeettii',
      radarHeading: 'Cimina dameewwan keessatti',
      radarShortLabels: {
        languages: 'Afaanota',
        frontend: 'Frontend',
        tools: 'Meeshaalee & DB',
        core: 'IT Bu’uuraa',
      },
      categories: {
        languages: 'Afaanota Pirograamingii',
        frontend: 'Firiimwoorkii fi Frontend',
        tools: 'Meeshaalee, Kuusaa Deetaa fi Cloud',
        core: 'Mala Bu’uuraa fi Nageenya',
      },
      searchPlaceholder: 'Dandeettii barbaadi…',
      domainMasterySuffix: 'Ogummaa Damee',
      domainMasterySummary: (count) => `Giddugaleessa dandeettii teknooloojiiwwan bu’uuraa ${count} irraa shallagame`,
      averageLevelLabel: 'Sadarkaa giddugaleessaa',
      masteryUnit: 'ogummaa',
      levels: {
        expert: 'Ogeessa Olaanaa',
        advanced: 'Olaanaa',
        proficient: 'Ga’umsa Qabu',
        intermediate: 'Giddugaleessa',
      },
      emptyState: 'Dandeettiin barbaadame hin argamne.',
    },
    github: {
      kicker: '03. Koodii banaa',
      headingLead: 'Sochii Misooma',
      headingAccent: 'GitHub fi Gumaacha',
      subtitle: '@adisuoche01-creater · Kuusaawwan koodii banaa fi pirojektoota full-stack',
      viewGithub: 'GitHub ilaali',
      periodLast: "Ji'oota 12 darban",
      period2026: '2026',
      stats: {
        reposLabel: 'Walitti qabama kuusaawwanii',
        reposSub: 'Ifaa fi filatamaa',
        activeDaysLabel: 'Guyyoota sochii',
        activeDaysSub: 'Guyyoota koodiin itti ergame',
        contributionsLabel: 'Gumaachawwan',
        lastPeriodSub: "Ji'oota 12 darban",
        streakLabel: 'Walitti fufinsa dheeraa',
        streakUnit: 'guyyoota',
        streakSub: 'Gumaacha itti fufinsa qabu',
      },
      contributionsSummary: (total, periodText) => `${periodText} keessatti gumaachawwan ${total} galmaa'aniiru`,
      hoverHint: 'Guyyaa fi lakkoofsa ilaaluuf saanduqa kamirrattiyyuu cuqaasi',
      lessLabel: 'Xiqqaa',
      moreLabel: 'Hedduu',
      daysShort: ['Wix', 'Rob', 'Jim'],
      monthsShort: ['Ama', 'Gur', 'Bit', 'Elb', 'Cam', 'Wax', 'Ado', 'Hag', 'Ful', 'Onk', 'Sad', 'Mud'],
    },
    education: {
      kicker: '04. Seenaa barnootaa',
      headingLead: 'Seenaa Barnootaa fi',
      headingAccent: 'Hogganummaa',
      subtitle: 'Yunivarsiitii Warabee keessatti misooma full-stack fi sirnoota irratti xiyyeeffachuun Teknooloojii Odeeffannoo barachaa jira',
      universityLocation: 'Yunivarsiitii Warabee · Warabee, Itoophiyaa',
      degreeTitle: 'B.Sc. Teknooloojii Odeeffannoo',
      cgpaLabel: 'CGPA',
      courseworkHeading: 'Koorsiiwwan IT bu’uuraa',
      coursework: [
        'Caasaa deetaa fi algoooriizimii (DSA)',
        'Sirnoota kuusaa deetaa fi SQL',
        'Injiinariingii sofutweerii fi xiinxala sirnaa',
        'Misooma weebii (Client fi Server side)',
        'Misooma appilikeeshinii moobaayilaa (Android)',
        'Networkii kompiyuuteraa',
        'Pirograamingii Object-Oriented (Java, C#)',
        'Sirnoota hojii (Operating Systems)',
      ],
      careerFocusHeading: 'Xiyyeeffannoo ogummaa',
      careerFocus: [
        'Bulchaa Sirnaa Egeree (Aspiring System Administrator)',
        'Misooma weebii full-stack fi sirna kuusaa deetaa',
      ],
      communityHeading: 'Barumsaa fi Hawaasa',
      codersOrg: 'Udacity · 2025 – 2026',
      codersTitle: '5 Million Ethiopian Coders',
      codersDesc: 'Sagantaa barnootaa biyyaalessaa misoomsitoota Itoophiyaaf qophaa’e.',
      codersTags: ['Android Developer Fundamentals', 'Data Fundamentals'],
      portfolioOrg: 'Pirojektoota dhuunfaa',
      portfolioTitle: 'Poortifooliyoo Sirnoota Bulchiinsaa',
      portfolioDesc:
        'Sirnoota mana kitaabaa, mana barumsaa, baankii, hoteelaa, faarmaasii, hospitaalaa fi hojjettootaa appii clearance Android waliin ijaareera.',
      portfolioTags: ['Pirojektoota filatamoo 9', 'GitHub sochii qabu'],
    },
    certs: {
      kicker: '05. Barumsa mirkanaa’e',
      headingLead: 'Sertifikeetota',
      headingAccent: 'Indaastirii fi Waltajjii',
      subtitle: 'Waltajjiiwwan barnoota toora intarneetii irraa argaman — guddisuuf kaardii cuqaasi',
      certificateLabel: 'Sertifikeetii mirkanaa’e',
      viewLabel: 'Ilaali',
      items: {
        'android-fundamentals': {
          title: 'Android Developer Fundamentals',
          issuer: 'Udacity · 5 Million Ethiopian Coders',
        },
        'data-fundamentals': {
          title: 'Global Chapters – Ethiopia – Data Fundamentals',
          issuer: 'Udacity',
        },
      },
    },
    workflow: {
      kicker: 'Akkaataa hojii koo',
      headingLead: 'Adeemsa',
      headingAccent: 'Hojii Koo',
      subtitle: 'Yaada irraa gara sirna hojjetuutti tarkaanfii afuriin',
      steps: [
        {
          title: '01. Hubachuu',
          description: 'Ulaagaalee dhaggeeffachuu, fayyadamtoota, galmeewwanii fi amaloota sirnichi barbaadu adda baasuu.',
        },
        {
          title: '02. Dizaayinii',
          description: 'Koodii barreessuun dura caasaa kuusaa deetaa karoorsuu fi fuula qulqulluu qopheessuu.',
        },
        {
          title: '03. Ijaaruu',
          description: 'HTML, CSS, JavaScript, PHP, Java fi MySQL fayyadamuun fuula duraa fi duubaa misoomsuu.',
        },
        {
          title: '04. Qoruu fi Dhiyeessuu',
          description: 'Amala hunda sakatta’uu, dogoggora sirreessuu fi sirna amanamaa hojjetu dhiyeessuu.',
        },
      ],
    },
    faq: {
      kicker: 'Beekuun gaarii dha',
      headingLead: 'Gaaffilee Yeroo Hedduu',
      headingAccent: 'Gaafataman',
      subtitle: "Deebii saffisaa waa'ee koo fi hojii koo",
      items: [
        {
          q: 'Pirojektoota akkamii ijaarta?',
          a: 'Sirnoota bulchiinsaa kuusaa deetaa irratti hundaa’an (mana kitaabaa, mana barumsaa, baankii, hoteela, faarmaasii, hospitaala fi hojjettoota), sirna odeeffannoo yunivarsiitii fi filannoo damee weebii, akkasumas appii Android kan akka WRU Clearance App nan ijaara.',
        },
        {
          q: 'Teknooloojiiwwan kam fayyadamta?',
          a: 'Misoomaaf HTML, CSS, JavaScript, PHP, Java, C# fi VB.NET; kuusaa deetaaf MySQL fi phpMyAdmin; meeshaalee akka XAMPP, VS Code, Git & GitHub, Android Studio fi Sketchware Pro nan fayyadama.',
        },
        {
          q: 'Maal barachaa jirta?',
          a: "Yunivarsiitii Warabee keessatti barataa waggaa 4ffaa B.Sc. Teknooloojii Odeeffannoo ti (CGPA 3.33 / 4.0). Kaayyoon koo kan yeroo dheeraa Bulchaa Sirnaa (System Administrator) ta'uu dha.",
        },
        {
          q: 'Akkamitti si qunnamuu danda’a?',
          a: 'Imeeyilii adisuoche01@gmail.com irratti ergaa, +251 930 156 102 irratti bilbilaa ykn WhatsApp fayyadamaa, Telegram irratti barreessaa ykn unka armaan gadii guutaa. Walayittaa Sooddoo, Itoophiyaan jiraadha.',
        },
        {
          q: 'CV kee eessaa argachuu danda’a?',
          a: 'Gubbaa fuulichaatti qabduu “CV (Resume)” jedhu cuqaasuun CV koo bifa PDFtiin banuu ykn buufachuu dandeessu.',
        },
      ],
    },
    cta: {
      kicker: 'Hojiif qophii',
      headingLead: 'Waliin waan gaarii',
      headingAccent: 'haa ijaarru',
      subtitle: 'Pirojektii, shaakala hojii (Internship) ykn carraa hojii qabduu? Isin irraa dhaga’uun na gammachiisa.',
      emailBtn: 'Imeeyilii ergi',
      telegramBtn: 'Telegram irratti barreessi',
      formBtn: 'Unka fayyadami',
    },
    contact: {
      kicker: '06. Wal qunnamnu',
      headingLead: 'Kallattiin',
      headingAccent: 'Na Qunnamaa',
      subtitle: 'Gahee IT, shaakala hojii fi tumsa hojiif banaa dha. Kallattiin qunnamaa ykn ergaa armaan gadii ergaa',
      emailLabel: 'Teessoo imeeyilii',
      phoneLabel: 'Bilbila / WhatsApp',
      locationLabel: 'Bakka jireenyaa',
      copiedLabel: 'Garagalfame',
      copyLabel: 'Garagalchi',
      profilesHeading: 'Waltajjiiwwan toora intarneetii',
      qrAlt: 'Koodii QR poortifooliyoo',
      qrCaption: 'Poortifooliyoo banuuf iskaan godhi',
      formHeading: 'Ergaa Kallattiin Ergi',
      requiredNote: 'Bakka dirqamaa',
      nameLabel: 'Maqaa guutuu keessan',
      namePlaceholder: 'Fakkeenyaaf Saaraa Tasfaayee',
      emailInputLabel: 'Teessoo imeeyilii keessan',
      emailPlaceholder: 'Fakkeenyaaf sara@company.com',
      subjectLabel: 'Mata duree / haala hojii',
      subjectPlaceholder: 'Fakkeenyaaf Carraa shaakala hojii',
      messageLabel: 'Ergaa keessan',
      messagePlaceholder: 'Pirojektii ykn carraa jiru ibsaa…',
      minCharsHint: (count) => `Qubee ${count}/10 xiqqaatee`,
      validationError: 'Maaloo bakkeewwan dirqamaa hunda guutaa (ergaa keessatti yoo xiqqaate qubee 10).',
      submitBtn: 'Ergaa gara Adisu ergi',
      submitHelper: 'Appii imeeyilii keessan ergaa qophaa’e waliin bana.',
    },
    footer: {
      tagline: 'Barataa IT · Walayittaa Sooddoo, Itoophiyaa',
      rights: '© Adisu Oche Zemedkun. Mirgi hundi eegameera.',
    },
    cli: {
      title: 'adisu@developer-portfolio:~',
      welcome: "Gara Developer CLI Adisu baga nagaan dhuftan. Ajajawwan ilaaluuf 'help' barreessaa.",
      inputPlaceholder: "'help', 'about', 'skills', 'projects', 'contact', ykn 'sudo hire' barreessaa…",
      unknownCommand: "Ajaja hin beekamne. Ajajawwan jiran ilaaluuf 'help' barreessaa.",
      helpText: 'Ajajawwan: about, skills, projects, contact, sudo hire, clear',
      aboutText: 'Adisu Oche Zemedkun — Barataa IT waggaa 4ffaa, Yunivarsiitii Warabee. Kaayyoo: System Administrator.',
    },
    commandPalette: {
      placeholder: 'Kutaalee, afaanota ykn pirojektoota barbaadi…',
      noResults: 'Bu’aan walsimu hin argamne',
      goTo: 'Gara kutaatti deemi',
      toggleTheme: 'Ifaa / Dukkana jijjiiri',
      openCli: 'Developer CLI bani',
      sendEmail: 'Gara Adisu imeeyilii ergi',
      openGithub: 'GitHub bani',
      openResume: 'CV (PDF) bani',
      projectPrefix: 'Pirojektii',
    },
  },
};
