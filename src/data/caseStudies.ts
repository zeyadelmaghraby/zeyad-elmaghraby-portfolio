import {
  AppWindow,
  Archive,
  BarChart3,
  Building2,
  Database,
  FileSignature,
  FileText,
  FolderTree,
  Inbox,
  ListChecks,
  Route,
  Search,
  Send,
  Target,
  Trophy,
  UserCheck,
  WandSparkles,
  DoorOpen,
  Languages,
  MailCheck,
  MonitorSmartphone,
  MoonStar,
  Package,
  ScrollText,
  ShieldCheck,
  UserPlus,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export interface Screenshot {
  src: string;
  title: string;
  caption: string;
  /** Only when this screenshot's size differs from the gallery default */
  width?: number;
  height?: number;
}

export interface PhoneScreen {
  title: string;
  caption: string;
  /** One image per locale id, e.g. { en: "...", ar: "..." } */
  images: Record<string, string>;
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Short name used in frames and labels */
  shortTitle: string;
  category: string;
  period: string;
  role: string;
  tagline: string;
  overviewTitle: string;
  overview: string[];
  highlights: string[];
  facts: { label: string; value: string }[];
  stats: { value: string; label: string }[];
  technologies: string[];
  /** Desktop screenshot overlapped by a phone screenshot or a second desktop one */
  cover: { desktop: string; phone?: string; secondary?: string };
  journey?: { title: string; actor?: string; description: string; icon: LucideIcon }[];
  features: { title: string; description: string; icon: LucideIcon }[];
  desktop: { width: number; height: number; screens: Screenshot[] };
  phone?: {
    width: number;
    height: number;
    locales: { id: string; label: string }[];
    screens: PhoneScreen[];
  };
  /** The same screen in English and Arabic, shown side by side */
  languages?: { intro: string; english: Screenshot; arabic: Screenshot };
  architecture?: {
    summary: string;
    columns: {
      title: string;
      subtitle: string;
      icon: LucideIcon;
      items: { name: string; detail: string }[];
    }[];
    /** Labels for the arrows between columns (columns.length - 1 entries) */
    connectors: string[];
    footnote: string;
  };
  lifecycle?: { title: string; main: string[]; terminalLabel?: string; terminal?: string[] };
  decisions?: { title: string; decision: string; tradeoff: string }[];
  quality?: string[];
}

const cormsScreen = (file: string) => asset(`projects/corms/${file}.webp`);
const reosScreen = (file: string) => asset(`projects/reos/${file}.webp`);
const marhabaDesktop = (file: string) => asset(`projects/marhaba/desktop/${file}.webp`);
const marhabaPhone = (file: string) => ({
  en: asset(`projects/marhaba/mobile/en-${file}.webp`),
  ar: asset(`projects/marhaba/mobile/ar-${file}.webp`),
});

export const caseStudies: CaseStudy[] = [
  {
    slug: "corms-correspondence-records-management",
    title: "CORMS – Correspondence & Records Management System",
    shortTitle: "CORMS",
    category: "SharePoint · SPFx",
    period: "2026",
    role: "Lead SharePoint / SPFx Developer",
    tagline:
      "An enterprise correspondence and records system for a government entity in Oman, built on Microsoft 365 with a bilingual Arabic / English interface.",
    overviewTitle: "Every letter, from registration to signature",
    overview: [
      "CORMS registers incoming, outgoing and internal correspondence with automatic reference numbers, security classification and Records Hub integration. Each item is triaged, routed, reviewed, approved and digitally signed inside one Microsoft 365 workspace.",
      "The interface is a single-page SPFx app that hosts two Power Apps canvas apps and two PCF code components, with Power Automate handling notifications and signing. It adds a unified task hub, delegation, advanced search and embedded Power BI reports, all in English and Arabic.",
    ],
    highlights: [
      "Incoming, outgoing and internal correspondence with auto-numbering",
      "Multi-stage review and approval with digital signing",
      "Security classification and Records Hub integration",
      "Full Arabic / English interface with right-to-left layout",
    ],
    facts: [
      { label: "Role", value: "Lead SharePoint / SPFx Developer" },
      { label: "Year", value: "2026" },
      { label: "Client", value: "Government entity, Oman" },
      { label: "Platform", value: "Microsoft 365 · SharePoint Online" },
    ],
    stats: [
      { value: "6", label: "Security levels" },
      { value: "2", label: "Languages, full RTL" },
      { value: "2", label: "Embedded canvas apps" },
      { value: "2", label: "PCF code components" },
    ],
    technologies: [
      "SharePoint Framework (SPFx)",
      "React",
      "TypeScript",
      "Fluent UI",
      "Power Automate",
      "Power Apps (Canvas)",
      "PCF",
      "Power BI",
      "SharePoint Online",
      "Elasticsearch",
    ],
    cover: {
      desktop: cormsScreen("01-correspondence-cards"),
      secondary: cormsScreen("13-arabic-rtl"),
    },
    journey: [
      {
        title: "Register",
        description:
          "New correspondence captures type, priority, subject, parties, content type, due date and security level. The reference number is assigned on submission.",
        icon: FileText,
      },
      {
        title: "Triage & route",
        description:
          "Unclassified incoming items wait in a queue until their content type, priority, security level and record classification are confirmed and a next owner is assigned.",
        icon: Route,
      },
      {
        title: "Review & approve",
        description:
          "Approvers decide in sequence. Signature positions are placed on the document before the first signature.",
        icon: UserCheck,
      },
      {
        title: "Sign",
        description:
          "Documents go out for digital signature through one Power Automate flow, and a signing dashboard tracks every request.",
        icon: FileSignature,
      },
      {
        title: "Track",
        description:
          "Tasks, reminders, delegation, an audit trail and Power BI reports keep every item visible until it is closed.",
        icon: BarChart3,
      },
    ],
    features: [
      {
        title: "Correspondence register",
        description:
          "Incoming, outgoing and internal correspondence in card or table views, with counters, saved views and colour cues for on schedule, due soon and overdue.",
        icon: Inbox,
      },
      {
        title: "Triage and routing",
        description:
          "Classification is confirmed against Records Hub content types and security levels before an item is routed.",
        icon: Route,
      },
      {
        title: "Approval and e-signing",
        description:
          "Multi-stage approvers, signature placement on the document and a signing flow that keeps the provider behind one contract.",
        icon: FileSignature,
      },
      {
        title: "Unified task hub",
        description:
          "Approvals, signing, final confirmations, to-dos, reminders and follow-ups in one task log, including team tasks.",
        icon: ListChecks,
      },
      {
        title: "Delegation",
        description:
          "Time-boxed delegations with a reason, revocation and a per-user audit history, plus team inboxes.",
        icon: Users,
      },
      {
        title: "Search and reporting",
        description:
          "Advanced search across correspondence and tasks with saved search tabs, and embedded Power BI reports.",
        icon: Search,
      },
    ],
    desktop: {
      width: 2240,
      height: 1073,
      screens: [
        {
          src: cormsScreen("01-correspondence-cards"),
          title: "Correspondence",
          caption:
            "The master correspondence log as cards, with counters for all, pending, overdue and my correspondence. The card edge shows on schedule, due soon or overdue.",
        },
        {
          src: cormsScreen("02-correspondence-list"),
          title: "Correspondence table",
          caption:
            "The same log as a filterable table with reference, subject, security level, status and date, and export to CSV.",
        },
        {
          src: cormsScreen("03-details"),
          title: "Correspondence details",
          caption:
            "A full-page record with tabs for preview, annotations, details, files, file plan, security, audit, timeline, reminders and approvals. The security level can be re-classified.",
        },
        {
          src: cormsScreen("04-approvals"),
          title: "Approvals",
          caption:
            "Approvers in order, each marked when a signature is required. Signature positions can be placed on the document until the first signature.",
        },
        {
          src: cormsScreen("05-my-tasks"),
          title: "My tasks",
          caption:
            "The master task log with all, pending, overdue and team tasks, filtered by approval, signing, final confirmation, to-do, reminders and follow-up.",
        },
        {
          src: cormsScreen("06-inbox"),
          title: "Inbox",
          caption:
            "Incoming, sent and drafts with custom folders and unread and high-priority filters.",
        },
        {
          src: cormsScreen("07-triage-routing"),
          title: "Triage & routing",
          caption:
            "The incoming queue of unclassified items. Content type, priority, security level and record classification come from Records Hub before the item is routed.",
        },
        {
          src: cormsScreen("08-statistics-bi"),
          title: "Statistics (Power BI)",
          caption:
            "Embedded Power BI reports for pending, completed and all cases, plus the incoming and outgoing letter registers. Row data is blurred.",
        },
        {
          src: cormsScreen("09-signing-dashboard"),
          title: "Signing dashboard",
          caption:
            "An administration view of every digital-signature request, with signer, status, dates and signing history.",
        },
        {
          src: cormsScreen("10-new-correspondence"),
          title: "New correspondence",
          caption:
            "A guided form with save as draft, send for review and send for signing. The reference number is assigned automatically on submission.",
        },
        {
          src: cormsScreen("11-search"),
          title: "Search",
          caption:
            "Advanced search across correspondence and tasks, with saved search tabs.",
        },
        {
          src: cormsScreen("12-delegation"),
          title: "Delegation",
          caption:
            "Create and revoke delegations with a reason and a period, with an audit history per user.",
        },
        {
          src: cormsScreen("13-arabic-rtl"),
          title: "Arabic",
          caption:
            "One click switches the whole app to Arabic with a mirrored right-to-left layout.",
        },
      ],
    },
    languages: {
      intro:
        "The language switch mirrors the whole app: navigation, cards, counters and dates move to right-to-left, while the SharePoint page around it stays as it is.",
      english: {
        src: cormsScreen("01-correspondence-cards"),
        title: "Correspondence · English",
        caption: "The correspondence log in English.",
      },
      arabic: {
        src: cormsScreen("13-arabic-rtl"),
        title: "Correspondence · Arabic",
        caption: "The same log in Arabic, right to left.",
      },
    },
    architecture: {
      summary:
        "One SPFx web part hosts the whole single-page app. Approvals and task forms run as embedded canvas apps with PCF components, Power Automate handles notifications and signing, and SharePoint lists remain the system of record.",
      columns: [
        {
          title: "SPFx app",
          subtitle: "React · Fluent UI · TypeScript",
          icon: AppWindow,
          items: [
            { name: "Single-page app", detail: "One web part, routed modules" },
            { name: "English and Arabic", detail: "Runtime language and RTL switch" },
            { name: "Service layer", detail: "Dependency injection per data source" },
          ],
        },
        {
          title: "Power Platform",
          subtitle: "Power Apps · Power Automate",
          icon: Workflow,
          items: [
            { name: "CORMS Approvals", detail: "Canvas app with an approval panel" },
            { name: "CORMS Task Form", detail: "Canvas app with a signing frame" },
            { name: "Approval & notification flows", detail: "Outlook and Teams" },
            { name: "Signing flow", detail: "Provider-neutral e-signature" },
          ],
        },
        {
          title: "Data & integrations",
          subtitle: "Microsoft 365 and services",
          icon: Database,
          items: [
            { name: "SharePoint lists", detail: "System of record" },
            { name: "Records Hub", detail: "Classifications and content types" },
            { name: "Audit index", detail: "Append-only events in Elasticsearch" },
            { name: "Power BI", detail: "Embedded reports" },
          ],
        },
      ],
      connectors: ["Hosts", "Read / write"],
      footnote:
        "No credentials live in the source: environment values come from Dataverse environment variables, connection references and an admin configuration list.",
    },
    decisions: [
      {
        title: "Signing behind one provider-neutral flow",
        decision:
          "The app only calls one Power Automate flow, and its operations, statuses and field names are provider-neutral. Changing the signing provider means replacing the flow's provider actions, with no change to CORMS.",
        tradeoff:
          "Provider settings live in an admin list the app reads in the browser, so the secret rows need their own restricted permissions.",
      },
      {
        title: "Audit events in the shared Records Hub index",
        decision:
          "CORMS writes append-only audit documents to the existing Records Hub audit index, shaped to its mapping and tagged so every read is scoped to CORMS.",
        tradeoff:
          "The shared index has a fixed mapping, so every document must conform to it, and the credential is limited to read and create.",
      },
      {
        title: "Right-to-left on the app, not the page",
        decision:
          "Arabic sets the direction on the app's root element, so switching language never flips the hosting SharePoint page. Theme colours are prefixed CSS variables that work in pop-up panels too.",
        tradeoff:
          "Two mechanisms must stay in step: the app's direction attribute and the Fluent theme's RTL flag for pop-up panels and callouts.",
      },
    ],
    quality: [
      "Smoke tests cover routing, the navigation rail, the English ⇄ Arabic switch with right-to-left persistence, and runtime theme tokens.",
      "A readiness script checks that a solution export can be imported into another environment.",
      "Strict TypeScript, ESLint and Prettier across the SPFx app.",
      "Taken through client user-acceptance testing with written test cases.",
    ],
  },
  {
    slug: "reos-engineering-operations-platform",
    title: "REOS – Engineering Business & Project Operations Platform",
    shortTitle: "REOS",
    category: "SharePoint · SPFx",
    period: "2026",
    role: "Solution Architect & Lead SharePoint / Power Platform Developer",
    tagline:
      "A bilingual English / Arabic operations platform inside SharePoint Online that takes an engineering consultancy from opportunity to proposal, project delivery and closeout.",
    overviewTitle: "From opportunity to project closeout",
    overview: [
      "REOS replaces scattered lists and folders with one branded workspace for clients, opportunities with Go/No-Go, tenders, proposals, projects and controlled documents.",
      "When a proposal is awarded, Power Automate creates a dedicated project site with a standard document structure, permissions and a client portal. Document numbering, reviews, transmittals and closeout run as event-driven workflows, and SharePoint stays the system of record.",
    ],
    highlights: [
      "Business development, project workspace and client portal in one app",
      "Awarded proposals become fully set-up project sites",
      "Document numbering, reviews, transmittals and closeout as workflows",
      "English and Arabic with a mirrored right-to-left layout",
    ],
    facts: [
      { label: "Role", value: "Solution Architect & Lead Developer" },
      { label: "Year", value: "2026" },
      { label: "Client", value: "Engineering consultancy" },
      { label: "Licensing", value: "Standard connectors only" },
    ],
    stats: [
      { value: "3", label: "Experiences in one app" },
      { value: "12", label: "Power Automate flows" },
      { value: "2", label: "Languages, full RTL" },
      { value: "1-click", label: "Project site setup" },
    ],
    technologies: [
      "SharePoint Framework (SPFx)",
      "React",
      "TypeScript",
      "Fluent UI",
      "Power Automate",
      "SharePoint Online",
      "Power Platform Solutions",
      "Microsoft 365",
    ],
    cover: {
      desktop: reosScreen("01-bd-home"),
      secondary: reosScreen("07-arabic-rtl"),
    },
    journey: [
      {
        title: "Opportunity",
        actor: "Business development",
        description:
          "Opportunities are tracked with client, stage, value and owner, and go through a Go/No-Go decision.",
        icon: Target,
      },
      {
        title: "Proposal",
        actor: "Business development",
        description:
          "Proposals are numbered automatically, reviewed and approved, and record the client's outcome.",
        icon: FileText,
      },
      {
        title: "Award",
        actor: "Power Automate",
        description:
          "Setting a proposal to Awarded numbers the project and creates its site, pages and register entry, then emails the project manager.",
        icon: Trophy,
      },
      {
        title: "Deliver",
        actor: "Project team",
        description:
          "Controlled documents are numbered, reviewed in two steps and issued to the client through transmittals and the client portal.",
        icon: Send,
      },
      {
        title: "Close out",
        actor: "Management",
        description:
          "Once the checklist and final handover are complete, closeout is approved and the project is restricted and archived.",
        icon: Archive,
      },
    ],
    features: [
      {
        title: "One workspace, three experiences",
        description:
          "Business development, the project workspace and a client portal in one SPFx web part, with role-based navigation.",
        icon: Building2,
      },
      {
        title: "Award to project site",
        description:
          "An awarded proposal becomes a numbered project with its own site, pages, document libraries, groups and permissions.",
        icon: Trophy,
      },
      {
        title: "Document control",
        description:
          "Automatic document numbers, a two-step review and approval, and transmittals, all started from the REOS screens.",
        icon: FolderTree,
      },
      {
        title: "Client portal",
        description:
          "External clients see only released deliverables, submissions and the final handover for their project.",
        icon: Users,
      },
      {
        title: "One-click site setup",
        description:
          "A setup engine analyzes the site, plans the changes and applies them. Running it again on an up-to-date site changes nothing.",
        icon: WandSparkles,
      },
      {
        title: "English and Arabic",
        description:
          "The whole interface switches to Arabic with a mirrored layout, Arabic month names and SAR amounts.",
        icon: Languages,
      },
    ],
    desktop: {
      width: 2172,
      height: 1106,
      screens: [
        {
          src: reosScreen("01-bd-home"),
          title: "Business development home",
          caption:
            "Live KPIs for active projects, open opportunities with pipeline value, proposals in progress and active clients, with active projects and recent proposals.",
        },
        {
          src: reosScreen("02-opportunities"),
          title: "Opportunities",
          caption:
            "The opportunity pipeline with client, stage, estimated value, owner, Go/No-Go and win or loss status.",
        },
        {
          src: reosScreen("03-proposals"),
          title: "Proposals",
          caption:
            "The proposal register with automatic numbering, revisions, approval status and client outcome.",
        },
        {
          src: reosScreen("04-workflow-requests"),
          title: "Workflow requests",
          caption:
            "Requests for document numbering, reviews and project closeout, with status, project and completion date. Each person sees only their own.",
        },
        {
          src: reosScreen("05-project-workspace"),
          title: "Project workspace",
          caption:
            "An auto-provisioned project home with controlled documents, pending reviews, transmittals, open closeout items, progress and actions.",
        },
        {
          src: reosScreen("06-project-documents"),
          title: "Project documents",
          caption: "The standard numbered document-control structure created for every project.",
          width: 2172,
          height: 700,
        },
        {
          src: reosScreen("07-arabic-rtl"),
          title: "Arabic",
          caption: "One click switches to Arabic with a fully mirrored right-to-left layout.",
        },
      ],
    },
    languages: {
      intro:
        "Each user starts in their Microsoft 365 language and can switch at any time. Navigation, dashboards, registers, dates and amounts all follow, while stored values stay in English so filters and flows keep working.",
      english: {
        src: reosScreen("01-bd-home"),
        title: "Business development home · English",
        caption: "The business development home in English.",
      },
      arabic: {
        src: reosScreen("07-arabic-rtl"),
        title: "Business development home · Arabic",
        caption: "The same page in Arabic, right to left.",
      },
    },
    architecture: {
      summary:
        "SharePoint is the system of record and the SPFx web part is the experience layer. Every workflow starts from a change in a SharePoint list, so no flow runs on a schedule and no premium trigger is needed.",
      columns: [
        {
          title: "SPFx web part",
          subtitle: "React · Fluent UI · TypeScript",
          icon: AppWindow,
          items: [
            { name: "Business development", detail: "Clients, opportunities, tenders, proposals" },
            { name: "Project workspace", detail: "Documents, reviews, transmittals, closeout" },
            { name: "Client portal", detail: "Released deliverables only" },
            { name: "Site setup engine", detail: "Analyze, plan, apply" },
          ],
        },
        {
          title: "Cloud flows",
          subtitle: "Power Automate · 12 flows",
          icon: Workflow,
          items: [
            { name: "Create project from award", detail: "Numbers the project, creates the site" },
            { name: "Complete project setup", detail: "Project information and access" },
            { name: "Client portal access", detail: "Invites the client contacts" },
            { name: "Review, numbering, transmittals", detail: "Started from REOS requests" },
            { name: "Project closeout", detail: "Approval, then archive" },
          ],
        },
        {
          title: "SharePoint sites",
          subtitle: "SharePoint Online",
          icon: Database,
          items: [
            { name: "Business development site", detail: "Registers and libraries" },
            { name: "REOS Requests", detail: "Item-level permissions" },
            { name: "One site per project", detail: "Numbered document libraries" },
            { name: "Client portal page", detail: "Guests in a restricted group" },
          ],
        },
      ],
      connectors: ["List changes", "Create & update"],
      footnote:
        "Approvals and notifications go out through Outlook, Teams and the Power Automate app.",
    },
    lifecycle: {
      title: "Document review lifecycle",
      main: ["Work in progress", "For internal review", "Reviewed", "Approved for submission"],
      terminalLabel: "A rejection at either review returns the document to:",
      terminal: ["Work in progress"],
    },
    decisions: [
      {
        title: "Site setup in the app, site creation in a flow",
        decision:
          "A flow creates the project site and its pages; lists, libraries, groups and permissions are applied by a one-click setup in the REOS page that reuses the tested engine. Rebuilding provisioning as flow calls or an Azure Function was rejected.",
        tradeoff:
          "Setup happens in two stages, so the project manager has to open the new site and run the setup before the project is complete.",
      },
      {
        title: "One requests list for every project site",
        decision:
          "A flow trigger watches one fixed list, and there is one site per project, so document reviews, transmittals and closeout start from a single REOS Requests list. Each person sees only their own requests.",
        tradeoff:
          "Actions are asynchronous: the screens add a request and show its outcome when the flow writes it back.",
      },
      {
        title: "Signals through SharePoint, not premium triggers",
        decision:
          "Calling a flow directly from SPFx would need the premium HTTP trigger, so the page signals through SharePoint instead, for example by setting the project's status to start the next stage.",
        tradeoff:
          "If a signal is missed, the page offers a button to finish the step by hand.",
      },
    ],
    quality: [
      "Unit tests cover the setup engine: column create, update and replace rules, field schema generation, plan idempotency and every site blueprint.",
      "Every SharePoint request goes through one pacing policy that retries throttled calls after the server's Retry-After time.",
      "The flows ship as one Power Platform solution with environment variables and connection references.",
      "Standard connectors only, so it runs on the licences the client already has.",
    ],
  },
  {
    slug: "marhaba-visitor-gate-pass-management",
    title: "Marhaba (مرحبا) – Visitor & Gate Pass Management",
    shortTitle: "Marhaba",
    category: "Power Platform",
    period: "2026",
    role: "Solution design & development",
    tagline:
      "A bilingual English / Arabic Power Apps canvas app that runs the whole visitor journey, from pre-registration and security approval to the gate pass and the reception desk.",
    overview: [
      "Marhaba covers the whole visitor journey in one app: a host pre-registers a visitor, security approves the visits that need it, the visitor receives a gate pass by email, and reception checks people in and out from a live \"who is on site\" desk.",
      "It is built only with standard connectors (SharePoint, Office 365 Outlook and Office 365 Users), so no premium licences are needed, and it is packaged as Power Platform solutions so it can be moved to another tenant.",
    ],
    highlights: [
      "Eight responsive screens for phone, tablet and desktop",
      "English ⇄ Arabic at runtime with full right-to-left layout",
      "Approval rules and every status change enforced in Power Automate",
      "Packaged as managed and unmanaged Power Platform solutions",
    ],
    overviewTitle: "One app for the whole visitor journey",
    facts: [
      { label: "Role", value: "Solution design & development" },
      { label: "Year", value: "2026" },
      { label: "Platform", value: "Microsoft Power Platform" },
      { label: "Licensing", value: "Standard connectors only" },
    ],
    stats: [
      { value: "8", label: "Responsive screens" },
      { value: "2", label: "Languages, full RTL" },
      { value: "4", label: "Power Automate flows" },
      { value: "6", label: "SharePoint lists" },
    ],
    technologies: [
      "Power Apps (Canvas)",
      "Power Fx",
      "Power Automate",
      "SharePoint Online",
      "Office 365 Outlook",
      "Office 365 Users",
      "Power Platform Solutions",
      "Test Studio",
      "PnP PowerShell",
      "Python build tooling",
    ],
    cover: {
      desktop: marhabaDesktop("01-home"),
      phone: marhabaPhone("01-home").ar,
    },
    journey: [
      {
        title: "Pre-register",
        actor: "Host",
        description:
          "A three-step wizard captures the visitor, the visit details and a review. The app previews whether the visit will need approval.",
        icon: UserPlus,
      },
      {
        title: "Approve",
        actor: "Security",
        description:
          "Contractors, restricted locations, after-hours visits and large groups are routed to security. Everything else is approved immediately.",
        icon: ShieldCheck,
      },
      {
        title: "Gate pass",
        actor: "Visitor",
        description:
          "The visitor receives a six-character pass code (MRH-XXXXXX) in a pass email written in the visitor's own language.",
        icon: MailCheck,
      },
      {
        title: "Check in & out",
        actor: "Reception",
        description:
          "Reception checks visitors in with a badge number and ID check, checks them out, and sees overstays. The host is notified on arrival.",
        icon: DoorOpen,
      },
      {
        title: "Close-out",
        actor: "Nightly job",
        description:
          "At 23:30 no-shows are closed, overstays are flagged and each reception desk gets a daily summary.",
        icon: MoonStar,
      },
    ],
    features: [
      {
        title: "One layout, three form factors",
        description:
          "Phone gets a bottom bar and a single column, tablet portrait an icon rail, and desktop a side navigation with master–detail.",
        icon: MonitorSmartphone,
      },
      {
        title: "Runtime language switch",
        description:
          "English ⇄ Arabic without restarting. Navigation, alignment, icons, dates and numbers mirror for RTL, and the choice is saved per user.",
        icon: Languages,
      },
      {
        title: "Rules enforced in the flow",
        description:
          "The app only previews the approval rule. The flow decides, validates each transition and refuses self-approval.",
        icon: ShieldCheck,
      },
      {
        title: "Audit trail",
        description:
          "Every state transition is written to an audit list by the flows, one row per change.",
        icon: ScrollText,
      },
      {
        title: "Role-aware navigation",
        description:
          "Everyone is a Host. Approver, Reception and Admin roles add their own screens and actions.",
        icon: Users,
      },
      {
        title: "Portable packaging",
        description:
          "The site and lists are bound to environment variables, so the solution imports into another environment without re-pointing anything in Studio.",
        icon: Package,
      },
    ],
    desktop: {
      width: 2172,
      height: 1218,
      screens: [
        {
          src: marhabaDesktop("01-home"),
          title: "Home",
          caption:
            "A role-aware dashboard: upcoming visits, requests awaiting approval, who is expected today and who is on site now, with quick actions on the side.",
        },
        {
          src: marhabaDesktop("02-new-visit"),
          title: "New visit",
          caption:
            "Step one of the three-step wizard. The visitor's language decides the language of the pass email they receive.",
        },
        {
          src: marhabaDesktop("03-my-visits"),
          title: "My visits",
          caption:
            "Upcoming, past and all visits with search and colour-coded status filters, laid out as master–detail on large screens.",
        },
        {
          src: marhabaDesktop("04-visit-pass"),
          title: "Visit pass",
          caption:
            "Selecting a visit opens its summary with the pass code, and the actions available to the host: open details, invite again or cancel.",
        },
        {
          src: marhabaDesktop("05-approvals"),
          title: "Approvals",
          caption:
            "Oldest requests first, each stating why it needs approval. Approve and Reject are disabled on your own visits, so another approver must decide.",
        },
        {
          src: marhabaDesktop("06-reception"),
          title: "Reception desk",
          caption:
            "Per-location desk with search by pass code or name, walk-ins, and tabs for expected, on site and left today. Overstays are highlighted.",
        },
        {
          src: marhabaDesktop("07-insights"),
          title: "Insights",
          caption:
            "Visits per day, average time on site, no-shows and breakdowns by visit type and location over 7, 30 or 90 days.",
        },
        {
          src: marhabaDesktop("08-settings"),
          title: "Settings & admin",
          caption:
            "Language, locations, user roles and app settings: working hours, the largest group approved automatically, time zone and email test mode.",
        },
      ],
    },
    phone: {
      width: 668,
      height: 1448,
      locales: [
        { id: "en", label: "English" },
        { id: "ar", label: "العربية" },
      ],
      screens: [
        { title: "Home", caption: "Counters and quick actions", images: marhabaPhone("01-home") },
        { title: "New visit · Visitor", caption: "Wizard step 1", images: marhabaPhone("02-new-visit-visitor") },
        { title: "New visit · Details", caption: "Wizard step 2", images: marhabaPhone("03-new-visit-details") },
        { title: "My visits", caption: "Search and status filters", images: marhabaPhone("04-my-visits") },
        { title: "Visit pass", caption: "Pass card and host actions", images: marhabaPhone("05-visit-details-pass") },
        { title: "Approvals", caption: "Reason for each request", images: marhabaPhone("06-approvals") },
        { title: "Reception desk", caption: "On site with overstay flag", images: marhabaPhone("07-reception") },
        { title: "Insights", caption: "KPIs and visits per day", images: marhabaPhone("08-insights") },
        { title: "Settings", caption: "Language and admin", images: marhabaPhone("09-settings") },
      ],
    },
    architecture: {
      summary:
        "The app never changes a visit's status directly. It saves a draft and calls a flow; the flow validates the transition, applies the rules, updates the item with an ETag check, writes the audit row, sends the emails and returns the result to the app.",
      columns: [
        {
          title: "Canvas app",
          subtitle: "Power Apps · Power Fx",
          icon: AppWindow,
          items: [
            { name: "8 screens", detail: "Responsive, English and Arabic" },
            { name: "Reads lists", detail: "Saves drafts and user preferences" },
            { name: "Calls flows", detail: "Submit and every decision" },
          ],
        },
        {
          title: "Cloud flows",
          subtitle: "Power Automate",
          icon: Workflow,
          items: [
            { name: "F1 Submit Visit Request", detail: "Applies approval rules, issues the pass" },
            { name: "F2 Process Decision", detail: "Approve, reject, cancel, check in, check out" },
            { name: "F3 Notify Host On Arrival", detail: "Triggered when a visit is checked in" },
            { name: "F4 Daily Close-out", detail: "23:30 · no-shows, overstays, summary" },
          ],
        },
        {
          title: "SharePoint lists",
          subtitle: "SharePoint Online",
          icon: Database,
          items: [
            { name: "MRH_Visits", detail: "Visit requests and gate passes" },
            { name: "MRH_Locations", detail: "Sites and reception desks" },
            { name: "MRH_UserRoles", detail: "Approver, Reception, Admin" },
            { name: "MRH_Settings", detail: "Key/value app settings" },
            { name: "MRH_AuditLog", detail: "One row per state transition" },
            { name: "MRH_UserPrefs", detail: "Per-user language" },
          ],
        },
      ],
      connectors: ["Run()", "Read / write"],
      footnote:
        "The flows send Outlook emails to the visitor, the host, the approvers and reception.",
    },
    lifecycle: {
      title: "Status lifecycle",
      terminalLabel: "Terminal states:",
      main: ["Draft", "Pending approval", "Approved", "Checked in", "Checked out"],
      terminal: ["Rejected", "Cancelled", "No-show"],
    },
    decisions: [
      {
        title: "In-app string records instead of a translation list",
        decision:
          "All ~345 strings per language live in two records in App.Formulas, and every label reads from them. Switching language is instant and costs no delegation or load time.",
        tradeoff:
          "A wording change needs a new app version, and translators cannot edit a list.",
      },
      {
        title: "Text columns instead of Person columns",
        decision:
          "Host, approver and reception identities are stored as lower-case email plus display name. Text columns are delegable and indexable, filter cleanly from Power Fx and flow OData, and survive a move to another tenant.",
        tradeoff:
          "No people-picker card or presence in SharePoint views, and a renamed mailbox is not followed automatically.",
      },
      {
        title: "Rules evaluated in the flow, not in the app",
        decision:
          "The app shows a preview of whether a visit needs approval, but the flows make the decision and validate every transition. A client can be bypassed; a flow that reads the caller from the authenticated trigger cannot be told who is calling.",
        tradeoff:
          "Each action waits for one flow run, and the rule exists in two places (one authoritative, one a hint) that must be kept in step.",
      },
    ],
    quality: [
      "Two Test Studio suites inside the app, 7 of 7 cases passing: localisation and RTL helpers, the approval rule hint, role-aware navigation, wizard validation and three end-to-end flow scenarios.",
      "Flows F1–F4 exercised on real runs, including invalid transitions and self-approval attempts.",
      "App checker: no formula errors, no delegation warnings and no accessibility errors.",
      "Checked by hand in English and Arabic on desktop, tablet portrait and phone.",
    ],
  },
];

export const getCaseStudy = (slug: string | undefined) =>
  caseStudies.find((study) => study.slug === slug);
