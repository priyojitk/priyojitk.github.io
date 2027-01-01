export interface Highlight {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  client?: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectPrivacyPolicy {
  lastUpdated: string;
  collectsPersonalData: boolean;
  summary: string;
  dataCollected: {
    label: string;
    purpose: string;
  }[];
  thirdPartyServices: {
    name: string;
    purpose: string;
  }[];
  dataRetentionAndDeletion: string;
}

export interface ProjectItem {
  slug?: string;
  packageId?: string;
  title: string;
  category: string;
  description: string;
  overview?: string;
  features?: string[];
  tags: string[];
  links?: ProjectLink[];
  privacyPolicy?: ProjectPrivacyPolicy;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: "Priyojit Kharibam",
  developerName: "Kharibam Software",
  developerEmail: "kharibampriyojit@gmail.com",
  initials: "PK",
  title: "Senior Software Engineer",
  location: "Hyderabad, India",
  email: "priyojitkharibam@gmail.com",
  linkedin: "https://www.linkedin.com/in/priyojit/",
  github: "https://github.com/priyojitk",
  summary:
    "Senior Software Engineer with 6+ years of experience designing and scaling fault-tolerant payment microservices in Java and Spring Boot, alongside end-to-end web and mobile product engineering.",
};

export const HIGHLIGHTS: Highlight[] = [
  {
    value: "6+ Years",
    label: "Payment Microservices",
    detail: "Production Java & Spring Boot systems for Paysafe",
  },
  {
    value: "9+ Methods",
    label: "Global Integrations",
    detail: "Interac/BMO, BRE_B/Movii, Rapyd, Multibanco, BLIK & more",
  },
  {
    value: "5+ Apps",
    label: "Shipped Products",
    detail: "Live web & Android apps across commerce, edtech, and utilities",
  },
  {
    value: "8 Services",
    label: "Resilience4j Migration",
    detail: "Replaced Netflix Hystrix with timeouts & bulkheads",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Senior Platform Engineer",
    company: "Milestone Technologies",
    client: "Paysafe Group",
    period: "Aug 2022 – Present",
    location: "Hyderabad / Remote",
    highlights: [
      "Delivered Interac (BMO) and BRE_B (Movii) integrations in Java & Spring Boot with idempotent request handling and reconciliation.",
      "Architected a shared Java/Spring Boot integration library unifying local payment-method onboarding onto a single pay-in and withdrawal flow.",
      "Shipped pay-in and withdrawal flows for Rapyd, Multibanco, MB WAY, BLIK, Payconiq, Mazooma, and SafetyPay, and migrated 8 microservices from Hystrix to Resilience4j.",
    ],
  },
  {
    role: "Platform Engineer",
    company: "Paysafe Group",
    period: "Feb 2022 – Aug 2022",
    location: "Hyderabad / Remote",
    highlights: [
      "Built a configurable payment-gateway simulator in Java and Spring Boot to mock external provider responses and failure modes without relying on live sandboxes.",
    ],
  },
  {
    role: "Platform Engineer",
    company: "Arise Global Services",
    client: "Paysafe Group",
    period: "Aug 2020 – Feb 2022",
    location: "Hyderabad / Remote",
    highlights: [
      "Delivered end-to-end Interac e-Transfer pay-in and payout integration in Java and Spring Boot for the Canadian market.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "laundry-app",
    packageId: "in.piok.laundry.android",
    title: "Laundry Web App & Mobile App",
    category: "Android App & Web",
    description:
      "End-to-end on-demand laundry platform featuring pickup/delivery scheduling, service catalog pricing, order lifecycle tracking, and customer notifications.",
    overview:
      "An on-demand laundry service platform available on Android and Web, enabling customers to schedule pickups, browse service pricing, track order status in real time, and manage past orders.",
    features: [
      "Pickup and delivery slot scheduling",
      "Itemized service catalog and transparent pricing",
      "Live order lifecycle tracking and order history",
      "Media and asset storage backed by Cloudflare R2",
    ],
    tags: ["Web App", "Android App", "Order Tracking", "Scheduling"],
    links: [
      { label: "Live Demo", href: "https://pklaundry.netlify.app/" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=in.piok.laundry.android",
      },
    ],
    privacyPolicy: {
      lastUpdated: "January 1, 2027",
      collectsPersonalData: true,
      summary:
        "Laundry App (in.piok.laundry.android) collects only the information required to process, schedule, and fulfill your laundry pickup and delivery orders.",
      dataCollected: [
        {
          label: "Name",
          purpose:
            "Used to identify your account, personalize order receipts, and coordinate pickups and deliveries.",
        },
        {
          label: "Delivery Address",
          purpose:
            "Used to schedule and dispatch laundry pickup and doorstep delivery.",
        },
        {
          label: "Order History",
          purpose:
            "Stored so you can view past and active orders, track order status, and resolve support inquiries.",
        },
      ],
      thirdPartyServices: [
        {
          name: "Cloudflare R2",
          purpose:
            "Used for secure object storage of application assets and order-related media.",
        },
        {
          name: "Google Play Services",
          purpose:
            "Used for app distribution and standard Android platform functionality.",
        },
      ],
      dataRetentionAndDeletion:
        "Your name, delivery address, and order history are retained only as long as your account is active or as needed to provide the service. You may request deletion of your account and associated personal data at any time by emailing kharibampriyojit@gmail.com.",
    },
  },
  {
    slug: "manipuri-calendar",
    packageId: "in.piok.manipuri.calendar",
    title: "Manipuri Calendar",
    category: "Android App & Web",
    description:
      "Dedicated cultural and lunar calendar available on Android and Web for Manipuri dates, traditional festivals, and regional observance tracking.",
    overview:
      "A cultural and lunar calendar built for Manipuri dates, traditional festivals, and regional observances—available as a lightweight Android app on Google Play and as a web application.",
    features: [
      "Traditional Manipuri lunar and cultural date mapping",
      "Festival and regional observance highlights",
      "Offline-friendly experience with no account or login required",
    ],
    tags: ["Android App", "Web App", "Localization", "Cultural Dates"],
    links: [
      { label: "Live Web App", href: "https://manipuri-calendar.github.io/" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=in.piok.manipuri.calendar",
      },
    ],
    privacyPolicy: {
      lastUpdated: "January 1, 2027",
      collectsPersonalData: false,
      summary:
        "Manipuri Calendar (in.piok.manipuri.calendar) does not collect, store, or share any personal information. The app works without user accounts or sign-in.",
      dataCollected: [],
      thirdPartyServices: [
        {
          name: "Google Play Services",
          purpose:
            "Used solely for app distribution and standard Android platform functionality via Google Play.",
        },
      ],
      dataRetentionAndDeletion:
        "Because Manipuri Calendar does not collect or transmit personal data to external servers, no personal user data is retained. Any app preferences stay locally on your device and are removed when you uninstall the app.",
    },
  },
  {
    title: "E-Learning Course App",
    category: "EdTech Platform",
    description:
      "Online learning application supporting structured course modules, lesson progression, enrollment management, and student assessments.",
    tags: ["Courses", "Progress Tracking", "EdTech"],
    links: [{ label: "Live Demo", href: "https://visionelearning.vercel.app/" }],
  },
  {
    title: "Quick Commerce App",
    category: "E-Commerce",
    description:
      "Rapid-delivery storefront engineered for fast product discovery, cart & checkout flows, live inventory updates, and last-mile order status.",
    tags: ["Quick Commerce", "Cart & Checkout", "Order Fulfillment"],
  },
  {
    title: "Event Management System",
    category: "Platform",
    description:
      "Full-featured event platform for creating events, managing attendee registrations, ticketing workflows, and schedule coordination.",
    tags: ["Event Booking", "Ticketing", "Attendee Management"],
    links: [{ label: "Live Demo", href: "https://ems-ticket.vercel.app/" }],
  },
  {
    title: "UUID Tools",
    category: "Developer Utility",
    description:
      "Lightweight browser-based utility for generating and working with UUIDs, hosted directly on this portfolio.",
    tags: ["Next.js", "Developer Tool"],
    links: [{ label: "Open Tool", href: "/uuid" }],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages & Frameworks",
    items: ["Java", "Spring Boot", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Data & Storage",
    items: ["MySQL", "Oracle Database", "SQL", "Cloudflare R2"],
  },
  {
    title: "Architecture & Resilience",
    items: [
      "Microservices",
      "Payment APIs (Pay-in & Withdrawal)",
      "Idempotency & Reconciliation",
      "Fault Tolerance",
      "Resilience4j",
    ],
  },
];
