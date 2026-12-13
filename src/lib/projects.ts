export type Category = "Front-end" | "Back-end" | "IoT";

export type Project = {
  name: string;
  category: Category;
  desc: string;
  longDesc: string;
  tech: string[];
  accent: string;
  glow: string;
  highlights: string[];
  repo: string | null;
  developmentStatus?: "active";
  payment?: { mode: "demo"; liveGatewayConnected: boolean };
  testing?: { passed: number; assertions: number };
  modules?: string[];
  images?: ProjectImage[];
};

export type ProjectImage = { file: string; caption: string; module?: string };

const shot = (file: string, caption: string, module?: string): ProjectImage => ({ file, caption, module });

export const projects: Project[] = [
  {
    name: "Twsaa ERP",
    category: "Back-end",
    desc: "One enterprise system for operations, HR, accounting and CRM — including the Twsaa accounting system.",
    longDesc: "Twsaa ERP is a single, modular enterprise resource planning system. The Twsaa accounting system is not a separate product: it is the Accounting module inside the ERP. The platform brings four core modules together — Operations, Human Resources, Accounting and CRM — with role-based access control, executive dashboards, bilingual Arabic/English interfaces and centralized management across branches.",
    tech: ["Laravel", "PHP"],
    accent: "text-violet-300",
    glow: "from-violet-500/30 to-blue-500/20",
    modules: ["Operations", "HR", "Accounting", "CRM"],
    highlights: [
      "Operations: sales, purchases, inventory, documents, renewals and assets",
      "HR: employee administration, attendance and biometrics, leave, payroll and self-service",
      "Accounting: chart of accounts, journals, reconciliation, treasury and financial statements",
      "CRM: customer records and relationship management",
      "Role-based access, executive dashboards and branch performance reporting",
      "Bilingual Arabic and English interfaces",
    ],
    repo: "https://github.com/gida9/twsaa-erp-showcase",
    images: [
      shot("erp-13.webp", "Workforce overview — executive dashboard", "HR"),
      shot("erp-02.webp", "Finance overview & treasury", "Accounting"),
      shot("erp-01.webp", "Accounts, journals & reconciliation", "Accounting"),
      shot("erp-18.webp", "Statements, reports & branch performance", "Accounting"),
      shot("erp-12.webp", "Financial overview & branch performance", "Accounting"),
      shot("erp-08.webp", "Sales, purchases & inventory", "Operations"),
      shot("erp-28.webp", "Sales, purchases & inventory — commercial operations", "Operations"),
      shot("erp-14.webp", "Documents, renewals & assets", "Operations"),
      shot("erp-09.webp", "HR overview & employee administration", "HR"),
      shot("erp-05.webp", "Attendance & leave management", "HR"),
      shot("erp-27.webp", "Attendance, biometrics & leave", "HR"),
      shot("erp-19.webp", "Payroll & employee payments", "HR"),
      shot("erp-21.webp", "Employee finance & payroll", "HR"),
      shot("erp-04.webp", "Employee requests, payroll & tasks", "HR"),
      shot("erp-22.webp", "Employee self-service portal", "HR"),
      shot("erp-25.webp", "Employee experience & settlements", "HR"),
      shot("erp-10.webp", "Employee profile & account settings", "HR"),
    ],
  },
  {
    name: "Twsaa Employee Monitoring",
    category: "Back-end",
    desc: "Cross-platform workforce monitoring with desktop apps, backend APIs, and a web administration dashboard.",
    longDesc: "A cross-platform workforce monitoring and productivity management system designed to track work activity and provide centralized performance insights. The solution integrates desktop applications, backend APIs, and a web-based administration dashboard, with support for Windows and macOS.",
    tech: ["Laravel", "Vue 3", "TypeScript", "Electron", "MariaDB"],
    accent: "text-teal-300",
    glow: "from-teal-500/30 to-cyan-500/20",
    images: [
      shot("monitoring-16.webp", "Manager dashboard — monitoring overview"),
      shot("monitoring-20.webp", "Performance & analytics"),
      shot("monitoring-23.webp", "Employee desktop agent — work sessions"),
    ],
    highlights: ["Work activity tracking", "Centralized performance insights", "Desktop applications and backend APIs", "Web-based administration dashboard", "Windows and macOS support"],
    repo: "https://github.com/gida9/twsaa-employee-monitoring",
  },
  {
    name: "DineQR",
    category: "Back-end",
    desc: "Restaurant management and QR ordering platform for digital menus, kitchen operations, and cashier billing.",
    longDesc: "DineQR is a Laravel-based restaurant management system that simplifies QR ordering, digital menus, kitchen operations, waiter services, cashier billing, and employee management.",
    tech: ["PHP 8.4", "Laravel", "MySQL", "Blade", "JavaScript", "CSS", "Vite"],
    accent: "text-pink-400",
    glow: "from-pink-500/30 to-purple-500/20",
    highlights: ["QR-based ordering and digital menus", "Kitchen and waiter order management", "Cashier billing with flexible payment splitting", "Table, product, and category management", "Employee workspaces with role-based access", "Customer service requests", "Arabic and English support"],
    repo: "https://github.com/gida9/DineQR",
    developmentStatus: "active",
    payment: { mode: "demo", liveGatewayConnected: false },
    testing: { passed: 135, assertions: 825 },
    images: [
      shot("dineqr-26.webp", "Kitchen screen — live orders"),
      shot("dineqr-03.webp", "Tables & QR codes"),
      shot("dineqr-29.webp", "Menu design studio"),
      shot("dineqr-17.webp", "Waiter workspace"),
      shot("dineqr-32.webp", "Kitchen order flow"),
      shot("dineqr-31.webp", "Table reservations"),
      shot("dineqr-24.webp", "Access links for kitchen and waiter screens"),
      shot("dineqr-07.webp", "Stations & cashier workspaces"),
      shot("dineqr-15.webp", "Employees & permissions"),
      shot("dineqr-11.webp", "Restaurant settings"),
    ],
  },
  {
    name: "Homepage Redesign",
    category: "Front-end",
    desc: "Restructured the company homepage — clearer hierarchy and faster comprehension for first-time visitors.",
    longDesc:
      "Audited the existing landing page, mapped user goals, and rebuilt the layout from scratch — new hero, refined typography scale, and a section flow that surfaces the most-asked questions first.",
    tech: ["HTML", "CSS", "JavaScript"],
    accent: "text-orange-300",
    glow: "from-orange-500/30 to-pink-500/20",
    highlights: [
      "Information architecture rework",
      "Accessible, responsive layout",
      "Faster path to key info",
    ],
    repo: null,
  },
  {
    name: "Store Builder",
    category: "Front-end",
    desc: "Drag-and-drop storefront builder letting non-technical users launch online stores without code.",
    longDesc:
      "Visual editor with drag-and-drop sections, theme tokens, and live preview — non-technical merchants can publish a storefront in minutes.",
    tech: ["JavaScript", "HTML", "CSS"],
    accent: "text-violet-300",
    glow: "from-violet-500/30 to-blue-500/20",
    highlights: ["Drag-and-drop sections", "Live preview", "No-code publishing"],
    repo: null,
  },
  {
    name: "Ticketing System",
    category: "Back-end",
    desc: "Internal support ticketing that raised team throughput and reduced repeat issues across departments.",
    longDesc:
      "Workflow-driven ticketing built on K2 with .NET integrations. Categorized intake, SLA timers, and routing rules cut response time and surfaced recurring root causes.",
    tech: ["K2", ".NET", "SQL Server"],
    accent: "text-amber-300",
    glow: "from-amber-500/30 to-orange-500/20",
    highlights: [
      "Workflow automation",
      "SLA & escalation rules",
      "Cross-department routing",
    ],
    repo: null,
  },
  {
    name: "IoT Temperature Monitor",
    category: "IoT",
    desc: "Raspberry-Pi monitoring station with LED indicator and mobile alerts when readings exceed 40°C.",
    longDesc:
      "Sensor-driven monitor on Raspberry Pi. Continuously reads ambient temperature, lights an LED locally, and pushes a mobile alert when the reading crosses the configured threshold.",
    tech: ["Raspberry Pi", "Python", "Sensors"],
    accent: "text-teal-300",
    glow: "from-teal-500/30 to-cyan-500/20",
    highlights: [
      "Continuous sensor polling",
      "Threshold-based alerts",
      "Local LED + mobile push",
    ],
    repo: null,
  },
];

