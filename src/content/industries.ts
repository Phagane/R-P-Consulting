import {
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Building2,
  type LucideIcon,
} from "lucide-react";
import type { Point } from "./services";

export type Industry = {
  slug: string;
  name: string;
  heroLight: string;
  heroBold: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  summary: string;
  intro: string[];
  challenges: string[];
  solutions: (Point & { service: string })[];
  outcomes: string[];
};

export const industries: Industry[] = [
  {
    slug: "financial-services",
    name: "Financial Services",
    heroLight: "Technology for",
    heroBold: "Financial Services",
    icon: Landmark,
    image: "/images/ind-financial.jpg",
    imageAlt: "Monitor displaying financial performance graphs",
    summary:
      "Secure, compliant technology for banks, insurers, asset managers and fintechs that need to move fast without adding risk.",
    intro: [
      "Financial services firms operate under constant pressure: rising client expectations, tightening regulation and evolving cyber threats.",
      "We help financial organisations modernise securely, with client-centric systems, automated processes and the data controls regulators expect.",
    ],
    challenges: [
      "Meeting regulatory and data-protection requirements",
      "Protecting sensitive client data from cyber threats",
      "Legacy systems that slow down innovation",
      "Manual onboarding, compliance and reporting processes",
    ],
    solutions: [
      { title: "Client relationship management", body: "A single view of every client across advisers and channels.", service: "dynamics-365" },
      { title: "Secure modern workplace", body: "Microsoft 365 with strong identity, data-loss prevention and compliance controls.", service: "microsoft-365" },
      { title: "Regulatory reporting", body: "Automated, auditable reporting with Power BI and governed data.", service: "ai-data" },
      { title: "Resilient cloud infrastructure", body: "Azure environments designed for availability and recovery.", service: "cloud-azure" },
    ],
    outcomes: ["Faster client onboarding", "Stronger compliance posture", "Reduced operational risk", "Better client experience"],
  },
  {
    slug: "manufacturing-retail",
    name: "Manufacturing & Retail",
    heroLight: "Technology for",
    heroBold: "Manufacturing & Retail",
    icon: Factory,
    image: "/images/ind-manufacturing.jpg",
    imageAlt: "Industrial robot arm on a modern manufacturing line",
    summary:
      "Connected operations, visible supply chains and data-driven decisions for manufacturers, distributors and retailers.",
    intro: [
      "Margins depend on efficiency: knowing what is in stock, what is in production and what customers will want next.",
      "We connect the shop floor, warehouse, store and back office so information flows in real time and teams can act on it.",
    ],
    challenges: [
      "Limited visibility across inventory and the supply chain",
      "Disconnected ERP, warehouse and sales systems",
      "Manual processes on the floor and in the back office",
      "Forecasting demand in volatile markets",
    ],
    solutions: [
      { title: "Integrated ERP", body: "Finance, inventory and operations in one platform with Dynamics 365.", service: "dynamics-365" },
      { title: "Operational dashboards", body: "Real-time insight into production, stock and sales performance.", service: "ai-data" },
      { title: "Frontline apps", body: "Simple mobile apps for inspections, stock counts and field work.", service: "software-development" },
      { title: "Reliable infrastructure", body: "Managed networks and devices across sites and stores.", service: "managed-it" },
    ],
    outcomes: ["Lower inventory costs", "Fewer stock-outs", "Higher productivity", "Faster, better decisions"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    heroLight: "Technology for",
    heroBold: "Healthcare",
    icon: HeartPulse,
    image: "/images/ind-healthcare.jpg",
    imageAlt: "Doctor showing a patient information on a tablet",
    summary:
      "Secure collaboration, streamlined administration and protected patient data for practices, clinics and healthcare providers.",
    intro: [
      "Healthcare teams need to spend their time on patients, not paperwork, while keeping highly sensitive information secure.",
      "We help healthcare providers simplify administration, connect their teams and protect patient data with the right controls.",
    ],
    challenges: [
      "Protecting confidential patient information",
      "Administrative workload taking time from care",
      "Coordination between departments and sites",
      "Ageing systems and devices",
    ],
    solutions: [
      { title: "Secure collaboration", body: "Microsoft Teams and SharePoint configured for clinical and admin teams.", service: "microsoft-365" },
      { title: "Process automation", body: "Automate bookings, referrals, forms and approvals.", service: "power-platform" },
      { title: "Managed devices & security", body: "Protected endpoints and monitored infrastructure.", service: "managed-it" },
      { title: "Operational insight", body: "Dashboards for capacity, performance and resource planning.", service: "ai-data" },
    ],
    outcomes: ["More time for patients", "Protected patient data", "Smoother administration", "Better-connected teams"],
  },
  {
    slug: "education",
    name: "Education",
    heroLight: "Technology for",
    heroBold: "Education",
    icon: GraduationCap,
    image: "/images/ind-education.jpg",
    imageAlt: "Students working together around a laptop",
    summary:
      "Digital learning environments, simpler administration and secure networks for schools, colleges and universities.",
    intro: [
      "Educators and learners expect seamless digital experiences, while institutions manage tight budgets and growing security risks.",
      "We help schools, colleges and universities deliver connected learning, simplify administration and keep their environments secure.",
    ],
    challenges: [
      "Supporting hybrid and digital learning",
      "Managing large numbers of users and devices",
      "Protecting student data and preventing cyber attacks",
      "Stretched IT budgets and teams",
    ],
    solutions: [
      { title: "Connected classrooms", body: "Microsoft 365 and Teams for learning, collaboration and communication.", service: "microsoft-365" },
      { title: "Student & admin systems", body: "Apps and workflows for admissions, enrolment and administration.", service: "power-platform" },
      { title: "Device & network management", body: "Managed, secure devices and campus networks.", service: "managed-it" },
      { title: "Cloud infrastructure", body: "Scalable, cost-effective hosting for learning platforms.", service: "cloud-azure" },
    ],
    outcomes: ["Engaging digital learning", "Less admin for staff", "Secure student data", "Predictable IT costs"],
  },
  {
    slug: "public-sector",
    name: "Public Sector & NGOs",
    heroLight: "Technology for",
    heroBold: "Public Sector & NGOs",
    icon: Building2,
    image: "/images/ind-public-sector.jpg",
    imageAlt: "Classical government building with tall white columns",
    summary:
      "Citizen-focused, transparent and cost-effective technology for government departments, municipalities and non-profit organisations.",
    intro: [
      "Public bodies and NGOs must do more with limited resources, while serving communities transparently and securely.",
      "We help public-sector organisations and non-profits modernise service delivery, improve collaboration and make every part of their budget count.",
    ],
    challenges: [
      "Delivering better services with limited budgets",
      "Legacy, paper-based processes",
      "Transparency, governance and reporting obligations",
      "Securing citizen and donor data",
    ],
    solutions: [
      { title: "Digital service delivery", body: "Online forms, portals and case management for citizens and beneficiaries.", service: "software-development" },
      { title: "Process automation", body: "Replace paper-based workflows with automated approvals and tracking.", service: "power-platform" },
      { title: "Collaboration & governance", body: "Secure document management and teamwork with Microsoft 365.", service: "microsoft-365" },
      { title: "Impact reporting", body: "Transparent dashboards for stakeholders, funders and oversight bodies.", service: "ai-data" },
    ],
    outcomes: ["Better citizen services", "Lower operating costs", "Greater transparency", "Secure, compliant data"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
