import { ProductItem } from '../types';

export const productsData: ProductItem[] = [
  {
    id: 'xsheild',
    slug: 'xsheild',
    name: 'XShield™ Endpoint Security',
    tagline: 'Enterprise-Grade Anti-Ransomware & Sovereign Cyber Defense Suite',
    category: 'Cybersecurity & Endpoint Protection',
    status: 'Live',
    version: 'v2.5.6-Enterprise',
    description: 'XShield™ is an enterprise-grade endpoint security and sovereign cyber defense suite engineered by Future Finger Technologies to detect, quarantine, and neutralize zero-day ransomware, unauthorized kernel driver injections, and behavioral memory anomalies before payload detonation.',
    problemSolved: 'Modern polymorphic ransomware encrypts enterprise files within seconds, bypassing traditional signature-based antivirus scanners. XShield™ intercepts file operations at the Windows kernel minifilter level, stopping encryption in real time.',
    keyFeatures: [
      'Windows Kernel Minifilter Driver Sentry: Real-time driver-level protection against unauthorized file encryption',
      'Permanent HUD Discretion Protocol: Operates silently inside the Windows System Tray without disruptive popups',
      'Automated Startup Version Check & Background Auto-Download: Silent staged updates keeping endpoints resilient',
      'Authenticode Cryptographic Signing: Embedded digital signatures on all PE binaries ensuring software integrity',
      'Digital EULA & Legal Audit Vault: Hardware-bound telemetry securely logged in compliance with Indian IT Act 2000 Section 65B',
      'Zero-Overhead Ambient Defense: Autonomous low-CPU background architecture with zero marketing interference'
    ],
    targetAudience: [
      'Corporate Windows workstations and server clusters',
      'Financial institutions and audit firms handling sensitive transactional files',
      'Government agencies and defense contractors requiring sovereign endpoint verification'
    ],
    technicalOverview: [
      'Architecture: Native Windows Kernel Minifilter Driver + C++ / Win32 Userland Agent',
      'Binary Signature: Authenticode Cryptographically Signed PE Executables',
      'Telemetry Delivery: Hardware-bound encrypted telemetry vault with automated dispatch',
      'Supported OS: Windows 10, Windows 11, Windows Server 2019/2022'
    ],
    businessBenefits: [
      'Near-instant prevention of enterprise ransomware lockouts and data extortion',
      'Uninterrupted employee productivity through silent tray HUD operation',
      'Legally verifiable forensic logs compliant with evidentiary regulatory standards',
      'Zero monthly recurring per-seat bloat for enterprise licensed fleets'
    ],
    downloadUrl: 'https://raw.githubusercontent.com/futurefinger/XsheildPublic/main/release/XSHEILD_Setup.exe',
    repositoryUrl: 'https://github.com/futurefinger/XsheildPublic',
    ctaText: 'Download XShield™ v2.5.6',
    ctaLink: '/products/xsheild'
  },
  {
    id: 'hrlord',
    slug: 'hrlord',
    name: 'HRLord™ Workforce Platform',
    tagline: 'Next-Generation Human Capital Management & Biometric Automation',
    category: 'Human Resource Management Systems (HRMS)',
    status: 'Beta',
    version: 'v1.4.0-Beta',
    description: 'HRLord™ is an intelligent human capital management and workforce operations platform engineered to unify biometric attendance, automated salary calculations, statutory compliance, performance tracking, and employee self-service into one streamlined interface.',
    problemSolved: 'SMEs and growing enterprises waste hundreds of hours manually reconciling biometric terminal punch logs, leave applications, overtime calculations, and tax deductions in error-prone spreadsheets.',
    keyFeatures: [
      'Universal Biometric Terminal Connector: Direct TCP/IP listening adapters for ZKTeco and Essl attendance terminals',
      'One-Click Automated Payroll Engine: Automatic computation of gross, net pay, PF, ESI, TDS, and overtime bonuses',
      'Smart Leave & Shift Management: Visual shift calendar, shift swap approvals, and automated compensatory off calculations',
      'Employee Self-Service (ESS) Mobile Portal: Instant leave requests, digital payslip downloads, and tax proof submissions',
      'Role-Based Organizational Hierarchy: Granular access control for department heads, HR managers, and corporate leadership',
      'Audit-Ready Statutory Reports: Pre-formatted exports for PF returns, ESI contributions, and tax ledger filings'
    ],
    targetAudience: [
      'Manufacturing facilities and factories with shift-based staff',
      'Multi-branch retail chains and corporate offices',
      'Technology startups and professional service firms'
    ],
    technicalOverview: [
      'Frontend: React, TypeScript, Tailwind CSS with responsive mobile-first UI',
      'Backend: Node.js / Express microservices with PostgreSQL relational ledger',
      'Hardware Adapter: Multi-threaded background socket listeners for biometric hardware',
      'Security: AES-256 encrypted payroll archives, JWT role-gated API endpoints'
    ],
    businessBenefits: [
      'Reduces monthly payroll processing cycle from days to under 15 minutes',
      'Eliminates buddy punching and manual attendance manipulation completely',
      'Empowers employees with instant transparent access to their payroll history',
      'Maintains 100% compliance with regional statutory labor regulations'
    ],
    repositoryUrl: 'https://hrms.futurefingertech.com/login',
    ctaText: 'Launch Live HRMS SaaS Portal',
    ctaLink: 'https://hrms.futurefingertech.com/login'
  },
  {
    id: 'fft-trace-x',
    slug: 'fft-trace-x',
    name: 'FFT-TRACE-X™ Forensic Suite',
    tagline: 'Specialized Cyber Investigation & Financial Trail Correlation Engine',
    category: 'Forensics & Cyber Investigation Tooling',
    status: 'Development',
    version: 'v0.9.2-Specialized',
    description: 'FFT-TRACE-X™ is an advanced digital forensic analysis and financial trail correlation framework designed to assist forensic auditors and cyber defense investigators in reconstructing multi-hop transaction trails, digital footprints, and network communication timelines.',
    problemSolved: 'Cyber forensic investigators face fragmented data logs across banking APIs, crypto ledgers, server access logs, and network packets, making manual correlation of illicit fund transfers and cyber intrusion timelines extremely arduous.',
    keyFeatures: [
      'Multi-Hop Financial Graph Reconstruction: Visual node mapping of accounts, transaction routes, and intermediate mules',
      'Digital Footprint Timeline Correlation: Synchronizes server access logs, IP hops, and metadata timestamps',
      'Cryptographic Evidence Vault: Hashes and timestamps all ingested artifacts (SHA-256) to ensure legal chain of custody',
      'Automated Anomaly & Layering Detection: Flags rapid-fire structuring, shell account hops, and geographic anomalies',
      'Legally Formatted Audit Output: Generates forensic dossier summaries prepared for legal proceedings and audit boards'
    ],
    targetAudience: [
      'Corporate forensic accounting and anti-fraud units',
      'Cybersecurity incident response and intelligence teams',
      'Authorized regulatory audit agencies and legal defense consultants'
    ],
    technicalOverview: [
      'Engine: Python / Rust analytical backend with NetworkX graph traversal algorithms',
      'Storage: Graph database integration (Neo4j / Memgraph) + TimescaleDB for chronological events',
      'Security Architecture: Air-gapped deployment capability with strict cryptographic audit logs',
      'Access Protocol: Multi-signature access gating requiring dual-investigator authorization'
    ],
    businessBenefits: [
      'Compresses complex multi-week transaction tracing into hours of automated graph correlation',
      'Produces court-admissible forensic artifacts with uncompromised chain of custody',
      'Identifies money laundering layering techniques that evade traditional rule-based filters'
    ],
    ctaText: 'Inquire for Enterprise Forensic Briefing',
    ctaLink: '/contact?product=FFT-TRACE-X'
  },
  {
    id: 'shipzyro',
    slug: 'shipzyro',
    name: 'Shipzyro™ Logistics Suite',
    tagline: 'Intelligent Multi-Carrier Shipping, Rate Optimization & Order Dispatch',
    category: 'Logistics & Supply Chain Technology',
    status: 'Beta',
    version: 'v1.2.0-Commercial Pilot',
    description: 'Shipzyro™ is a high-velocity shipping and logistics aggregation platform engineered to connect e-commerce merchants and enterprise warehouses with regional and global shipping carriers, optimizing dispatch costs, label generation, and real-time tracking telemetry.',
    problemSolved: 'E-commerce and wholesale distributors lose substantial profit margins to suboptimal carrier pricing, manual tracking inquiries, and slow, fragmented label generation across separate courier portals.',
    keyFeatures: [
      'Dynamic Carrier Rate Engine: Compares rates and SLA delivery times across major couriers in real time',
      'Automated Bulk Label & Manifest Generation: Batch printing of shipping labels, barcode manifests, and tax invoices',
      'Unified Real-Time Milestone Tracking: Normalized status updates pushed to customers via SMS, WhatsApp, and email',
      'Non-Delivery Report (NDR) Automated Management: Automated customer re-attempt scheduling to reduce RTO returns',
      'Warehouse Dispatch Hub: Barcode-scan verification to eliminate order packing mismatches before parcel handover'
    ],
    targetAudience: [
      'Direct-to-Consumer (D2C) brands shipping hundreds of daily parcels',
      'Multi-channel e-commerce merchants (Shopify, WooCommerce, Custom Storefronts)',
      'Regional logistics distributors and 3PL fulfillment warehouses'
    ],
    technicalOverview: [
      'Architecture: Cloud-native event-driven microservices running on Docker containers',
      'Integrations: Direct REST API adapters for national and international courier networks',
      'Throughput: Capable of generating over 10,000 shipping labels per hour per merchant',
      'Telemetry: Webhook event normalization engine processing over 200 event types'
    ],
    businessBenefits: [
      'Cuts shipping fulfillment costs by up to 18% via algorithmic carrier selection',
      'Reduces Return-to-Origin (RTO) rates by up to 24% through automated NDR follow-ups',
      'Eliminates manual courier portal logins through one central dispatch screen'
    ],
    ctaText: 'Join the Shipzyro™ Merchant Beta',
    ctaLink: '/contact?product=Shipzyro'
  },
  {
    id: 'ai-business-solutions',
    slug: 'ai-business-solutions',
    name: 'Enterprise AI Suite',
    tagline: 'Deterministic Domain-Specific AI Agents, Document Intelligence & RAG Engines',
    category: 'Applied Artificial Intelligence',
    status: 'Live',
    version: 'Enterprise Suite 2026',
    description: 'A modular suite of enterprise AI solutions integrating proprietary RAG knowledge retrieval, intelligent OCR invoice processing, autonomous customer triage agents, and real-time operational decision models.',
    problemSolved: 'Enterprises struggle to operationalize generative AI safely due to hallucinations, unpredictable outputs, and data leakage concerns. Our suite enforces deterministic schemas and on-premise privacy boundaries.',
    keyFeatures: [
      'Enterprise Knowledge RAG Engine: Verifiable document interrogation over internal PDF/DOCX repositories',
      'Multi-Model Semantic Routing: Dynamically routes prompts to the optimal model based on latency, cost, and complexity',
      'Strict Output Guardrails: Guarantees 100% valid JSON/TypeScript schema conformity for all AI-generated outputs',
      'Private Cloud & Air-Gapped Deployment: Zero data transmission to third-party public AI training pools',
      'Real-Time Telemetry & Token Optimization: Transparent audit logging of all inference calls and latency metrics'
    ],
    targetAudience: [
      'Legal firms and corporate compliance teams reviewing high-volume documentation',
      'Healthcare and diagnostic centers requiring automated record categorization',
      'Financial services organizations automating client onboarding underwriting'
    ],
    technicalOverview: [
      'Frameworks: LangChain, LlamaIndex, vLLM, TensorRT-LLM',
      'Vector Stores: pgvector, Qdrant with HNSW indexing and hybrid BM25 search',
      'Supported Base Models: Mistral, Llama-3, DeepSeek, Google Gemini Enterprise API'
    ],
    businessBenefits: [
      'Accelerates document synthesis and legal contract audit times by 80%',
      'Eliminates external model privacy risks through completely isolated VPC instances',
      'Integrates seamlessly with existing SQL databases and REST APIs'
    ],
    ctaText: 'Schedule an AI Architecture Workshop',
    ctaLink: '/book-consultation'
  },
  {
    id: 'custom-enterprise-solutions',
    slug: 'custom-enterprise-solutions',
    name: 'Bespoke Enterprise Systems',
    tagline: 'Mission-Critical Engineering Tailored to Your Exact Architecture & Governance',
    category: 'Enterprise Engineering',
    status: 'Live',
    version: 'Production Bespoke',
    description: 'Comprehensive software engineering and architectural modernization for enterprises with unique regulatory constraints, high-throughput demands, and complex legacy ecosystems.',
    problemSolved: 'Off-the-shelf commercial software cannot support proprietary manufacturing workflows, complex trading logic, or strict air-gapped national security requirements.',
    keyFeatures: [
      'Turnkey end-to-end software development with complete intellectual property transfer',
      'Zero-downtime legacy database migration and modern microservice decoupling',
      'Dedicated senior engineering pods with direct architectural leadership access',
      'Continuous automated testing pipelines guaranteeing zero regression bugs',
      'Rigorous cybersecurity hardening compliant with enterprise governance standards'
    ],
    targetAudience: [
      'Enterprises with legacy systems requiring modern cloud migrations',
      'Organizations operating in regulated defense, health, or financial sectors',
      'Fast-growing ventures requiring scalable foundational architectures'
    ],
    technicalOverview: [
      'Languages: TypeScript, Go, Python, C# / .NET, Rust',
      'Databases: PostgreSQL, Redis, TimescaleDB, ClickHouse',
      'Cloud: AWS, Google Cloud, Azure, or Private Bare-Metal Kubernetes'
    ],
    businessBenefits: [
      '100% intellectual property ownership with zero ongoing vendor licensing royalties',
      'Software designed specifically for your competitive advantage and workflows',
      'Long-term maintainability backed by clean documentation and transparent architecture'
    ],
    ctaText: 'Initiate Enterprise Discovery',
    ctaLink: '/request-quote'
  },
  {
    id: 'campus-os',
    slug: 'campus-os',
    name: 'Campus OS™ School & College ERP',
    tagline: 'Multi-Tenant K-12 & Higher Education Management Platform + Mobile App',
    category: 'EdTech & Campus Management SaaS',
    status: 'Live',
    version: 'v3.2-Enterprise',
    description: 'Campus OS™ unifies admissions, student lifecycle, automated fee collection with GST/receipt generation, examination report cards, transport GPS tracking, and instant parent WhatsApp & mobile notifications.',
    problemSolved: 'Schools and colleges struggle with disconnected registers, fee reconciliation delays, and poor parent-teacher communication. Campus OS™ provides one unified cloud & mobile portal.',
    keyFeatures: [
      'Multi-Tenant Institutional Portal: Manage single campuses or multi-branch school groups from one super-admin console',
      'Automated Fee Ledger & UPI Receipts: Instant online fee collection, late-fee automation, and ledger reconciliation',
      'Parent & Student Flutter Mobile App: Real-time attendance alerts, homework circulars, timetable, and exam results',
      'Exam & Report Card Generator: Automated marksheet synthesis, grading schemas, and downloadable PDF transcripts',
      'Biometric & RFID Attendance Sync: Direct integration with campus gates and classroom attendance terminals'
    ],
    targetAudience: [
      'K-12 public and private schools',
      'Coaching institutes, colleges, and multi-campus education trusts'
    ],
    technicalOverview: [
      'Web Stack: Laravel 11 / PHP 8.2+ & React Admin Dashboard',
      'Mobile Stack: Cross-platform Flutter Android & iOS Parent/Student Apps',
      'Notifications: Integrated WhatsApp Business alerts & SMS gateways'
    ],
    businessBenefits: [
      'Cuts administrative fee-collection workload by 75%',
      'Eliminates manual report-card errors and parent follow-up bottlenecks',
      'Zero per-student SaaS bloat with flexible institutional licensing'
    ],
    ctaText: 'Book Campus OS™ Live Demo',
    ctaLink: '/contact?product=CampusOS'
  },
  {
    id: 'stockflow-pos',
    slug: 'stockflow-pos',
    name: 'StockFlow™ POS & Multi-Warehouse ERP',
    tagline: 'High-Speed Barcode Retail Billing, Inventory Sync & GST Invoicing',
    category: 'Retail POS & Inventory ERP',
    status: 'Live',
    version: 'v4.0-Perpetual',
    description: 'StockFlow™ is a full-stack retail Point-of-Sale and multi-warehouse inventory ERP built for supermarkets, pharmacies, hardware stores, and multi-branch distributors requiring fast barcode billing, thermal receipt printing, and real-time stock control.',
    problemSolved: 'Retailers suffer stockouts, billing counter queues, and GST mismatch penalties across branches. StockFlow™ synchronizes POS counters, warehouse transfers, supplier ledgers, and tax invoices instantaneously.',
    keyFeatures: [
      'Sub-Second Barcode POS Terminal: Instant barcode scanning, split payments (Cash/Card/UPI), and ESC/POS thermal printing',
      'Multi-Warehouse Stock Transfers: Live inventory counts across showrooms, godowns, and retail outlets',
      'Kitchen Display & Customer Display PWA: Built-in support for restaurants, cafes, and quick-service retail',
      'GST & HSN Compliant Invoicing: Automated CGST/SGST/IGST billing, credit notes, and supplier purchase returns',
      'Zero External Lock-In License: Perpetual deployment under full Future Finger Technologies ownership'
    ],
    targetAudience: [
      'Retail supermarkets, pharmacies, electronics, and apparel stores',
      'Multi-branch wholesale & B2B distribution warehouses',
      'Quick-service restaurants and franchise chains'
    ],
    technicalOverview: [
      'Backend: Laravel / PHP 8.2+ & PostgreSQL/MySQL/SQLite',
      'Hardware: USB/Bluetooth Barcode Scanners & 58mm/80mm Thermal Printers',
      'Architecture: Role-gated cashier, store manager, and super-admin dashboards'
    ],
    businessBenefits: [
      '3x faster checkout speeds at retail billing counters',
      'Real-time shrinkage detection and low-stock reorder alerts',
      '100% GST-ready accounting exports every month'
    ],
    ctaText: 'Deploy StockFlow™ POS ERP',
    ctaLink: '/request-quote?product=StockFlowPOS'
  },
  {
    id: 'multimart',
    slug: 'multimart',
    name: 'Future Finger MultiMart™ Marketplace',
    tagline: 'Enterprise Multi-Vendor E-Commerce Cloud (Web Store + Customer & Vendor Apps)',
    category: 'Multi-Vendor E-Commerce SaaS',
    status: 'Live',
    version: 'v2.8-Marketplace',
    description: 'Future Finger MultiMart™ delivers a complete Amazon/Flipkart-grade multi-vendor marketplace ecosystem featuring a fast web storefront, super-admin commission engine, Seller/Vendor Flutter app, and Customer mobile app.',
    problemSolved: 'Building a scalable multi-vendor marketplace with seller payouts, shipping zones, COD verification, and native apps takes years from scratch. MultiMart™ launches production-ready marketplaces in days.',
    keyFeatures: [
      'Web Storefront + Admin Console + Dual Flutter Apps (Customer & Vendor Hubs)',
      'Automated Seller Commissions & Payout Wallet: Configurable category commissions and settlement ledgers',
      'WhatsApp COD Verification & Logistics Sync: Reduces fake COD RTO losses with automated 1-tap customer confirmation',
      'Multi-Currency & Multi-Payment Gateway: Supports UPI, Razorpay, Stripe, PayTM, and Cash on Delivery'
    ],
    targetAudience: [
      'B2B & D2C marketplace startups and hyperlocal delivery brands',
      'Wholesale aggregators onboarding regional manufacturers and sellers'
    ],
    technicalOverview: [
      'Web & API: Laravel + FastAPI / Next.js High-Throughput Backend',
      'Mobile Apps: Native-grade Flutter Android & iOS builds',
      'Live Store Instance: https://ecommerce.futurefingertech.com'
    ],
    businessBenefits: [
      'Launch complete web + mobile commerce presence 10x faster',
      'Full white-label brand sovereignty with zero marketplace transaction tax'
    ],
    repositoryUrl: 'https://ecommerce.futurefingertech.com',
    ctaText: 'Explore Live E-Commerce Suite',
    ctaLink: '/contact?product=MultiMart'
  },
  {
    id: 'playstore-portfolio',
    slug: 'playstore-portfolio',
    name: 'Google Play Store Portfolio (21 Live Apps)',
    tagline: '21 Production Android Games & Utility Apps Live on Google Play Store',
    category: 'Mobile Games & Consumer Apps',
    status: 'Live',
    version: '21 Published Titles',
    description: 'Future Finger Technologies owns and operates 21 published titles on the official Google Play Developer Store (Jungle Run, Monkey Master, AI Chess Master, Missing Word Game, Sudoku Classic, Ludo Rumble, HabitFlow, and more)—serving both global players and serving as live engineering proof for enterprise mobile clients.',
    problemSolved: 'Clients hiring app agencies rarely get verifiable production proof. Our 21 live Play Store apps prove our ability to pass Play Console policy, 16 KB ELF alignment, AdMob monetization, and 60fps stability.',
    keyFeatures: [
      '21 Live Google Play Titles across Action, Puzzle, Board, Educational, and Productivity categories',
      '16 KB ELF Page Size Compliance & Play Automatic Protection Hardening',
      'Zero-Crash 60 FPS Native Android & Flutter Game/App Architectures',
      'Integrated AdMob Rewarded & Interstitial Monetization Pipelines'
    ],
    targetAudience: [
      'Mobile gamers and utility app users worldwide',
      'Enterprise clients evaluating Future Finger Technologies for custom Android/iOS builds'
    ],
    technicalOverview: [
      'Developer Store: https://play.google.com/store/apps/dev?id=5734720043341604565',
      'Flagship Titles: AI Chess Master, Jungle Run, Monkey Master, Missing Word, Sudoku Classic',
      'Compliance: minSdk 24+, 64-bit ARMv8 + 16 KB aligned native builds'
    ],
    businessBenefits: [
      'Verifiable public portfolio on Google Play Store before signing any mobile contract',
      'Proven end-to-end Play Console release, ASO, and AdMob monetization expertise'
    ],
    repositoryUrl: 'https://play.google.com/store/apps/dev?id=5734720043341604565',
    ctaText: 'Build Your Mobile App With Us',
    ctaLink: '/services/mobile-application-development'
  },
  {
    id: 'digipay-gateway',
    slug: 'digipay-gateway',
    name: 'DigiPay™ Sovereign Payment & UPI Gateway',
    tagline: 'Instant Dynamic UPI QR, GST Invoicing & Escrow Settlement Infrastructure',
    category: 'FinTech & Payment Infrastructure',
    status: 'Live',
    version: 'v2.1-FinTech',
    description: 'DigiPay™ powers dynamic UPI QR code generation, multi-currency GST invoicing (SAC 998313/998314), milestone escrow billing, and automated payment reconciliation for enterprises and digital platforms.',
    problemSolved: 'B2B service firms and SaaS platforms waste time manually generating tax invoices, chasing partial milestones, and reconciling UPI/bank transfers.',
    keyFeatures: [
      'Dynamic Zero-Fee UPI QR Engine with embedded invoice amounts and transaction references',
      'Statutory GST Calculator: Automatic Intra-State (CGST/SGST) vs Inter-State (IGST) & 0% Export LUT compliance',
      '30/40/30 Milestone Escrow Contracts with automated payment reminders'
    ],
    targetAudience: [
      'B2B SaaS vendors, digital agencies, and fintech merchants',
      'MSME enterprises automating domestic and international receivables'
    ],
    technicalOverview: [
      'Core: Python / PHP REST Webhook Gateway with cryptographic receipt hashing',
      'Standards: NPCI UPI URI Spec + Indian GST SAC 998313/998314'
    ],
    businessBenefits: [
      'Faster client milestone settlements via 1-tap UPI QR scanning',
      'Zero tax calculation errors across domestic and export invoices'
    ],
    ctaText: 'Integrate DigiPay™ Invoicing',
    ctaLink: '/contact?product=DigiPay'
  },
  {
    id: 'salesman-ai',
    slug: 'salesman-ai',
    name: 'Salesman™ Autonomous AI Revenue Fleet',
    tagline: '24/7 Multi-Agent B2B Lead Discovery, Proposal Generator & Closer Command',
    category: 'Autonomous Sales & Revenue AI',
    status: 'Live',
    version: 'v5.0-Command',
    description: 'Salesman™ is Future Finger Technologies’ proprietary multi-agent AI revenue orchestration platform featuring specialized regional sales officers (India, US/UK, APAC, MENA), 1-click SOW/Proposal generation, CRM lead pipelines, and strict human-approval reality gates.',
    problemSolved: 'Growing IT and SaaS companies miss leads across time zones and struggle to draft fast custom technical proposals. Salesman™ qualifies leads and builds tailored SOW proposals in seconds.',
    keyFeatures: [
      'Multi-Region AI Sales Squad (Aaryan, Marcus, Kenji, Zayd, Priya) coordinated by AI C-Suite governance',
      '1-Click Multi-Currency Proposal, Scope Estimator & Legal MSA Generator',
      'Strict Anti-Spam Reality Gate & Section 65B Cryptographic Execution Evidence Ledger',
      'Live Integrated Portal at https://salesman.futurefingertech.com'
    ],
    targetAudience: [
      'B2B software agencies, SaaS sales teams, and enterprise growth departments'
    ],
    technicalOverview: [
      'Backend: Python 3.12 Async HTTP + SQLite WAL + Multi-Agent Orchestrator',
      'Security: Role-gated session authentication & zero-leakage credential vaults'
    ],
    businessBenefits: [
      'Sub-15-second lead qualification and rapid commercial proposal turnaround',
      'Zero hallucination metrics backed by cryptographic execution ledgers'
    ],
    repositoryUrl: 'https://salesman.futurefingertech.com',
    ctaText: 'Open Salesman™ AI Fleet Portal',
    ctaLink: 'https://salesman.futurefingertech.com'
  }
];
