export type ServiceIconName =
  | "Scale"
  | "Compass"
  | "ClipboardCheck"
  | "SearchCheck"
  | "BookOpen"
  | "Layers"
  | "FileBarChart"
  | "BadgeCheck";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  name: string;
  summary: string;
  icon: ServiceIconName;
  experience: string;
  keyAspects: string[];
  howWeHelp: string[];
  faqs: ServiceFaq[];
}

export interface ServiceArea {
  slug: string;
  number: string;
  title: string;
  lines: string[];
  mobileLines: string[];
  intro: string;
  isPlaceholder: boolean;
  services: ServiceItem[];
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: "direct-tax",
    number: "01",
    title: "Direct Tax",
    lines: ["INCOME TAX"],
    mobileLines: ["INCOME", "TAX"],
    intro:
      "Chartered Accountant-led income tax representation, structuring, statutory audits, and recurring compliance across India.",
    isPlaceholder: false,
    services: [
      {
        slug: "litigation",
        number: "01",
        name: "Litigation",
        icon: "Scale",
        summary:
          "Representation across scrutiny assessments, CIT(A) appeals, and ITAT proceedings.",
        experience:
          "Our tax litigation desk handles faceless assessments, show-cause notices, rectification petitions, and appellate briefs across income tax forums. [Add: years of experience and representative tribunal outcomes]",
        keyAspects: [
          "Strict statutory timelines for responding to faceless assessment notices under Section 143(2) and Section 142(1), as well as reassessment proceedings under Section 148.",
          "Reconciling Form 26AS, AIS, and books of account before filing factual submissions so discrepancies are addressed with documentary evidence.",
          "Preserving legal grounds early in the assessment stage so appellate remedies before CIT(A) and the ITAT remain clean and defensible.",
          "Evaluating stay of demand, penalty abatement under Section 270A/271, and compounding or settlement options where appropriate.",
        ],
        howWeHelp: [
          "Draft point-by-point legal and factual replies to assessment, reassessment, and penalty notices backed by reconciled schedules.",
          "Prepare Paper Books, Statements of Facts, and Grounds of Appeal for CIT(A) and ITAT hearings.",
          "Represent your matter through virtual and physical hearings with clear partner-level review at every stage.",
          "Coordinate stay applications, demand adjustments, and refund follow-ups with the jurisdictional Assessing Officer.",
        ],
        faqs: [
          {
            question: "Can you step in if an assessment notice or draft order has already been issued?",
            answer:
              "Yes. We review the notice history, prior replies filed on the Income Tax e-Filing portal, and underlying ledger trails to prepare focused supplementary submissions or appellate grounds within the remaining statutory window.",
          },
          {
            question: "Do you handle faceless appeals as well as ITAT appearances?",
            answer:
              "Yes. We manage both National Faceless Appeal Centre (NFAC) written submissions and video hearings, as well as Tribunal (ITAT) appeals in coordination with instructing counsel where required.",
          },
        ],
      },
      {
        slug: "advisory",
        number: "02",
        name: "Advisory",
        icon: "Compass",
        summary:
          "Tax opinions on structuring, cross-border payments, and withholding obligations.",
        experience:
          "We advise founders, finance teams, and corporate boards on domestic Income-tax Act provisions and Double Taxation Avoidance Agreement (DTAA) positions. [Add: client sectors served]",
        keyAspects: [
          "Assessing withholding tax (TDS) applicability on cross-border remittances, SaaS subscriptions, royalties, and fees for technical services under Section 195 and relevant DTAAs.",
          "Evaluating corporate restructuring, ESOP taxation, capital gains, and inter-company arrangements before agreements are executed.",
          "Reviewing Permanent Establishment (PE) exposure, Place of Effective Management (POEM), and transfer pricing intersections for growing groups.",
          "Documenting tax positions contemporaneously so audit and assessment queries can be answered consistently.",
        ],
        howWeHelp: [
          "Deliver written tax opinions with clear statutory citations, DTAA analysis, and actionable implementation steps.",
          "Issue Form 15CB certifications alongside Form 15CA guidance for outbound foreign remittances.",
          "Review commercial contracts, term sheets, and inter-company agreements for tax leakage before signing.",
          "Model tax scenarios for entity setup, profit repatriation, and equity or asset transfers.",
        ],
        faqs: [
          {
            question: "When should we seek direct tax advisory on a transaction or contract?",
            answer:
              "Ideally before executing the agreement or initiating a cross-border payment, as withholding obligations, gross-up clauses, and capital gains exemptions depend directly on contract wording and transaction sequencing.",
          },
          {
            question: "Do you provide written opinions suitable for statutory auditors?",
            answer:
              "Yes. Our formal tax opinions document the facts, statutory provisions, judicial precedents, and conclusion in a format finance teams can share with auditors and boards.",
          },
        ],
      },
      {
        slug: "compliance-support",
        number: "03",
        name: "Compliance support",
        icon: "ClipboardCheck",
        summary:
          "Calendar management for advance tax, quarterly TDS/TCS, and annual ITR filings.",
        experience:
          "Our compliance team runs structured monthly and quarterly closing checklists so recurring direct tax filings stay accurate and on schedule. [Add: annual filings volume]",
        keyAspects: [
          "Monthly TDS/TCS deduction accuracy, challan payments by the 7th, and timely quarterly Form 24Q, 26Q, and 27Q filings to prevent late fees and interest.",
          "Quarterly advance tax computations aligned with actual year-to-date profitability rather than rough estimates.",
          "Pre-filing reconciliation of Form 26AS, AIS/TIS, and SFT statements with audited books prior to Income Tax Return (ITR) submission.",
          "Timely issuance of Form 16 and Form 16A certificates and prompt resolution of TRACES defaults.",
        ],
        howWeHelp: [
          "Maintain a dedicated compliance calendar covering TDS payments, quarterly e-TDS returns, advance tax, and annual ITR filings.",
          "Prepare and validate TRACES corrections, lower/nil deduction tracking, and Form 16/16A downloads.",
          "Compute taxable income under MAT/AMT or regular corporate/non-corporate regimes and file ITR-3, ITR-5, ITR-6, or ITR-7 accurately.",
          "Reconcile tax credits and track CPC intimations under Section 143(1) through closure.",
        ],
        faqs: [
          {
            question: "Can you take over mid-year if our earlier TDS returns have TRACES defaults?",
            answer:
              "Yes. We start with a diagnostic of your TRACES justification reports, clear short-deduction or challan mismatch defaults, and then establish a clean monthly workflow.",
          },
          {
            question: "Do you coordinate directly with our internal accounting or payroll software?",
            answer:
              "Yes. We work with standard exports from Tally, Zoho Books, SAP, NetSuite, and payroll platforms to verify TDS registers before challans and returns are filed.",
          },
        ],
      },
      {
        slug: "tax-audit",
        number: "04",
        name: "Tax audit",
        icon: "SearchCheck",
        summary:
          "Section 44AB tax audits with clause-by-clause Form 3CD verification.",
        experience:
          "We conduct statutory tax audits across trading, manufacturing, technology, and professional services entities with rigorous disclosure reviews. [Add: years of tax audit practice]",
        keyAspects: [
          "Determining applicability of Section 44AB turnover thresholds, digital-receipts exemptions, and presumptive taxation transitions.",
          "Verifying high-scrutiny Form 3CD clauses including MSME Section 43B(h) supplier ageing, Section 40A(3) cash limits, TDS disallowances under 40(a)(ia), and ICDS adjustments.",
          "Cross-checking GST returns (GSTR-1/3B/9) and TDS returns against the general ledger so Form 3CD disclosures match portal filings.",
          "Completing working papers well ahead of the September statutory due date to avoid last-minute portal congestion.",
        ],
        howWeHelp: [
          "Execute structured pre-audit diagnostics on MSME payables, related-party transactions, fixed asset tax depreciation, and statutory dues.",
          "Prepare reconciled clause-by-clause schedules for Form 3CA/3CB and Form 3CD.",
          "Coordinate seamlessly with statutory financial auditors where the same or separate firms handle company audit.",
          "Deliver a clear post-audit findings note highlighting process fixes for the next financial year.",
        ],
        faqs: [
          {
            question: "How early should tax audit preparation begin?",
            answer:
              "Starting pre-audit checks immediately after March close—especially for Section 43B(h) MSME vendor ageing and GST-to-books reconciliations—prevents surprises ahead of the September filing deadline.",
          },
          {
            question: "Can you prepare Form 3CD working papers when another firm is our statutory auditor?",
            answer:
              "Yes. Under Section 44AB we can either act as the appointed tax auditor (Form 3CB-3CD) or support your finance team with complete Form 3CD schedules where statutory auditors issue Form 3CA-3CD.",
          },
        ],
      },
    ],
  },
  {
    slug: "accounting-financial-reporting",
    number: "02",
    title: "Accounting & Financial Reporting",
    lines: ["ACCOUNTING &", "FINANCIAL REPORTING"],
    mobileLines: ["ACCOUNTING &", "FINANCIAL REPORTING"],
    intro:
      "CA-supervised bookkeeping, multi-entity consolidation, Schedule III reporting, and Ind AS / GAAP compliance built for audit clarity.",
    isPlaceholder: false,
    services: [
      {
        slug: "bookkeeping",
        number: "01",
        name: "Bookkeeping",
        icon: "BookOpen",
        summary:
          "Structured day-to-day accounting, statutory reconciliations, and monthly close packs.",
        experience:
          "Our accounting desk supports Indian subsidiaries, funded startups, and mid-market businesses with disciplined monthly close routines. [Add: active entities supported]",
        keyAspects: [
          "Maintaining audit-trail compliant books under MCA Companies (Accounts) Rules with clean chart-of-accounts discipline.",
          "Monthly bank, credit card, payment gateway, vendor, and customer sub-ledger reconciliations.",
          "Aligning revenue recognition, prepaid expenses, accruals, and fixed asset registers with month-end close cutoffs.",
          "Integrating GST input tax credit (GSTR-2B) and TDS deductions directly into monthly ledger review.",
        ],
        howWeHelp: [
          "Manage end-to-end AP/AR entries, expense coding, payroll journals, and fixed asset schedules in your preferred ERP.",
          "Close monthly books on a fixed schedule with trial balance, P&L, balance sheet, and cash flow MIS.",
          "Reconcile GSTR-2B, GSTR-1, and TDS registers every month so statutory returns tie back to the ledger.",
          "Maintain cloud-organized supporting vouchers ready for statutory and internal audit sampling.",
        ],
        faqs: [
          {
            question: "Which accounting platforms do you work with?",
            answer:
              "We work inside Zoho Books, TallyPrime, QuickBooks, Xero, NetSuite, and SAP Business One, adapting to your existing ERP or helping migrate cleanly onto a structured cloud setup.",
          },
          {
            question: "Can you clean up historical backlog books before taking over monthly bookkeeping?",
            answer:
              "Yes. We perform a ledger catch-up and opening balance reconciliation first so ongoing monthly closes start from verified numbers.",
          },
        ],
      },
      {
        slug: "consolidation-support",
        number: "02",
        name: "Consolidation support",
        icon: "Layers",
        summary:
          "Multi-entity group consolidations, eliminations, and currency translation.",
        experience:
          "We assist corporate groups with domestic and cross-border subsidiaries in compiling accurate consolidated financial statements. [Add: group structures handled]",
        keyAspects: [
          "Harmonizing charts of accounts, accounting policies, and reporting calendars across parent, subsidiary, and associate entities.",
          "Identifying and eliminating inter-company balances, revenue, loans, dividends, and unrealized intra-group profits.",
          "Translating foreign subsidiaries' trial balances under AS 11 / Ind AS 21 (closing vs. average exchange rates and FCTR).",
          "Computing non-controlling interests (NCI), goodwill/capital reserve, and step-acquisition adjustments cleanly.",
        ],
        howWeHelp: [
          "Design standardized group reporting packages and mapping templates for every subsidiary.",
          "Prepare monthly, quarterly, or annual consolidation workbooks with full elimination audit trails.",
          "Reconcile inter-company mismatches across entities before statutory auditors review the consolidated file.",
          "Draft consolidated financial statements and Schedule III notes ready for board and auditor sign-off.",
        ],
        faqs: [
          {
            question: "Can you consolidate subsidiaries operating on different ERPs or currencies?",
            answer:
              "Yes. We map each entity's trial balance into a unified group chart of accounts, apply consistent functional-to-presentation currency translation rules, and document every elimination entry.",
          },
          {
            question: "Do you support quarterly investor or parent-company reporting packs?",
            answer:
              "Yes. Beyond annual statutory consolidation, we prepare recurring quarterly consolidation schedules aligned with board and parent-group deadlines.",
          },
        ],
      },
      {
        slug: "financial-reporting-advisory",
        number: "03",
        name: "Financial reporting advisory",
        icon: "FileBarChart",
        summary:
          "Technical accounting memos, Schedule III disclosures, and audit readiness.",
        experience:
          "Our reporting advisory team translates complex accounting standards into practical ledger entries and clear financial statement disclosures. [Add: years of reporting advisory]",
        keyAspects: [
          "Evaluating complex transactions—such as revenue bundling, lease modifications, share-based payments, and financial instruments—before year-end close.",
          "Ensuring complete Schedule III compliance across balance sheet classifications, ageing schedules, and analytical ratios.",
          "Preparing structured technical position papers that stand up to statutory and Big-4 audit scrutiny.",
          "Building internal accounting policy manuals that keep distributed finance teams aligned.",
        ],
        howWeHelp: [
          "Draft technical accounting memos covering recognition, measurement, and presentation under applicable standards.",
          "Review draft financial statements and notes for completeness against statutory disclosure checklists.",
          "Support finance teams during statutory audit queries, PBC coordination, and audit committee presentations.",
          "Create tailored accounting policy manuals and close checklists for scaling organizations.",
        ],
        faqs: [
          {
            question: "Can you review our draft financial statements before we send them to our statutory auditors?",
            answer:
              "Yes. A pre-audit technical review catches classification gaps, missing Schedule III disclosures, and working-paper inconsistencies before formal audit fieldwork begins.",
          },
          {
            question: "Do you work alongside existing audit firms?",
            answer:
              "Yes. As reporting advisors to management, we prepare technical position papers and schedules in a clear format that makes statutory audit review faster and smoother.",
          },
        ],
      },
      {
        slug: "ind-as-and-gaap",
        number: "04",
        name: "Ind AS and GAAP reporting / compliance",
        icon: "BadgeCheck",
        summary:
          "Ind AS, IGAAP, IFRS, and US GAAP conversions and statutory reporting.",
        experience:
          "We help growing companies and cross-border groups bridge Indian GAAP, Ind AS, IFRS, and US GAAP reporting requirements. [Add: GAAP conversion engagements]",
        keyAspects: [
          "Mapping framework differences across Ind AS 115 (Revenue), Ind AS 116 (Leases), Ind AS 109 (Financial Instruments / ECL), and Ind AS 19 (Employee Benefits).",
          "Managing first-time Ind AS adoption (Ind AS 101) transitions or dual-GAAP reporting bridges for US/European parent companies.",
          "Computing Right-of-Use (ROU) assets, lease liabilities, Expected Credit Loss (ECL) matrices, and effective interest rate (EIR) schedules.",
          "Maintaining dual-ledger bridge reconciliations between statutory Indian books and parent-group IFRS/US GAAP packs.",
        ],
        howWeHelp: [
          "Perform gap assessments identifying every adjustment needed between IGAAP, Ind AS, IFRS, or US GAAP.",
          "Build auditable calculation models for Ind AS 116 leases, Ind AS 109 ECL/amortized cost, and deferred taxes (Ind AS 12).",
          "Prepare complete Ind AS-compliant financial statements, SOCE, and note disclosures.",
          "Provide ongoing quarterly or annual GAAP-to-Ind AS bridge reporting for Indian subsidiaries of overseas groups.",
        ],
        faqs: [
          {
            question: "When does Ind AS become mandatory for an Indian company?",
            answer:
              "Ind AS applies based on net worth thresholds (₹250 crore and above for unlisted companies, plus holding, subsidiary, joint venture, and associate entities of covered companies) as well as listed entities and specified NBFCs.",
          },
          {
            question: "Can you maintain monthly Indian books while delivering US GAAP or IFRS packs to our parent?",
            answer:
              "Yes. We maintain statutory books under Indian standards and prepare documented GAAP bridge adjustments so parent reporting stays synchronized without duplicating bookkeeping.",
          },
        ],
      },
    ],
  },
  // Placeholder areas — kept in data file, hidden from home page and static routes until isPlaceholder is false.
  {
    slug: "gst-indirect-tax",
    number: "03",
    title: "GST & Indirect Tax",
    lines: ["GST &", "INDIRECT TAX"],
    mobileLines: ["GST &", "INDIRECT TAX"],
    intro: "[Add: GST & Indirect Tax area overview]",
    isPlaceholder: true,
    services: [
      {
        slug: "gst",
        number: "01",
        name: "GST Compliance & Advisory",
        icon: "ClipboardCheck",
        summary: "[Add: GST service summary]",
        experience: "[Add: GST practice overview]",
        keyAspects: ["[Add: key GST compliance aspects]"],
        howWeHelp: ["[Add: how 31stFile helps with GST]"],
        faqs: [{ question: "[Add: GST FAQ question]", answer: "[Add: GST FAQ answer]" }],
      },
    ],
  },
  {
    slug: "fema-rbi",
    number: "04",
    title: "FEMA/RBI",
    lines: ["FEMA & RBI"],
    mobileLines: ["FEMA", "& RBI"],
    intro: "[Add: FEMA/RBI area overview]",
    isPlaceholder: true,
    services: [
      {
        slug: "fema-rbi-filings",
        number: "01",
        name: "FEMA/RBI Filings & Advisory",
        icon: "Scale",
        summary: "[Add: FEMA/RBI service summary]",
        experience: "[Add: FEMA/RBI practice overview]",
        keyAspects: ["[Add: key FEMA/RBI compliance aspects]"],
        howWeHelp: ["[Add: how 31stFile helps with FEMA/RBI]"],
        faqs: [{ question: "[Add: FEMA/RBI FAQ question]", answer: "[Add: FEMA/RBI FAQ answer]" }],
      },
    ],
  },
  {
    slug: "roc-secretarial",
    number: "05",
    title: "ROC & Secretarial",
    lines: ["ROC &", "SECRETARIAL"],
    mobileLines: ["ROC &", "SECRETARIAL"],
    intro: "[Add: ROC & Secretarial area overview]",
    isPlaceholder: true,
    services: [
      {
        slug: "roc-filings",
        number: "01",
        name: "ROC Filings & Corporate Secretarial",
        icon: "FileBarChart",
        summary: "[Add: ROC service summary]",
        experience: "[Add: ROC practice overview]",
        keyAspects: ["[Add: key ROC compliance aspects]"],
        howWeHelp: ["[Add: how 31stFile helps with ROC filings]"],
        faqs: [{ question: "[Add: ROC FAQ question]", answer: "[Add: ROC FAQ answer]" }],
      },
    ],
  },
];

export const activeServiceAreas = serviceAreas.filter((area) => !area.isPlaceholder);

export function getActiveServiceArea(slug: string): ServiceArea | undefined {
  return activeServiceAreas.find((area) => area.slug === slug);
}
