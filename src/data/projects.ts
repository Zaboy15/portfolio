import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "mengantar-mobile",
    title: "Mengantar Mobile",
    description:
      "Consumer-facing logistics app enabling sellers across Indonesia to coordinate COD and non-COD deliveries with real-time tracking and auto-monitoring tools.",
    tags: ["Flutter", "BLoC", "Firebase Analytics", "Mixpanel", "Crashlytics"],
    metrics: "200k+ Downloads",
    link: "https://play.google.com/store/apps/details?id=com.mengantar",
  },
  {
    id: "formulir-mobile",
    title: "Formulir Mobile",
    description:
      "Internal field form and document management app built for operational teams at PT Mengantar Karya Bangsa, streamlining on-ground data collection.",
    tags: ["Flutter", "BLoC", "Firebase Crashlytics", "REST API", "Firebase Analytics", "Crashlytics"],
    metrics: "1k+ Downloads",
    link: "https://play.google.com/store/apps/details?id=com.mengantar.form",
  },
  {
    id: "prixa-health",
    title: "Prixa Corporate Health",
    description:
      "AI-powered corporate health benefit platform integrating symptom-check, telemedicine, pharmacy delivery, lab tests, and health content in one holistic system.",
    tags: ["Flutter", "AI", "REST API", "Healthcare", "Telemedicine"],
    link: "https://prixa.ai",
  },
  {
    id: "pgas-hris",
    title: "PGAS Internal Suite",
    description:
      "Enterprise suite of internal tools for PT PGAS Telekomunikasi Nusantara including Helpdesk Application, Data Center Information System, and HRIS.",
    tags: ["PHP", "Express.js", "Flutter", "MySQL", "Office 365"],
  },
];
