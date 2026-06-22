import { WorkExperience } from "@/types";

export const experiences: WorkExperience[] = [
  {
    id: "mengantar",
    company: "PT Mengantar Karya Bangsa",
    companyDesc:
      "Malang-based tech startup providing free delivery coordination platform for Indonesian sellers.",
    role: "Lead Mobile Developer",
    period: "Oct 2023 – Present",
    highlights: [
      "Design, develop, and maintain Flutter apps: Mengantar Mobile & Formulir Mobile",
      "Contributed to 200k+ downloads on Google Play Store",
      "Define and enforce mobile architecture using BLoC and GetX state management",
      "Lead technical discussions and propose architectural decisions when scaling the app",
      "Monitor crash reports via Firebase Crashlytics and implement analytics with Mixpanel",
      "Work closely with Backend Engineers, UI/UX Designers, Product Managers, and QA",
    ],
    tags: ["Flutter", "Dart", "BLoC", "GetX", "Firebase", "Mixpanel"],
  },
  {
    id: "prixa",
    company: "Prixa.ai",
    companyDesc:
      "Jakarta-based AI-driven digital health platform for corporate health benefits.",
    role: "Mobile Developer",
    period: "Oct 2022 – Oct 2023",
    highlights: [
      "Built Corporate Health Benefit app using Flutter Framework",
      "Collaborated with UI/UX Designer for pixel-perfect UI implementation",
      "Integrated telemedicine, pharmacy delivery, lab tests, and health content features",
      "Worked with QA Engineers and Product Owner for sprint planning",
    ],
    tags: ["Flutter", "Dart", "REST API", "HealthTech"],
  },
  {
    id: "pgas",
    company: "PT PGAS Telekomunikasi Nusantara",
    companyDesc:
      "Subsidiary of PT Perusahaan Gas Negara offering high-capacity telecom services domestically and internationally.",
    role: "Senior Staff — IT Programmer",
    period: "Oct 2018 – Oct 2022",
    highlights: [
      "Built and maintained Helpdesk Application, DCIS, and HRIS using PHP and Flutter",
      "Managed VMWare infrastructure: 2 hosts, 98 VMs",
      "Administered Cisco and Mikrotik network equipment",
      "Managed Fortigate firewall, Cpanel hosting, and Office 365 email server",
    ],
    tags: ["PHP", "Flutter", "VMWare", "Cisco", "Fortigate", "MySQL"],
  },
  {
    id: "mitra",
    company: "PT Mitra Infoparama",
    companyDesc:
      "Indonesian IT services and consulting company serving major enterprise clients.",
    role: "IT Project Lead",
    period: "Aug 2012 – Oct 2018",
    highlights: [
      "Led web and mobile projects for BTPN Syariah, McDonald's, and Bank Bukopin Syariah",
      "Managed project planning, monitoring, and budgeting across 1,850 locations",
      "Delivered large-scale Windows upgrade and patch projects for BTPN Syariah",
      "Built internal tools: Asset Tracking, Project Management & Ticketing, e-Learning platform",
    ],
    tags: ["Project Management", "PHP", "Agile", "Enterprise", "Web", "Mobile"],
  },
];
