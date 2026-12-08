import {
  BrainCircuit,
  CloudCog,
  Code2,
  LayoutGrid,
  Server,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ProductLogo } from "@/components/ServiceMark";

export type Faq = { q: string; a: string };
export type Point = { title: string; body: string };

export type Service = {
  slug: string;
  name: string;
  /** Hero title split into a light and a bold part, e.g. "Microsoft 365" / "Solutions". */
  heroLight: string;
  heroBold: string;
  icon: LucideIcon;
  /** Microsoft product logos shown instead of the line icon (files in public/logos). */
  logos?: ProductLogo[];
  image: string;
  imageAlt: string;
  summary: string;
  intro: string[];
  offerings: string[];
  benefits: Point[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    heroLight: "Microsoft 365",
    heroBold: "Modern Work",
    icon: LayoutGrid,
    logos: [{ src: "/logos/microsoft-365.svg", name: "Microsoft 365" }],
    image: "/images/svc-microsoft-365.jpg",
    imageAlt: "Two colleagues collaborating at a desk in a bright modern office",
    summary:
      "Boost productivity and collaboration with Teams, SharePoint, Exchange and the full Microsoft 365 suite, set up and secured the right way.",
    intro: [
      "Microsoft 365 is far more than email and Office apps. Used well, it becomes the digital workplace where your people communicate, share knowledge and get work done, securely, from anywhere.",
      "R & P Consulting plans, deploys and optimises Microsoft 365 around how your teams actually work. We handle the migration, the governance and the security, and we help your people adopt the tools with confidence.",
    ],
    offerings: [
      "Microsoft 365 deployment & tenant configuration",
      "Email & file migration (Google Workspace, on-premise, other tenants)",
      "Microsoft Teams, SharePoint & OneDrive rollout",
      "Intranets & document management",
      "Identity, access & device management (Entra ID, Intune)",
      "Microsoft 365 Copilot readiness & adoption",
      "Licence reviews & optimisation",
      "User training & change management",
    ],
    benefits: [
      { title: "Work from anywhere", body: "Give every employee secure access to files, chat and meetings on any device." },
      { title: "One source of truth", body: "Replace scattered drives and attachments with organised, searchable content." },
      { title: "Built-in security", body: "Protect identities, devices and data with policies configured to best practice." },
      { title: "Lower licence spend", body: "Pay only for what you use, with plans matched to each role." },
      { title: "Faster adoption", body: "Practical training that gets people using new tools from day one." },
      { title: "Ready for AI", body: "Prepare your data and permissions so Copilot delivers safe, useful results." },
    ],
    faqs: [
      {
        q: "Can you migrate us from Google Workspace or an on-premise server?",
        a: "Yes. We migrate mail, calendars, contacts and files from Google Workspace, on-premise Exchange and file servers, or another Microsoft 365 tenant, with planned cut-overs that minimise disruption.",
      },
      {
        q: "Which Microsoft 365 plan do we need?",
        a: "It depends on your size, security needs and the apps people use. We review your requirements and recommend the most cost-effective mix of Business, Enterprise and frontline licences.",
      },
      {
        q: "How long does a typical rollout take?",
        a: "Small organisations can be live within two to four weeks. Larger or more complex environments are delivered in phases, agreed upfront in your roadmap.",
      },
      {
        q: "Do you help with Copilot?",
        a: "Yes. We assess data readiness and permissions, run pilots with selected teams and build adoption plans so Copilot delivers value safely.",
      },
    ],
  },
  {
    slug: "dynamics-365",
    name: "Dynamics 365",
    heroLight: "Dynamics 365",
    heroBold: "Business Applications",
    icon: Workflow,
    logos: [{ src: "/logos/dynamics-365.svg", name: "Dynamics 365" }],
    image: "/images/svc-dynamics-365.jpg",
    imageAlt: "Close-up of a business dashboard showing performance metrics and trend lines",
    summary:
      "Connect sales, customer service, finance and operations in one platform, so every team works from the same, up-to-date picture.",
    intro: [
      "Growing businesses often outgrow spreadsheets and disconnected systems. Dynamics 365 brings customer, financial and operational data together in one platform, so decisions are based on the full picture.",
      "We implement, configure and extend Dynamics 365 around the way you already work, migrate your data safely and stay with you after go-live so the system keeps pace with the business.",
    ],
    offerings: [
      "Dynamics 365 Sales",
      "Dynamics 365 Customer Service & Field Service",
      "Dynamics 365 Customer Insights (marketing)",
      "Dynamics 365 Business Central",
      "Dynamics 365 Finance & Supply Chain Management",
      "Data migration from legacy CRM & ERP systems",
      "Integrations with existing systems",
      "Support, optimisation & licence reviews",
    ],
    benefits: [
      { title: "360° customer view", body: "Every interaction, quote and case in one place for sales and service teams." },
      { title: "Connected finance & operations", body: "Orders, stock, invoices and reporting in one system instead of many." },
      { title: "Real-time reporting", body: "See what is happening now, not what happened last month." },
      { title: "Scales with you", body: "Add users, modules and capabilities as the business grows." },
      { title: "Fits your way of working", body: "Configured around your processes rather than forcing new ones." },
      { title: "Copilot built in", body: "AI assistance for drafting, summarising and forecasting inside the apps." },
    ],
    faqs: [
      {
        q: "Is Dynamics 365 right for a mid-sized business?",
        a: "Yes. Dynamics 365 is modular, so you can start with the apps you need, such as Sales or Business Central, and add more over time.",
      },
      {
        q: "What is the difference between Business Central and Finance & Operations?",
        a: "Business Central is an all-in-one ERP for small and mid-sized businesses. Finance and Supply Chain Management suit larger or more complex organisations. We help you choose the right fit.",
      },
      {
        q: "Can you move our data from our current system?",
        a: "Yes. We plan and run the migration from your existing CRM, accounting or ERP system, clean the data on the way and reconcile it before go-live.",
      },
      {
        q: "Do you support systems after go-live?",
        a: "Yes. We offer ongoing support, enhancements and optimisation so your platform keeps pace with the business.",
      },
    ],
  },
  {
    slug: "power-platform",
    name: "Power Platform",
    heroLight: "Power Platform",
    heroBold: "Apps & Automation",
    icon: Zap,
    logos: [{ src: "/logos/power-platform.svg", name: "Power Platform" }],
    image: "/images/svc-power-platform.jpg",
    imageAlt: "Hand-drawn mobile app screen designs on paper beside a pair of glasses",
    summary:
      "Build business apps, automate everyday processes and add AI agents with Power Apps, Power Automate and Copilot Studio, often in weeks rather than months.",
    intro: [
      "Paper forms, email approvals and spreadsheets passed between teams slow everyone down. The Power Platform replaces them with secure apps and automated workflows that connect to the tools you already use.",
      "We design and build solutions with you, set up the governance that keeps them safe, and train your people so they can keep improving them on their own.",
    ],
    offerings: [
      "Power Apps for custom business applications",
      "Power Automate workflow & approval automation",
      "Copilot Studio agents & chatbots",
      "Power Pages portals for customers & partners",
      "Dataverse data modelling",
      "Connectors to Microsoft 365, Dynamics 365 & other systems",
      "Governance, security & a Centre of Excellence",
      "Citizen-developer training & support",
    ],
    benefits: [
      { title: "Fast delivery", body: "Working apps in weeks, built and refined together with the people who use them." },
      { title: "Less manual work", body: "Remove hand-offs, approvals by email and data re-entry." },
      { title: "Connected data", body: "Hundreds of connectors link your apps to the systems you already run." },
      { title: "Secure by design", body: "Built on Microsoft's security, with clear rules for who can build and share." },
      { title: "Lower cost", body: "Low-code delivery costs less than traditional development for many needs." },
      { title: "Empowered teams", body: "Your people learn to make improvements themselves." },
    ],
    faqs: [
      {
        q: "What is the Power Platform?",
        a: "Power Apps, Power Automate, Power BI, Power Pages and Copilot Studio are low-code tools for building apps, automating workflows, analysing data and creating AI agents, all connected to Microsoft 365 and Dynamics 365.",
      },
      {
        q: "Do we need Dynamics 365 to use it?",
        a: "No. The Power Platform works on its own and with Microsoft 365, SharePoint and many other systems. It also works very well alongside Dynamics 365.",
      },
      {
        q: "How do we stop apps from getting out of control?",
        a: "We set up environments, data-loss prevention policies and a simple Centre of Excellence, so people can build safely and IT keeps oversight.",
      },
      {
        q: "Can our own staff build apps?",
        a: "Yes. We train and coach citizen developers, and our consultants handle the more complex solutions and integrations.",
      },
    ],
  },
  {
    slug: "cloud-azure",
    name: "Cloud & Azure",
    heroLight: "Cloud &",
    heroBold: "Azure Solutions",
    icon: CloudCog,
    logos: [{ src: "/logos/azure.svg", name: "Microsoft Azure" }],
    image: "/images/svc-cloud-azure.jpg",
    imageAlt: "Neatly organised network cables connected to servers in a data centre",
    summary:
      "Plan, migrate and optimise workloads in the cloud with a scalable, cost-aware Azure foundation built for growth.",
    intro: [
      "Moving to the cloud should make your business faster, more resilient and more cost-effective. Without a plan, it can do the opposite.",
      "R & P Consulting designs secure Azure foundations, migrates servers, applications and data with minimal downtime, and keeps your environment optimised long after go-live.",
    ],
    offerings: [
      "Cloud readiness assessments & roadmaps",
      "Azure landing zones & governance",
      "Server, application & database migration",
      "Hybrid cloud & connectivity",
      "Backup, disaster recovery & business continuity",
      "Azure Virtual Desktop",
      "Cost management & optimisation",
      "Security posture reviews",
    ],
    benefits: [
      { title: "Lower infrastructure cost", body: "Replace ageing hardware and pay only for the capacity you use." },
      { title: "Resilience by design", body: "Built-in redundancy, backup and recovery across regions." },
      { title: "Scale on demand", body: "Add capacity in minutes for growth, peaks and new projects." },
      { title: "Stronger security", body: "Enterprise-grade identity, encryption and threat protection." },
      { title: "Governed and compliant", body: "Policies, budgets and controls that keep the cloud tidy." },
      { title: "Room to innovate", body: "A platform ready for analytics, AI and modern applications." },
    ],
    faqs: [
      {
        q: "Should we move everything to the cloud?",
        a: "Not always. We assess each workload and recommend whether to migrate, modernise, keep on-premise or retire it, often resulting in a hybrid approach.",
      },
      {
        q: "How do you keep downtime to a minimum during migration?",
        a: "We migrate in planned waves, test thoroughly in parallel and schedule cut-overs outside business hours.",
      },
      {
        q: "How can we control Azure costs?",
        a: "We right-size resources, apply reservations and savings plans, set budgets and alerts, and review spend regularly.",
      },
      {
        q: "Is our data safe in Azure?",
        a: "Azure provides strong security controls. We configure identity, network, encryption and monitoring to best practice, and can host data in your preferred region.",
      },
    ],
  },
  {
    slug: "managed-it",
    name: "Infrastructure & Managed IT",
    heroLight: "Infrastructure &",
    heroBold: "Managed IT",
    icon: Server,
    image: "/images/svc-managed-it.jpg",
    imageAlt: "IT support specialist wearing a headset working at a computer",
    summary:
      "Reliable networks, devices and servers, monitored and maintained so your team can focus on the work that matters.",
    intro: [
      "Every hour lost to IT problems is an hour your team isn't serving customers. Our managed IT services keep your environment healthy, secure and up to date, proactively, rather than waiting for something to break.",
      "From the helpdesk to the server room, we become an extension of your team, with clear service levels and a single point of contact.",
    ],
    offerings: [
      "Helpdesk & end-user support",
      "24/7 monitoring & alerting",
      "Patch, update & vulnerability management",
      "Network, Wi-Fi & firewall management",
      "Endpoint security & device management",
      "Backup monitoring & restore testing",
      "IT asset & licence management",
      "Strategic IT reviews & budgeting",
    ],
    benefits: [
      { title: "Fewer disruptions", body: "Problems are spotted and fixed before users notice them." },
      { title: "Predictable costs", body: "A fixed monthly fee instead of unexpected repair bills." },
      { title: "Expert team on call", body: "Access to a broad bench of skills without hiring them all." },
      { title: "Always up to date", body: "Systems patched and secured on a regular schedule." },
      { title: "Clear accountability", body: "Agreed service levels, regular reports and one point of contact." },
      { title: "Strategic guidance", body: "Technology plans aligned with your business goals." },
    ],
    faqs: [
      {
        q: "What does a managed IT service include?",
        a: "Typically helpdesk support, monitoring, patching, security, backup checks and regular reviews. We tailor the scope to your environment and needs.",
      },
      {
        q: "Can you work alongside our internal IT team?",
        a: "Yes. Many clients use us for co-managed IT, covering after-hours support, specialist skills or specific systems.",
      },
      {
        q: "How quickly do you respond?",
        a: "Response times are agreed in your service level agreement, with priority handling for critical issues.",
      },
      {
        q: "Do you support on-site as well as remote?",
        a: "Most issues are resolved remotely for speed, with on-site visits arranged when they're needed.",
      },
    ],
  },
  {
    slug: "ai-data",
    name: "AI & Data Analytics",
    heroLight: "AI &",
    heroBold: "Data Analytics",
    icon: BrainCircuit,
    logos: [{ src: "/logos/power-bi.svg", name: "Power BI" }],
    image: "/images/svc-ai-data.jpg",
    imageAlt: "Laptop screen showing business analytics charts and graphs",
    summary:
      "Unlock insight from your data and put practical AI to work, from Copilot adoption to dashboards and intelligent automation.",
    intro: [
      "Most organisations sit on valuable data spread across systems, spreadsheets and inboxes. Turning it into decisions, and putting AI to work safely, is where the real value lies.",
      "We help you build a trustworthy data foundation, deliver reporting that people actually use, and identify AI use cases with a clear return, then build and govern them responsibly.",
    ],
    offerings: [
      "Data strategy & readiness assessments",
      "Microsoft Fabric & data platform design",
      "Power BI dashboards & self-service reporting",
      "AI use-case discovery workshops",
      "Copilot & AI agent development",
      "Intelligent document processing",
      "Process automation with AI",
      "AI governance & responsible-use policies",
    ],
    benefits: [
      { title: "Decisions backed by data", body: "Trusted, timely numbers that leaders can act on." },
      { title: "Hours saved every week", body: "Automate reporting, document handling and routine tasks." },
      { title: "Practical AI", body: "Focused on use cases with measurable business value." },
      { title: "Governed and safe", body: "Clear policies, permissions and oversight for AI tools." },
      { title: "Self-service insight", body: "Teams explore data themselves without waiting on IT." },
      { title: "Future-ready platform", body: "A modern data foundation that grows with your ambitions." },
    ],
    faqs: [
      {
        q: "Where should we start with AI?",
        a: "With a short discovery workshop. We identify the processes where AI can save time or improve decisions, then prioritise by value and effort.",
      },
      {
        q: "Is our data ready for AI?",
        a: "We assess data quality, structure and permissions, and put the right foundations in place so AI tools return accurate, secure results.",
      },
      {
        q: "Can you build custom AI agents?",
        a: "Yes. Using Copilot Studio and Azure AI services, we build agents that answer questions, complete tasks and integrate with your systems.",
      },
      {
        q: "How do we keep AI use responsible?",
        a: "We help you define policies, access controls and monitoring so AI is used ethically, securely and in line with regulations.",
      },
    ],
  },
  {
    slug: "software-development",
    name: "Custom Software Development",
    heroLight: "Custom Software",
    heroBold: "Development",
    icon: Code2,
    image: "/images/svc-software.jpg",
    imageAlt: "Two developers reviewing code together on large monitors",
    summary:
      "Web apps, client portals, integrations and line-of-business tools designed around how your organisation actually works.",
    intro: [
      "Sometimes off-the-shelf software can't do what your business needs. That's when a well-designed custom solution becomes a real competitive advantage.",
      "Our developers design, build and support secure, scalable applications on Microsoft Azure: from client portals and internal tools to integrations that make your systems work as one.",
    ],
    offerings: [
      "Web & mobile application development",
      "Client & partner portals",
      "System integration & APIs",
      "Application modernisation",
      "Rapid prototyping & proof of concept",
      "Solution architecture",
      "Testing & quality assurance",
      "Ongoing support & enhancements",
    ],
    benefits: [
      { title: "Built for your process", body: "Software that fits how you work, not the other way round." },
      { title: "Connected systems", body: "Data flows automatically between the tools you already use." },
      { title: "Secure by design", body: "Modern security practices built in from the first line of code." },
      { title: "Fast feedback", body: "Prototypes and short iterations keep the project on track." },
      { title: "Cloud-native scale", body: "Hosted on Azure to grow with demand." },
      { title: "Long-term partner", body: "We support and evolve the solution after launch." },
    ],
    faqs: [
      {
        q: "How do you scope a custom project?",
        a: "We start with a discovery phase to understand goals, users and constraints, then provide a clear scope, timeline and estimate.",
      },
      {
        q: "Do we own the code?",
        a: "Yes. Unless otherwise agreed, the solution and its source code belong to you.",
      },
      {
        q: "Can you modernise an existing application?",
        a: "Yes. We can re-platform, refactor or rebuild legacy applications in stages to reduce risk.",
      },
      {
        q: "Which technologies do you use?",
        a: "Primarily Microsoft technologies (.NET, Azure, Power Platform) alongside modern web frameworks, chosen to suit each project.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
