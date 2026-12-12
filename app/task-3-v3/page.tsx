import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Task 3 V3 | Azure Firewall & Network Security",
};
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : "");
const evidencePath = `${basePath}/evidence/task-3/phase-1/checkpoint-1-01`;
// Resolve evidence filenames from the local public directory at build time.
const dnsEvidenceFiles: Record<string, string> = {};
try {
  const files = readdirSync(
    join(process.cwd(), "public/evidence/task-3/phase-2/checkpoint-2-11"),
  );
  for (const file of files.filter((name) => /\.png$/i.test(name))) {
    const id = file.match(/^2\.11[A-G]-\d+/)?.[0];
    if (id) dnsEvidenceFiles[id] = file;
  }
} catch {
  /* Evidence directory is supplied in the website project. */
}

const webEvidenceFiles: Record<string, string> = {};
try {
  for (const file of readdirSync(
    join(process.cwd(), "public/evidence/task-3/phase-2/checkpoint-2-12"),
  )) {
    const id = file.match(/^2\.12[A-F]-\d+[A-Z]?(?=-)/)?.[0];
    if (id && /\.png$/i.test(file)) webEvidenceFiles[id] = file;
  }
} catch {
  /* Evidence directory is supplied in the website project. */
}
const sections = [
  ["introduction", "Introduction & LO2"],
  ["case-scenario", "Case Scenario Analysis"],
  ["architecture", "Architecture & objectives"],
  ["readiness", "Pre-deployment readiness"],
  ["network", "Network foundation & access control"],
  ["firewall", "Firewall & routing"],
  ["testing", "Functional testing"],
  ["evaluation", "Security evaluation"],
  ["references", "References"],
] as const;
const evidence = [
  [
    "1.01-azure-resource-inventory.png",
    "4.1 — Resource inventory",
    "Eight existing resources retained; no V3 infrastructure deployed.",
  ],
  [
    "1.02-azure-cost-baseline.png",
    "4.2 — Cost baseline",
    "December accrued cost NZ$73.78; Azure Firewall NZ$65.33. Forecast NZ$222.49 is not an incurred charge.",
  ],
  [
    "1.03B-regional-vcpu-quota.png",
    "4.3 — Regional quota",
    "12 regional vCPUs available; four required.",
  ],
  [
    "1.03C-BASv2-family-quota.png",
    "4.4 — Basv2 quota",
    "Two vCPUs available for JumpHost.",
  ],
  [
    "1.03C-D-series-family-quota.png",
    "4.5 — D-series quota",
    "Dav6 family shows ten available vCPUs.",
  ],
  [
    "1.03D-03-B-series-SKU-cost-comparison.png",
    "4.6 — B-series pricing",
    "B2als_v2 selected provisionally for JumpHost.",
  ],
  [
    "1.03D-04-D-series-SKU-cost-comparison.png",
    "4.7 — D-series pricing",
    "D2as_v6 selected provisionally for TestVM.",
  ],
] as const;
const supporting = [
  "P3V3-1.01E-04-clean-baseline.png",
  "P3V3-1.01F-01-compute-quota-verification.png",
  "P3V3-1.01F-02-testvm-sku-validation.png",
  "1.03A-compute-quota-overview.png",
  "1.03C-BS-family-quota.png",
  "1.03C-DASv5-family-quota.png",
  "1.03D-01-vm-creation-wizard.png",
  "1.03D-02-preliminary-vm-configuration.png",
  "P3V3-1.01C-inventory-01.png",
  "P3V3-1.01C-inventory-02.png",
  "P3V3-1.01D-cost-baseline.png",
  "P3V3-1.01D-01-testvm-disk-overview.png",
  "P3V3-1.01D-02-testvm-disk-encryption.png",
  "P3V3-1.01D-03-jumphost-disk-encryption.png",
  "P3V3-1.01E-01-resource-groups.png",
  "P3V3-1.01E-02-v2-resource-group.png",
  "P3V3-1.01F-03-quota-portal-initial.png",
  "P3V3-1.01F-04-quota-portal-loaded.png",
  "P3V3-1.01F-05-sku-query-waiting.png",
];
const pending = [
  [
    "evaluation",
    "08",
    "Security evaluation",
    "Evaluate risks, control effectiveness, encryption, limitations and cost management using V3 evidence.",
  ],
  [
    "references",
    "09",
    "References",
    "Add verified academic and technical references and tutor lecture acknowledgements as the report develops.",
  ],
];

export default function Task3V3Page() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 text-slate-800 sm:px-8 print:max-w-none print:p-0 print:text-black">
      <header className="rounded-2xl bg-slate-900 p-6 text-white sm:p-10 print:bg-white print:text-black">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 print:text-black">
          Microsoft Azure · Cloud Engineering · Version 3
        </p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          Task 3 — Azure Firewall &amp; Network Security
        </h1>
        <p className="mt-3 text-slate-300 print:text-black">
          Architecture, implementation and security validation
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-600 pt-5 sm:grid-cols-4">
          {[
            ["Region", "Australia East"],
            ["Network", "10.0.0.0/24"],
            ["Weighting", "35%"],
            ["Status", "Checkpoint 2.12 · Web filtering and HTTPS validated"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-xs uppercase opacity-75">{k}</p>
              <p className="font-semibold">{v}</p>
            </div>
          ))}
        </div>
      </header>
      <nav
        aria-label="Report contents"
        className="flex flex-wrap gap-2 print:hidden"
      >
        {sections.map(([id, label], i) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-full border border-slate-300 px-3 py-2 text-sm hover:bg-sky-50"
          >
            {i + 1}. {label}
          </a>
        ))}
      </nav>
      <section
        id="introduction"
        className="scroll-mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
          01 · Learning outcome LO2 · 35%
        </p>
        <h2 className="text-2xl font-bold">
          Introduction and Understanding of the Task
        </h2>
        <h3 className="text-lg font-bold">
          1.1 — Assessment Task 3 Rubric Analysis
        </h3>
        <p>
          As good practice, the assessment requirements are analysed before
          designing the architecture. This reflects a real-world cloud
          engineering approach, where the requirements guide the design and
          implementation.
        </p>
        <blockquote className="border-l-4 border-sky-600 bg-slate-50 p-4">
          Evaluate security risks in a multi-tenant cloud environment and
          implement access controls and encryption to enhance data protection.
        </blockquote>
        <p>There are five key concepts within this statement:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Evaluate security risks.</li>
          <li>
            Understand the security implications of shared cloud infrastructure.
          </li>
          <li>Control who and what can access cloud resources.</li>
          <li>Protect information from unauthorised disclosure.</li>
          <li>Enhance the overall security of the cloud environment.</li>
        </ul>
        <h3 className="text-lg font-bold">1.2 — Understanding Multi-tenancy</h3>
        <p>
          Multi-tenancy is a cloud computing model where multiple customers or
          organisations use shared underlying cloud infrastructure while
          maintaining logically isolated environments. For example, Microsoft
          Azure provides computing resources to thousands of organisations
          worldwide. These organisations may share Microsoft’s physical
          infrastructure without being authorised to access each other’s
          resources. This means organisations do not need to purchase and
          maintain their own physical infrastructure. The intention of the
          assessment is to demonstrate how to secure an organisation’s resources
          within this shared environment.
        </p>
        <h3 className="text-lg font-bold">1.3 — Evaluating Security Risks</h3>
        <p>
          The rubric uses the word evaluate rather than simply identify. This
          means determining the likelihood, impact and significance of security
          risks.
        </p>
        <h3 className="text-lg font-bold">
          1.4 — Implementing Access Controls
        </h3>
        <p>
          Access control is the process of determining who or what is permitted
          to access a resource, under which conditions, and what actions they
          are allowed to perform in a cloud environment.
        </p>
        <h3 className="text-lg font-bold">1.5 — Implementing Encryption</h3>
        <p>
          Encryption transforms readable information into an unreadable format
          that can be recovered using the appropriate cryptographic key. There
          are two main types of encryption relevant to this assessment:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong>Encryption at rest:</strong> protects information stored on
            disks, backups and storage accounts.
          </li>
          <li>
            <strong>Encryption in transit:</strong> protects information while
            it travels between users, applications and cloud resources.
          </li>
        </ul>
        <p>
          An important distinction is that firewalls do not automatically
          encrypt data. Access controls and encryption are separate but
          complementary security mechanisms.
        </p>
        <h3 className="text-lg font-bold">1.6 — Enhancing Data Protection</h3>
        <p>
          Enhancing data protection is ultimately the desired outcome of Task 3.
          In cybersecurity, data protection is commonly understood through the
          CIA Triad.
        </p>
        <figure className="break-inside-avoid rounded-xl border p-3">
          <svg
            viewBox="0 0 600 280"
            role="img"
            aria-label="CIA Triad: confidentiality prevents unauthorised access, integrity prevents unauthorised changes, availability maintains reliable access"
            className="mx-auto h-auto w-full max-w-md"
          >
            <path
              d="M300 45 L120 230 H480 Z"
              fill="#f1f5f9"
              stroke="#64748b"
              strokeWidth="2"
            />
            <path
              d="M300 45 V145 L120 230 M300 145 L480 230"
              fill="none"
              stroke="#94a3b8"
            />
            <circle cx="300" cy="145" r="42" fill="#e2e8f0" stroke="#64748b" />
            <text
              x="300"
              y="140"
              textAnchor="middle"
              fontSize="16"
              fontWeight="bold"
            >
              Data
            </text>
            <text
              x="300"
              y="160"
              textAnchor="middle"
              fontSize="16"
              fontWeight="bold"
            >
              Security
            </text>
            {[
              {
                x: 185,
                y: 8,
                title: "Confidentiality",
                detail: "Prevent unauthorised access",
                fill: "#dbeafe",
                stroke: "#2563eb",
              },
              {
                x: 5,
                y: 210,
                title: "Integrity",
                detail: "Prevent unauthorised changes",
                fill: "#dcfce7",
                stroke: "#16a34a",
              },
              {
                x: 365,
                y: 210,
                title: "Availability",
                detail: "Maintain reliable access",
                fill: "#fef3c7",
                stroke: "#d97706",
              },
            ].map(({ x, y, title, detail, fill, stroke }) => (
              <g key={title}>
                <rect
                  x={x}
                  y={y}
                  width="230"
                  height="60"
                  rx="8"
                  fill={fill}
                  stroke={stroke}
                />
                <text
                  x={x + 115}
                  y={y + 24}
                  textAnchor="middle"
                  fontSize="17"
                  fontWeight="bold"
                  fill={stroke}
                >
                  {title}
                </text>
                <text
                  x={x + 115}
                  y={y + 44}
                  textAnchor="middle"
                  fontSize="13"
                  fill="#334155"
                >
                  {detail}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="mt-2 text-center text-sm text-slate-600">
            Conceptual diagram — CIA Triad: the three objectives of information
            security.
          </figcaption>
        </figure>
        <p>
          The security architecture should contribute towards these three
          objectives, while recognising that no single implementation eliminates
          every security risk.
        </p>
        <h3 className="text-lg font-bold">
          1.7 — Introduction and Understanding of the Task
        </h3>
        <p>
          Simply put, Task 3 asks us to design, implement and evaluate a secure
          cloud environment. Cloud computing allows multiple organisations to
          utilise shared computing infrastructure while maintaining logically
          isolated environments. Although this provides cost efficiency,
          scalability and flexibility, it also introduces the security
          challenges discussed above.
        </p>
        {/* <p>
          The main objective of Task 3 is to evaluate these security risks and
          demonstrate how security mechanisms can be implemented within a
          Microsoft Azure environment to enhance data protection.
        </p> */}
        <p>
          Following deployment, the implemented security controls will be
          evaluated through testing, connectivity verification and evidence
          collection.
        </p>
        <p>
          The overall intention of this report is to demonstrate an
          understanding of how cloud security risks can be evaluated, mitigated
          and managed through the design and implementation of a secure cloud
          infrastructure.
        </p>
      </section>
      <section
        id="case-scenario"
        className="scroll-mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
          02 · Business requirements
        </p>
        <h2 className="text-2xl font-bold">Case Scenario Analysis</h2>
        <h3 className="text-lg font-bold">
          2.1 — Understanding the Business Scenario
        </h3>
        <blockquote className="border-l-4 border-sky-600 bg-slate-50 p-4">
          A newly appointed CTO of the organisation wants to implement a
          firewall for all users within a particular subnet (private or public).
          Users of the secured subnet can only visit www.bing.com. If any other
          website is visited, the user must receive an error message.
        </blockquote>
        <p>
          A Chief Technology Officer (CTO) is a senior executive responsible for
          an organisation’s technology strategy, infrastructure, innovation and
          technical direction. In this scenario, the CTO has established a
          security requirement and, as a Cloud Engineer, I will translate that
          business requirement into a functional solution.
        </p>
        <h3 className="text-lg font-bold">2.2 — Business Requirements</h3>
        <ul className="list-disc space-y-1 pl-6">
          {[
            "Implement a firewall.",
            "Secure a particular subnet.",
            "Allow access to Bing.",
            "Block other websites.",
            "Display an error when access is denied.",
            "Maintain connectivity on the other machine.",
            "Record screenshots.",
          ].map((requirement) => (
            <li key={requirement}>{requirement}</li>
          ))}
        </ul>
        <p>
          Essentially, the CTO wants to control where users can communicate over
          the internet from a particular network environment.
        </p>
        <h3 className="text-lg font-bold">2.3 — Expected Outcome</h3>
        <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
          <svg
            viewBox="0 0 600 330"
            role="img"
            aria-label="Expected firewall behaviour: Bing allowed, Microsoft and Apple denied"
            className="mx-auto h-auto w-full max-w-lg"
          >
            <rect
              x="180"
              y="8"
              width="240"
              height="62"
              rx="9"
              fill="#eff6ff"
              stroke="#2563eb"
            />
            <text
              x="300"
              y="33"
              textAnchor="middle"
              fontSize="19"
              fontWeight="bold"
              fill="#2563eb"
            >
              Secured subnet
            </text>
            <text
              x="300"
              y="53"
              textAnchor="middle"
              fontSize="15"
              fill="#334155"
            >
              User / Virtual machine
            </text>
            <path
              d="M300 70 V100 M294 94 L300 100 L306 94"
              fill="none"
              stroke="#64748b"
              strokeWidth="2"
            />
            <rect
              x="180"
              y="100"
              width="240"
              height="62"
              rx="9"
              fill="#fff7ed"
              stroke="#d97706"
            />
            <text
              x="300"
              y="125"
              textAnchor="middle"
              fontSize="19"
              fontWeight="bold"
              fill="#b45309"
            >
              Azure Firewall
            </text>
            <text
              x="300"
              y="145"
              textAnchor="middle"
              fontSize="15"
              fill="#334155"
            >
              Traffic filtering policy
            </text>
            <path
              d="M300 162 V185 H100 V210 M300 185 V210 M300 185 H500 V210"
              fill="none"
              stroke="#64748b"
              strokeWidth="2"
            />
            {[
              { x: 8, domain: "www.bing.com", allowed: true },
              { x: 208, domain: "www.microsoft.com", allowed: false },
              { x: 408, domain: "www.apple.com", allowed: false },
            ].map(({ x, domain, allowed }) => (
              <g key={domain}>
                <rect
                  x={x}
                  y="210"
                  width="184"
                  height="112"
                  rx="9"
                  fill={allowed ? "#f0fdf4" : "#fef2f2"}
                  stroke={allowed ? "#16a34a" : "#dc2626"}
                />
                <circle
                  cx={x + 92}
                  cy="232"
                  r="12"
                  fill={allowed ? "#16a34a" : "#dc2626"}
                />
                <path
                  d={
                    allowed
                      ? `M${x + 86} 232 l4 4 l8 -8`
                      : `M${x + 87} 227 l10 10 M${x + 97} 227 l-10 10`
                  }
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x={x + 92}
                  y="263"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="bold"
                  fill="#0f172a"
                >
                  {domain}
                </text>
                <text
                  x={x + 92}
                  y="285"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="bold"
                  fill={allowed ? "#15803d" : "#b91c1c"}
                >
                  {allowed ? "Allowed" : "Denied"}
                </text>
                <text
                  x={x + 92}
                  y="306"
                  textAnchor="middle"
                  fontSize="13"
                  fill="#334155"
                >
                  {allowed ? "Successful access" : "Connection fails"}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="mt-2 text-center text-sm text-slate-600">
            Conceptual diagram — Expected behaviour of the secured subnet under
            the proposed firewall policy.
          </figcaption>
        </figure>
        <h3 className="text-lg font-bold">
          2.4 — Business Security Considerations
        </h3>
        <p>
          In a real-world business environment, unrestricted internet access can
          introduce various security risks, such as malicious websites that
          expose an organisation to malware and ransomware. However, restricting
          website access alone does not eliminate all security risks. Additional
          controls such as identity management, endpoint protection, encryption
          and monitoring remain important.
        </p>
        <h3 className="text-lg font-bold">
          2.5 — Breaking Down the Technical Requirements
        </h3>
        <p>
          The assessment provides 12 implementation steps. Rather than treating
          them as isolated instructions, they can be grouped into six major
          technical areas.
        </p>
        <ol className="space-y-3 rounded-xl border border-slate-200 p-4">
          {[
            ["Resource organisation", "Step 1 — Resource group"],
            [
              "Network architecture and segmentation",
              "Steps 2–3 — VNet and subnets",
            ],
            [
              "Firewall and compute infrastructure",
              "Steps 4–5 — Azure Firewall and virtual machines",
            ],
            [
              "Routing, filtering and DNS",
              "Steps 6–9 — UDR, traffic rules and network configuration",
            ],
            [
              "Controlled administrative access",
              "Steps 10–11 — Jump Host and RDP",
            ],
            [
              "Functional testing and security validation",
              "Step 12 — Permitted and denied website access",
            ],
          ].map(([title, detail], i) => (
            <li key={title} className="flex gap-3 break-inside-avoid">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-sky-800">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-slate-600">Rubric {detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
          <svg
            viewBox="0 0 600 330"
            role="img"
            aria-label="Business requirements flow from CTO to Cloud Engineer, Azure infrastructure, and testing and validation"
            className="mx-auto h-auto w-full max-w-lg"
          >
            {[
              [
                "Chief Technology Officer (CTO)",
                "Establishes business security requirements",
                "#eff6ff",
                "#2563eb",
              ],
              [
                "Cloud Engineer",
                "Translates requirements into technical design",
                "#f5f3ff",
                "#7c3aed",
              ],
              [
                "Microsoft Azure Infrastructure",
                "Implements the required security controls",
                "#ecfeff",
                "#0e7490",
              ],
              [
                "Testing and Validation",
                "Demonstrates that the requirements are met",
                "#f0fdf4",
                "#15803d",
              ],
            ].map(([title, detail, fill, stroke], i) => (
              <g key={title}>
                <rect
                  x="45"
                  y={5 + i * 82}
                  width="510"
                  height="62"
                  rx="9"
                  fill={fill}
                  stroke={stroke}
                />
                <text
                  x="300"
                  y={29 + i * 82}
                  textAnchor="middle"
                  fontSize="19"
                  fontWeight="bold"
                  fill={stroke}
                >
                  {title}
                </text>
                <text
                  x="300"
                  y={50 + i * 82}
                  textAnchor="middle"
                  fontSize="15"
                  fill="#334155"
                >
                  {detail}
                </text>
                {i < 3 && (
                  <path
                    d={`M300 ${67 + i * 82} V${87 + i * 82} M294 ${81 + i * 82} L300 ${87 + i * 82} L306 ${81 + i * 82}`}
                    stroke="#64748b"
                    strokeWidth="2"
                    fill="none"
                  />
                )}
              </g>
            ))}
          </svg>
          <figcaption className="mt-2 text-center text-sm text-slate-600">
            Conceptual diagram — Translating business requirements into a
            technical cloud security solution.
          </figcaption>
        </figure>
        <p>
          A clear observation is that technology should not be deployed simply
          because it is available, but to address a specific business
          requirement.
        </p>
      </section>
      <section
        id="architecture"
        className="scroll-mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
          03 · Proposed design
        </p>
        <h2 className="text-2xl font-bold">Architecture &amp; Objectives</h2>
        <h3 className="text-lg font-bold">
          3.1 — Architectural approach and objectives
        </h3>
        <p>
          Business requirements are not always communicated in technically
          precise language. As a Cloud Engineer, my responsibility is to
          interpret these requirements and translate them into a technically
          sound solution.
        </p>
        <p>
          Coming from a background in graphic design and web development, I find
          that working with an architectural diagram helps me define objectives,
          understand relationships between resources and establish a clear
          roadmap before deployment.
        </p>
        <h3 className="text-lg font-bold">
          3.2 — Three implementation guidelines
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["Business requirement", "What the CTO wants to achieve."],
            [
              "Assessment requirement",
              "What the assessor expects me to demonstrate-lecture videos and written assessment.",
            ],
            ["Technical implementation", "How Azure supports the requirement."],
          ].map(([title, detail]) => (
            <div
              key={title}
              className="break-inside-avoid rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <p className="font-semibold text-sky-800">{title}</p>
              <p className="mt-1 text-sm">{detail}</p>
            </div>
          ))}
        </div>
        <h3 className="text-lg font-bold">
          3.3 — Tutor lecture review and reflection
        </h3>
        <p>
          I found the 28-minute Azure Firewall lecture particularly helpful in
          clarifying subnet selection, routing, DNS configuration, firewall
          rules and RDP connectivity. Mr Armaan, corrects the earlier route
          table association, explaining that it should be associated with the
          private subnet rather than the public subnet.
        </p>
        <p>
          This clarification informs my interpretation of Step 6 of the written
          assessment and the proposed V3 design.
        </p>
        <h3 className="text-lg font-bold">
          3.4 — Understanding DNS and firewall filtering
        </h3>
        <p>
          In my previous design I proposed Azure Firewall DNS Proxy. The tutor
          demonstrates an alternative approach: configure designated DNS
          resolvers on the private VM NIC, allow DNS traffic through a network
          rule, and restrict subsequent website connections through an
          application rule.
        </p>
        <p>
          The addresses 209.244.0.3 and 209.244.0.4 are proposed DNS resolvers,
          not Bing web server addresses. Their availability must be verified
          before firewall deployment. DNS resolution alone does not authorise
          website access.
        </p>
        <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
          <svg
            viewBox="0 0 520 390"
            role="img"
            aria-label="Figure 3.1 — Proposed DNS resolution and subsequent website filtering."
            className="mx-auto h-auto w-full max-w-xl"
          >
            <defs>
              <marker
                id="dnsV3"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="3"
                orient="auto"
              >
                <path d="M0 0 L7 3 L0 6Z" fill="#475569" />
              </marker>
            </defs>
            <rect
              x="105"
              y="5"
              width="310"
              height="58"
              rx="8"
              fill="#eff6ff"
              stroke="#2563eb"
            />
            <text
              x="260.0"
              y="26"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#2563eb"
            >
              Private TestVM
            </text>
            <text
              x="260.0"
              y="45"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Custom NIC DNS
            </text>
            <path
              d="M260 63 V84"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#dnsV3)"
            />
            <rect
              x="65"
              y="84"
              width="390"
              height="60"
              rx="8"
              fill="#fff7ed"
              stroke="#b45309"
            />
            <text
              x="260.0"
              y="105"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#b45309"
            >
              Firewall network rule
            </text>
            <text
              x="260.0"
              y="124"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              TCP / UDP 53 to designated resolvers
            </text>
            <path
              d="M260 144 V165"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#dnsV3)"
            />
            <rect
              x="65"
              y="165"
              width="390"
              height="60"
              rx="8"
              fill="#f5f3ff"
              stroke="#7c3aed"
            />
            <text
              x="260.0"
              y="186"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#7c3aed"
            >
              DNS resolution
            </text>
            <text
              x="260.0"
              y="205"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              209.244.0.3 / 209.244.0.4 (verify first)
            </text>
            <path
              d="M260 225 V246"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#dnsV3)"
            />
            <rect
              x="65"
              y="246"
              width="390"
              height="60"
              rx="8"
              fill="#fff7ed"
              stroke="#b45309"
            />
            <text
              x="260.0"
              y="267"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#b45309"
            >
              Firewall application rule
            </text>
            <text
              x="260.0"
              y="286"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Subsequent HTTP / HTTPS request
            </text>
            <path
              d="M260 306 V320 H130 V338"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#dnsV3)"
            />
            <path
              d="M260 320 H390 V338"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#dnsV3)"
            />
            <rect
              x="10"
              y="338"
              width="240"
              height="42"
              rx="8"
              fill="#f0fdf4"
              stroke="#15803d"
            />
            <text
              x="130.0"
              y="359"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#15803d"
            >
              Bing — allowed
            </text>
            <rect
              x="270"
              y="338"
              width="240"
              height="42"
              rx="8"
              fill="#fef2f2"
              stroke="#b91c1c"
            />
            <text
              x="390.0"
              y="359"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#b91c1c"
            >
              Other sites — denied
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-sm text-slate-600">
            Figure 3.1 — Proposed DNS resolution and subsequent website
            filtering.
          </figcaption>
        </figure>
        <h3 className="text-lg font-bold">
          3.5 — Final proposed V3 architecture
        </h3>
        <p>
          The design separates the public comparison machine from the secured
          private machine. Only the private subnet receives the firewall default
          route.
        </p>
        <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
          <svg
            viewBox="0 0 520 608"
            role="img"
            aria-label="Figure 3.2 — Proposed V3 architecture and expected connectivity."
            className="mx-auto h-auto w-full max-w-xl"
          >
            <defs>
              <marker
                id="archV3"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="3"
                orient="auto"
              >
                <path d="M0 0 L7 3 L0 6Z" fill="#475569" />
              </marker>
            </defs>
            <rect
              x="145"
              y="5"
              width="230"
              height="60"
              rx="8"
              fill="#f8fafc"
              stroke="#475569"
            />
            <text
              x="260.0"
              y="26"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#475569"
            >
              Administrator
            </text>
            <text
              x="260.0"
              y="45"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Local desktop · mstsc
            </text>
            <rect
              x="8"
              y="90"
              width="504"
              height="395"
              rx="12"
              fill="#f8fafc"
              stroke="#60a5fa"
              strokeDasharray="6 4"
            />
            <text x="20" y="110" fontSize="14" fontWeight="bold" fill="#2563eb">
              Azure · Australia East
            </text>
            <text x="20" y="128" fontSize="12">
              270907283-vNet · 10.0.0.0/24
            </text>
            <rect
              x="20"
              y="145"
              width="220"
              height="146"
              rx="8"
              fill="#eff6ff"
              stroke="#2563eb"
            />
            <text
              x="130.0"
              y="166"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#2563eb"
            >
              PublicSN · 10.0.0.0/26
            </text>
            <text
              x="130.0"
              y="185"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              NSG · admin IP only (RDP)
            </text>
            <text
              x="130.0"
              y="201"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Windows Jump Host
            </text>
            <text
              x="130.0"
              y="217"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Public and private IP
            </text>
            <text
              x="130.0"
              y="233"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Azure-provided DNS
            </text>
            <text
              x="130.0"
              y="249"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Comparison VM
            </text>
            <rect
              x="280"
              y="145"
              width="220"
              height="146"
              rx="8"
              fill="#f0fdf4"
              stroke="#15803d"
            />
            <text
              x="390.0"
              y="166"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#15803d"
            >
              PrivateSN · 10.0.0.64/26
            </text>
            <text
              x="390.0"
              y="185"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              NSG · RDP from Jump Host
            </text>
            <text
              x="390.0"
              y="201"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Windows TestVM
            </text>
            <text
              x="390.0"
              y="217"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Private IP only
            </text>
            <text
              x="390.0"
              y="233"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Custom NIC DNS
            </text>
            <text
              x="390.0"
              y="249"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Secured VM
            </text>
            <path
              d="M260 65 V78 H130 V145"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#archV3)"
            />
            <path
              d="M240 222 H280"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#archV3)"
            />
            <text x="260" y="213" textAnchor="middle" fontSize="10">
              RDP
            </text>
            <path
              d="M390 291 V310"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#archV3)"
            />
            <rect
              x="280"
              y="310"
              width="220"
              height="57"
              rx="8"
              fill="#f5f3ff"
              stroke="#7c3aed"
            />
            <text
              x="390.0"
              y="331"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#7c3aed"
            >
              UDR · PrivateSN only
            </text>
            <text
              x="390.0"
              y="350"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              0.0.0.0/0 → firewall private IP
            </text>
            <path
              d="M390 367 V386"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#archV3)"
            />
            <rect
              x="280"
              y="386"
              width="220"
              height="88"
              rx="8"
              fill="#fff7ed"
              stroke="#b45309"
            />
            <text
              x="390.0"
              y="407"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#b45309"
            >
              AzureFirewallSubnet
            </text>
            <text
              x="390.0"
              y="426"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              10.0.0.128/26 · Standard
            </text>
            <text
              x="390.0"
              y="442"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Network rule: DNS
            </text>
            <text
              x="390.0"
              y="458"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Application rule: Bing
            </text>
            <path
              d="M130 291 V510"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#archV3)"
            />
            <text x="140" y="350" fontSize="11">
              Default route
            </text>
            <text x="140" y="366" fontSize="11">
              Public IP egress
            </text>
            <path
              d="M390 474 V510"
              fill="none"
              stroke="#475569"
              strokeWidth="2"
              markerEnd="url(#archV3)"
            />
            <rect
              x="20"
              y="510"
              width="220"
              height="88"
              rx="8"
              fill="#eff6ff"
              stroke="#2563eb"
            />
            <text
              x="130.0"
              y="531"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#2563eb"
            >
              Normal web access
            </text>
            <text
              x="130.0"
              y="550"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Bing · allowed
            </text>
            <text
              x="130.0"
              y="566"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Microsoft · allowed
            </text>
            <text
              x="130.0"
              y="582"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Apple · allowed
            </text>
            <rect
              x="280"
              y="510"
              width="220"
              height="88"
              rx="8"
              fill="#f0fdf4"
              stroke="#15803d"
            />
            <text
              x="390.0"
              y="531"
              textAnchor="middle"
              fontSize="15"
              fontWeight="bold"
              fill="#15803d"
            >
              Restricted web access
            </text>
            <text
              x="390.0"
              y="550"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Bing · allowed
            </text>
            <text
              x="390.0"
              y="566"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Microsoft · denied
            </text>
            <text
              x="390.0"
              y="582"
              textAnchor="middle"
              fontSize="12"
              fill="#334155"
            >
              Apple · denied
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-sm text-slate-600">
            Figure 3.2 — Proposed V3 architecture and expected connectivity.
          </figcaption>
        </figure>
        <h3 className="text-lg font-bold">
          3.6 — Architecture design justification and advantages
        </h3>
        <p>
          Although Step 6 specifies PublicSN, the tutor’s corrected classroom
          demonstration supports associating the route table with PrivateSN. The
          secured TestVM will therefore direct internet-bound traffic through
          Azure Firewall using a User Defined Route (UDR). The public VM will
          act as a Jump Host and comparison environment.
        </p>
        <p>
          Network Security Groups, custom DNS configuration and firewall rules
          provide complementary access controls. Encryption and diagnostic
          evidence will be verified separately to address LO2.
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            No additional NAT Gateway is planned because the Jump Host has a
            public IP.
          </li>
          <li>
            No firewall DNS Proxy is required for the proposed external resolver
            approach.
          </li>
          <li>
            No forced firewall routing on the Jump Host, reducing asymmetric RDP
            routing risk.
          </li>
          <li>
            Clear separation between secured and comparison machines, with fewer
            resources to maintain and pay for.
          </li>
        </ul>
        <h3 className="text-lg font-bold">
          3.7 — Technical configuration blueprint
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="border p-2">
                  Resource
                </th>
                <th scope="col" className="border p-2">
                  Proposed configuration
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">
                  Resource group / region
                </td>
                <td className="border p-2 align-top">
                  270907283-rg · Australia East
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">Virtual network</td>
                <td className="border p-2 align-top">
                  270907283-vNet · 10.0.0.0/24
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">PublicSN</td>
                <td className="border p-2 align-top">10.0.0.0/26</td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">PrivateSN</td>
                <td className="border p-2 align-top">10.0.0.64/26</td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">AzureFirewallSubnet</td>
                <td className="border p-2 align-top">
                  10.0.0.128/26 · dedicated reserved subnet for Azure Firewall
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">Unallocated</td>
                <td className="border p-2 align-top">10.0.0.192/26</td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">Firewall</td>
                <td className="border p-2 align-top">
                  Standard · Classic rules if available; equivalent Firewall
                  Policy otherwise
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">Route table</td>
                <td className="border p-2 align-top">
                  270907283-rt · PrivateSN only · 0.0.0.0/0 · virtual appliance
                  · actual firewall private IP
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">DNS network rule</td>
                <td className="border p-2 align-top">
                  Allow TCP/UDP 53 from 10.0.0.64/26 to verified designated
                  resolvers
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">Bing application rule</td>
                <td className="border p-2 align-top">
                  Allow HTTP/HTTPS 80/443 from 10.0.0.64/26 to www.bing.com;
                  default deny other web traffic
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">NIC DNS</td>
                <td className="border p-2 align-top">
                  TestVM custom DNS; restart or refresh and verify with ipconfig
                  /all and nslookup
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">Administrative access</td>
                <td className="border p-2 align-top">
                  RDP from administrator IP to Jump Host; RDP from Jump Host
                  private IP to TestVM; deny other inbound RDP
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">Data protection</td>
                <td className="border p-2 align-top">
                  Verify V3 managed disk encryption and encrypted RDP/HTTPS
                  connections; record evidence
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600">
          The proposed resolver addresses, VM capacity, firewall management
          options and actual firewall private IP remain subject to verification.
          The DNS rule does not restrict DNS queries to Bing alone; the
          application rule enforces the website allowlist.
        </p>
        <h3 className="text-lg font-bold">
          3.8 — Implementation roadmap and acceptance criteria
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="border p-2">
                  Phase
                </th>
                <th scope="col" className="border p-2">
                  Implementation and evidence
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">1 · Readiness</td>
                <td className="border p-2 align-top">
                  Verify quotas, resolver availability, naming and costs.
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">2 · Network</td>
                <td className="border p-2 align-top">
                  Create resource group, VNet, subnets and NSGs (steps 1–3).
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">3 · Compute</td>
                <td className="border p-2 align-top">
                  Deploy two Windows VMs; verify IPs, encryption and RDP (step
                  5).
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">4 · Firewall</td>
                <td className="border p-2 align-top">
                  Deploy Standard firewall; record private IP and configure
                  diagnostics (step 4).
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">5 · Rules</td>
                <td className="border p-2 align-top">
                  Configure DNS network and Bing application rules (step 7).
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">6 · Routing and DNS</td>
                <td className="border p-2 align-top">
                  Associate UDR with PrivateSN; configure and verify NIC DNS
                  (steps 6–9).
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">7 · Testing</td>
                <td className="border p-2 align-top">
                  Use mstsc, compare web access, verify effective routes and
                  firewall logs (steps 10–12).
                </td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">
                  8 · Evaluation and cleanup
                </td>
                <td className="border p-2 align-top">
                  Evaluate risks and controls, capture evidence, delete
                  dedicated resources and verify cleanup (LO2).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="border p-2">
                  Website
                </th>
                <th scope="col" className="border p-2">
                  Jump Host
                </th>
                <th scope="col" className="border p-2">
                  TestVM
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">www.bing.com</td>
                <td className="border p-2 align-top">Allowed</td>
                <td className="border p-2 align-top">Allowed</td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">www.microsoft.com</td>
                <td className="border p-2 align-top">Allowed</td>
                <td className="border p-2 align-top">Denied</td>
              </tr>
              <tr className="break-inside-avoid">
                <td className="border p-2 align-top">www.apple.com</td>
                <td className="border p-2 align-top">Allowed</td>
                <td className="border p-2 align-top">Denied</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600">
          These are expected outcomes, not completed V3 tests. Browser error
          messages may vary; firewall logs will help confirm the reason for
          denial. Deploy the firewall only when ready to test and remove it
          promptly after collecting evidence.
        </p>
      </section>
      <section
        id="readiness"
        className="scroll-mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
          04 · Phase 1 · Pre-deployment
        </p>
        <h2 className="text-2xl font-bold">Pre-deployment readiness</h2>
        <p>
          <strong>Purpose:</strong> Confirm a clean deployment baseline,
          available compute capacity and estimated costs before creation of
          resources.
        </p>
        <h3 className="text-lg font-bold">
          4.1 — Resource inventory and cost protection
        </h3>
        <p>
          Eight existing resources remain, including Kirap Pairap and shared
          Azure services. The December cost baseline was NZ$73.78, of which
          NZ$65.33 was attributed to Azure Firewall. Deploy the firewall only
          when ready to configure and test, then remove it promptly.
        </p>
        <h3 className="text-lg font-bold">
          4.2 — Compute quota and VM selection
        </h3>
        <p>
          Australia East has 12 available regional vCPUs. Basv2 has two
          available and Dav6 has ten available. The proposed configuration
          requires four regional vCPUs without a quota increase, subject to
          final Azure validation.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {["VM / subnet", "Size", "vCPUs / RAM", "Monthly USD"].map(
                  (h) => (
                    <th key={h} scope="col" className="border p-2">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "JumpHost / PublicSN",
                  "Standard_B2als_v2",
                  "2 / 4 GiB",
                  "$41.39",
                ],
                [
                  "TestVM / PrivateSN",
                  "Standard_D2as_v6",
                  "2 / 8 GiB",
                  "$150.38",
                ],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((v) => (
                    <td key={v} className="border p-2">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm">
          Both candidates use Windows Server 2022 Datacenter: Azure Edition, x64
          Gen2 and Trusted Launch in the preliminary wizard. Combined estimated
          compute and Windows cost: US$191.77/month, approximately US$0.263/hour
          assuming 730 hours. Firewall, disks and networking are excluded. No V3
          VM has been deployed.
        </p>
        <h3 className="text-lg font-bold">4.3 — Evidence of preparation</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {evidence.map(([file, title, caption]) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-lg border border-slate-200 p-3"
            >
              <a
                href={`${evidencePath}/${file}`}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={`${evidencePath}/${file}`}
                  alt={title}
                  className="h-auto w-full rounded"
                  loading="eager"
                />
              </a>
              <figcaption className="mt-2 text-sm">
                <strong>{title}</strong>
                <p className="mt-1">{caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <details className="print:hidden">
          <summary className="cursor-pointer font-semibold text-sky-700">
            Supporting evidence ({supporting.length} screenshots)
          </summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {supporting.map((file) => (
              <a
                key={file}
                href={`${evidencePath}/${file}`}
                target="_blank"
                rel="noreferrer"
                className="break-all rounded border p-3 text-sm text-sky-800 hover:bg-sky-50"
              >
                {file}
              </a>
            ))}
          </div>
        </details>
        <h3 className="text-lg font-bold">
          4.4 — DNS resolver verification (Checkpoint 1.04)
        </h3>
        <p>
          <strong>Purpose:</strong> Verify the tutor’s proposed DNS resolvers
          before deployment. Local nslookup tests against www.bing.com produced
          the following results.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {["Resolver", "IP address", "Result"].map((h) => (
                  <th key={h} scope="col" className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Tutor primary", "209.244.0.3", true],
                ["Tutor secondary", "209.244.0.4", false],
                ["Google primary", "8.8.8.8", true],
                ["Google secondary", "8.8.4.4", true],
              ].map(([name, ip, ok]) => (
                <tr key={String(ip)}>
                  <td className="border p-2">{name}</td>
                  <td className="border p-2 font-mono">{ip}</td>
                  <td
                    className={`border p-2 font-semibold ${ok ? "text-green-700" : "text-red-700"}`}
                  >
                    {ok ? "Successful" : "Timed out"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            [
              "1.04A-tutor-dns-verification.png",
              "4.8 — Tutor DNS verification",
              "Primary resolved Bing; secondary timed out.",
            ],
            [
              "1.04B-google-dns-verification.png",
              "4.9 — Google DNS verification",
              "Both Google resolvers successfully resolved Bing.",
            ],
          ].map(([file, title, caption]) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-lg border border-slate-200 p-3"
            >
              <a
                href={`${evidencePath}/${file}`}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={`${evidencePath}/${file}`}
                  alt={title}
                  className="h-auto w-full rounded"
                  loading="eager"
                />
              </a>
              <figcaption className="mt-2 text-sm">
                <strong>{title}</strong>
                <p className="mt-1">{caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Architectural decision:</strong> Both Google resolvers
          responded successfully, so 8.8.8.8 and 8.8.4.4 are selected
          provisionally, subject to the assessment requirements and
          post-deployment verification. The tutor’s network-rule and
          application-rule methodology is retained.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
            <svg
              viewBox="0 0 340 245"
              role="img"
              aria-label="Proposed DNS traffic from TestVM through Azure Firewall to Google resolvers"
              className="mx-auto h-auto w-full"
            >
              <defs>
                <marker
                  id="dnsReadinessArrow"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0 0 L7 3 L0 6Z" fill="#475569" />
                </marker>
              </defs>
              <rect
                x="75"
                y="5"
                width="190"
                height="48"
                rx="6"
                fill="#eff6ff"
                stroke="#2563eb"
              />
              <text
                x="170"
                y="23"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#2563eb"
              >
                TestVM — PrivateSN
              </text>
              <text
                x="170"
                y="40"
                textAnchor="middle"
                fontSize="11"
                fill="#334155"
              >
                10.0.0.64/26 · Custom NIC DNS
              </text>
              <path
                d="M170 53 V80"
                stroke="#475569"
                fill="none"
                markerEnd="url(#dnsReadinessArrow)"
              />
              <rect
                x="65"
                y="80"
                width="210"
                height="48"
                rx="6"
                fill="#fff7ed"
                stroke="#d97706"
              />
              <text
                x="170"
                y="99"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#b45309"
              >
                Azure Firewall
              </text>
              <text
                x="170"
                y="116"
                textAnchor="middle"
                fontSize="11"
                fill="#334155"
              >
                Network rule — TCP/UDP 53
              </text>
              <path
                d="M170 128 V150 H83 V170"
                stroke="#475569"
                fill="none"
                markerEnd="url(#dnsReadinessArrow)"
              />
              <path
                d="M170 150 H257 V170"
                stroke="#475569"
                fill="none"
                markerEnd="url(#dnsReadinessArrow)"
              />
              {[
                [8, "Primary DNS", "8.8.8.8"],
                [182, "Secondary DNS", "8.8.4.4"],
              ].map(([x, label, ip]) => (
                <g key={ip}>
                  <rect
                    x={Number(x)}
                    y="170"
                    width="150"
                    height="49"
                    rx="6"
                    fill="#f0fdf4"
                    stroke="#16a34a"
                  />
                  <text
                    x={Number(x) + 75}
                    y="189"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="bold"
                    fill="#15803d"
                  >
                    {label}
                  </text>
                  <text
                    x={Number(x) + 75}
                    y="207"
                    textAnchor="middle"
                    fontSize="13"
                    fill="#334155"
                  >
                    {ip}
                  </text>
                </g>
              ))}
              <text
                x="170"
                y="239"
                textAnchor="middle"
                fontSize="11"
                fill="#15803d"
              >
                Both resolvers verified locally
              </text>
            </svg>
            <figcaption className="mt-2 text-center text-sm text-slate-600">
              Figure 4.10 — Proposed DNS network rule.
            </figcaption>
          </figure>
          <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
            <svg
              viewBox="0 0 340 245"
              role="img"
              aria-label="Proposed web filtering after DNS resolution: Bing allowed, other websites denied"
              className="mx-auto h-auto w-full"
            >
              <defs>
                <marker
                  id="webReadinessArrow"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0 0 L7 3 L0 6Z" fill="#475569" />
                </marker>
              </defs>
              <rect
                x="65"
                y="5"
                width="210"
                height="48"
                rx="6"
                fill="#eff6ff"
                stroke="#2563eb"
              />
              <text
                x="170"
                y="23"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#2563eb"
              >
                TestVM — Web request
              </text>
              <text
                x="170"
                y="40"
                textAnchor="middle"
                fontSize="11"
                fill="#334155"
              >
                After DNS resolution
              </text>
              <path
                d="M170 53 V80"
                stroke="#475569"
                fill="none"
                markerEnd="url(#webReadinessArrow)"
              />
              <rect
                x="65"
                y="80"
                width="210"
                height="48"
                rx="6"
                fill="#fff7ed"
                stroke="#d97706"
              />
              <text
                x="170"
                y="99"
                textAnchor="middle"
                fontSize="13"
                fontWeight="bold"
                fill="#b45309"
              >
                Firewall application rule
              </text>
              <text
                x="170"
                y="116"
                textAnchor="middle"
                fontSize="11"
                fill="#334155"
              >
                HTTP/HTTPS · 80/443
              </text>
              <path
                d="M170 128 V150 H83 V170"
                stroke="#475569"
                fill="none"
                markerEnd="url(#webReadinessArrow)"
              />
              <path
                d="M170 150 H257 V170"
                stroke="#475569"
                fill="none"
                markerEnd="url(#webReadinessArrow)"
              />
              <rect
                x="8"
                y="170"
                width="150"
                height="49"
                rx="6"
                fill="#f0fdf4"
                stroke="#16a34a"
              />
              <rect
                x="182"
                y="170"
                width="150"
                height="49"
                rx="6"
                fill="#fef2f2"
                stroke="#dc2626"
              />
              <text
                x="83"
                y="189"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#15803d"
              >
                www.bing.com
              </text>
              <text
                x="83"
                y="207"
                textAnchor="middle"
                fontSize="12"
                fill="#15803d"
              >
                Allowed
              </text>
              <text
                x="257"
                y="189"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#b91c1c"
              >
                Other websites
              </text>
              <text
                x="257"
                y="207"
                textAnchor="middle"
                fontSize="12"
                fill="#b91c1c"
              >
                Default deny
              </text>
              <text
                x="170"
                y="239"
                textAnchor="middle"
                fontSize="11"
                fill="#334155"
              >
                Expected behaviour — not yet tested in Azure
              </text>
            </svg>
            <figcaption className="mt-2 text-center text-sm text-slate-600">
              Figure 4.11 — Proposed website filtering.
            </figcaption>
          </figure>
        </div>
        <p className="text-sm">
          <strong>Result:</strong> Preliminary DNS verification completed. DNS
          resolution does not authorise website access. Verify NIC DNS,
          effective routes, permitted and denied web traffic and firewall logs
          from TestVM after deployment.
        </p>
        <h3 className="text-lg font-bold">4.5 — Final deployment readiness</h3>
        <p>
          <strong>1.05 — Final readiness:</strong> Completed for planning. The
          final inventory shows eight retained resources and no previous
          assessment infrastructure. The proposed naming, network design,
          firewall rules and cost protection strategy are established.
        </p>
        <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
          <img
            src={`${evidencePath}/1.05-01-final-resource-group-verification.png`}
            alt="Final Azure resource inventory showing eight retained resources"
            className="h-auto w-full rounded"
          />
          <figcaption className="mt-2 text-sm text-slate-600">
            <strong>
              Figure 4.12 — Final resource inventory verification.
            </strong>{" "}
            Kirap Pairap and existing monitoring resources are retained.
          </figcaption>
        </figure>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            [
              "Architecture",
              "PrivateSN-only UDR, designated DNS resolvers and provisional VM sizes.",
            ],
            [
              "Security",
              "Restricted RDP, no public IP on TestVM, Bing-only web filtering and diagnostic logging.",
            ],
            [
              "Cost protection",
              "VM auto-shutdown, Standard SSD where supported, firewall deployed last and prompt cleanup.",
            ],
          ].map(([title, detail]) => (
            <div
              key={title}
              className="break-inside-avoid rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <p className="font-semibold text-sky-800">{title}</p>
              <p className="mt-1 text-sm">{detail}</p>
            </div>
          ))}
        </div>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Phase 1 complete.</strong> Phase 2 has commenced with
          successful resource group creation.
        </p>
        <p className="text-sm text-slate-600">
          VM capacity, final charges, V3 disk encryption, connectivity and
          firewall effectiveness remain subject to deployment and testing.
          Existing monitoring resources may still incur charges. Redact account
          identifiers in screenshots before publishing.
        </p>
      </section>
      <section
        id="network"
        className="scroll-mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
          05 · Configuration complete
        </p>
        <h2 className="text-2xl font-bold">
          Network Foundation &amp; Access Control
        </h2>
        <h3 className="text-lg font-bold">5.1 — Introduction</h3>
        <p>
          This phase establishes the foundational Azure infrastructure for the
          proposed network security architecture. It involves organising
          resources within a dedicated resource group, creating a virtual
          network, segmenting public and private subnets, and implementing
          controlled administrative access using Network Security Groups (NSGs).
        </p>
        <p>
          This foundation supports subsequent Azure Firewall deployment, traffic
          routing and website access restrictions, addressing the organisation's
          security requirements and Learning Outcome 2 (LO2).
        </p>
        <h3 className="text-lg font-bold">
          5.2 — Checkpoint 2.01: Resource Group Creation
        </h3>
        <p>
          <strong>Purpose:</strong> Establish a dedicated management boundary
          for resource organisation, monitoring, cost management and eventual
          cleanup.
        </p>
        <p>
          <strong>Action:</strong> Created the resource group through the Azure
          Portal using the following configuration (assessment Step 1).
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="border p-2">
                  Configuration
                </th>
                <th scope="col" className="border p-2">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Resource group", "270907283-rg"],
                ["Subscription", "Azure subscription 1"],
                ["Region", "Australia East"],
                ["Tag", "Environment: Assessment"],
                ["Deployment", "Successful"],
              ].map(([key, value]) => (
                <tr key={key}>
                  <td className="border p-2">{key}</td>
                  <td className="border p-2">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [
              "2.01-01-resource-group-basics.png",
              "Figure 5.1 — Resource group configuration",
              "Resource group settings before creation.",
            ],
            [
              "2.01-02-resource-group-overview.png",
              "Figure 5.2 — Resource group verification",
              "Azure Portal confirms successful resource group creation.",
            ],
          ].map(([file, title, detail]) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-01/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>{title}.</strong> {detail}
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Result:</strong> The resource group was successfully created
          and verified, providing a dedicated container separate from the
          existing Kirap Pairap resources. Network and access controls are not
          yet deployed.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Checkpoint 2.01 complete.</strong> Resource group verified.
        </p>
        <h3 className="text-lg font-bold">
          5.3 — Checkpoint 2.02: Virtual Network Creation
        </h3>
        <p>
          <strong>Purpose:</strong> Establish a logically isolated Azure virtual
          network and define the private IPv4 address space for subsequent
          subnet segmentation and access controls.
        </p>
        <p>
          <strong>Action:</strong> Created the virtual network through the Azure
          Portal (assessment Step 2). The default /16 address space was changed
          to 10.0.0.0/24. Subnets will be created separately in the next
          checkpoint.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th scope="col" className="border p-2">
                  Configuration
                </th>
                <th scope="col" className="border p-2">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Virtual network", "270907283-vNet"],
                ["Resource group", "270907283-rg"],
                ["Subscription", "Azure subscription 1"],
                ["Region", "Australia East"],
                ["Address space", "10.0.0.0/24 (256 addresses)"],
                ["DNS", "Azure-provided DNS"],
                ["Tag", "Environment: Assessment"],
                ["Subnets", "0 — pending creation"],
                [
                  "Bastion / Firewall / DDoS Network Protection",
                  "Disabled at creation",
                ],
                ["Deployment", "Successful"],
              ].map(([key, value]) => (
                <tr key={key}>
                  <td className="border p-2">{key}</td>
                  <td className="border p-2">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [
              "2.02-01-vnet-configuration.png",
              "Figure 5.3 — Virtual network configuration",
              "Review + create confirms validation passed and the /24 address space.",
            ],
            [
              "2.02-02-vnet-overview.png",
              "Figure 5.4 — Virtual network verification",
              "The deployed VNet overview confirms its address space, region and zero subnets.",
            ],
          ].map(([file, title, detail]) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-02/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>{title}.</strong> {detail}
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Result:</strong> The virtual network was successfully deployed
          and verified. Its address space provides the foundation for the
          planned PublicSN, PrivateSN and AzureFirewallSubnet. Subnet
          segmentation, firewall filtering and administrative access controls
          are not yet implemented. Deferring the firewall and other optional
          services avoids premature deployment costs.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Checkpoint 2.02 complete.</strong> Next: Checkpoint 2.03 —
          Subnet creation and verification.
        </p>

        <h3 className="text-lg font-bold">
          5.4 — Checkpoint 2.03: Subnet Creation and Verification
        </h3>
        <p>
          <strong>Purpose:</strong> Segment the virtual network into dedicated
          public, private and firewall subnets to support controlled
          administrative access and subsequent firewall routing (assessment Step
          3 and the network prerequisite for Step 4).
        </p>
        <p>
          <strong>Action:</strong> Created three non-overlapping /26 subnets
          within 270907283-vNet through the Azure Portal. PublicSN was
          configured with the private subnet option disabled, while PrivateSN
          was configured with no default outbound access and no NAT gateway. The
          Azure Firewall subnet purpose was selected for AzureFirewallSubnet.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "Subnet",
                  "CIDR",
                  "Address range",
                  "Available IPs",
                  "Purpose",
                ].map((heading) => (
                  <th key={heading} scope="col" className="border p-2">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "PublicSN",
                  "10.0.0.0/26",
                  "10.0.0.0 – 10.0.0.63",
                  "59",
                  "Jump Host / comparison VM",
                ],
                [
                  "PrivateSN",
                  "10.0.0.64/26",
                  "10.0.0.64 – 10.0.0.127",
                  "59",
                  "Secured TestVM",
                ],
                [
                  "AzureFirewallSubnet",
                  "10.0.0.128/26",
                  "10.0.0.128 – 10.0.0.191",
                  "59",
                  "Dedicated firewall subnet",
                ],
                [
                  "Unallocated",
                  "10.0.0.192/26",
                  "10.0.0.192 – 10.0.0.255",
                  "—",
                  "Future allocation",
                ],
              ].map((cells) => (
                <tr key={cells[0]} className="break-inside-avoid">
                  {cells.map((cell, i) => (
                    <td key={i} className="border p-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Each /26 contains 64 addresses, of which Azure reserves five, leaving
          59 available addresses per newly created subnet. The remaining /26
          address block is unallocated.
        </p>
        <figure className="break-inside-avoid rounded-xl border border-slate-200 p-3">
          <svg
            viewBox="0 0 600 285"
            role="img"
            aria-label="VNet address allocation: three deployed subnets and one unallocated address block"
            className="mx-auto h-auto w-full max-w-xl"
          >
            <rect
              x="5"
              y="5"
              width="590"
              height="275"
              rx="10"
              fill="#f8fafc"
              stroke="#64748b"
              strokeDasharray="5 3"
            />
            <text
              x="300"
              y="27"
              textAnchor="middle"
              fontSize="17"
              fontWeight="bold"
              fill="#334155"
            >
              270907283-vNet · 10.0.0.0/24
            </text>
            {[
              ["PublicSN", "10.0.0.0/26", "Created", "#2563eb", "#eff6ff"],
              ["PrivateSN", "10.0.0.64/26", "Created", "#15803d", "#f0fdf4"],
              [
                "AzureFirewallSubnet",
                "10.0.0.128/26",
                "Created",
                "#b45309",
                "#fff7ed",
              ],
              [
                "Unallocated",
                "10.0.0.192/26",
                "Not deployed",
                "#64748b",
                "#f1f5f9",
              ],
            ].map(([name, cidr, status, stroke, fill], i) => (
              <g key={name}>
                <rect
                  x="18"
                  y={40 + i * 58}
                  width="564"
                  height="49"
                  rx="7"
                  fill={fill}
                  stroke={stroke}
                />
                <text
                  x="30"
                  y={59 + i * 58}
                  fontSize="15"
                  fontWeight="bold"
                  fill={stroke}
                >
                  {name}
                </text>
                <text x="30" y={78 + i * 58} fontSize="13" fill="#334155">
                  {cidr}
                </text>
                <text
                  x="568"
                  y={69 + i * 58}
                  textAnchor="end"
                  fontSize="13"
                  fill={stroke}
                >
                  {status}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="mt-2 text-center text-sm text-slate-600">
            Figure 5.5 — Verified subnet address allocation within the VNet.
          </figcaption>
        </figure>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [
              "2.03-01-subnet-configuration.png",
              "Figure 5.6 — PublicSN configuration",
              "Public subnet configuration evidence.",
            ],
            [
              "2.03-02-subnet-overview.png",
              "Figure 5.7 — PublicSN verification",
              "Initial subnet overview evidence.",
            ],
            [
              "2.03-03-configuration.png",
              "Figure 5.8 — PrivateSN configuration",
              "The private subnet option is enabled and no NAT gateway is selected.",
            ],
            [
              "2.03-04-subnet-overview.png",
              "Figure 5.9 — PrivateSN verification",
              "Both workload subnets are listed with 59 available IP addresses each.",
            ],
            [
              "2.03-05-firewall-subnet-configuration.png",
              "Figure 5.10 — Firewall subnet configuration",
              "Azure Firewall subnet purpose and 10.0.0.128/26 address range.",
            ],
            [
              "2.03-06-final-subnet-overview.png",
              "Figure 5.11 — Final subnet verification",
              "All three subnets are present with non-overlapping address ranges and no NSG or route table associations.",
            ],
          ].map(([file, title, detail]) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-03/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>{title}.</strong> {detail}
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Result:</strong> All three subnets were successfully created
          and verified. Network segmentation establishes the foundation for
          access controls, but does not by itself prevent communication between
          subnets. NSG rules, virtual machines, firewall filtering and
          PrivateSN-only user-defined routing remain to be implemented and
          tested.
        </p>
        <p>
          <strong>Cost protection:</strong> Only subnet resources were created
          during this checkpoint. The billable Azure Firewall service and
          virtual machines remain deferred.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Checkpoint 2.03 complete.</strong> Next: Checkpoint 2.04 —
          Network Security Groups and access control.
        </p>
        <h3 className="border-t pt-5 text-lg font-bold">
          5.4 — Checkpoint 2.04: Network Security Groups and access control
        </h3>
        <p>
          <strong>Purpose:</strong> Establish controlled administrative access
          to the proposed Windows Jump Host using a Network Security Group
          (NSG). Restrict internet-originated RDP traffic to the authorised
          administrator’s public IPv4 address rather than exposing TCP port 3389
          to the entire internet.
        </p>
        <p>
          <strong>Action:</strong> Create 270907283-public-nsg in 270907283-rg,
          Australia East, with the Environment: Assessment tag. Retrieve the
          administrator’s public IP using local Windows PowerShell and configure
          a custom inbound security rule. Associate the public NSG with
          PublicSN, then create 270907283-private-nsg in the same resource group
          and region with the Environment: Assessment tag. Configure the private
          NSG to allow TCP 3389 from the planned Jump Host address (10.0.0.4/32)
          at priority 100 and deny remaining port 3389 traffic at priority 110.
          Associate the private NSG with PrivateSN.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm">
          <code>{'Invoke-RestMethod -Uri "https://api.ipify.org"'}</code>
        </pre>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="border p-2">Setting</th>
                <th className="border p-2">Verified configuration</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Rule name", "Allow-RDP-Admin"],
                [
                  "Source",
                  "Administrator public IPv4 address (single address)",
                ],
                ["Source port", "Any (*)"],
                ["Destination", "Any"],
                ["Protocol / destination port", "TCP / 3389 (RDP)"],
                ["Priority / action", "100 / Allow"],
              ].map(([setting, value]) => (
                <tr key={setting}>
                  <td className="border p-2">{setting}</td>
                  <td className="border p-2">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [
              "Figure 5.12 — Public NSG configuration.png",
              "Figure 5.12 — Public NSG configuration",
              "Azure validation passed for the proposed NSG in Australia East.",
            ],
            [
              "2.04-02-public-nsg-overview.png",
              "Figure 5.13 — Public NSG overview",
              "The deployed NSG initially contains default rules and has no subnet or NIC associations.",
            ],
            [
              "2.04-03-admin-ip-verification.png",
              "Figure 5.14 — Administrator IP verification",
              "Local PowerShell retrieves the public IPv4 address, which matches the inbound rule source.",
            ],
            [
              "2.04-04-public-nsg-inbound-rules.png",
              "Figure 5.15 — Public NSG inbound rules",
              "Allow-RDP-Admin is present at priority 100, permitting TCP 3389 from the specified administrator address.",
            ],
            [
              "2.04-05-public-nsg-association.png",
              "Figure 5.16 — Public NSG association configuration",
              "PublicSN is selected in 270907283-vNet for association with the public NSG.",
            ],
            [
              "2.04-06-public-nsg-association-verification.png",
              "Figure 5.17 — Public NSG association verification",
              "Azure confirms successful association with PublicSN (10.0.0.0/26).",
            ],
            [
              "2.04-07-private-nsg-configuration.png",
              "Figure 5.18 — Private NSG configuration",
              "Validation passed for 270907283-private-nsg in Australia East with the Environment: Assessment tag.",
            ],
            [
              "2.04-08-private-nsg-overview.png",
              "Figure 5.19 — Private NSG overview",
              "The private NSG is deployed with default inbound and outbound rules, zero custom rules and no subnet or NIC associations.",
            ],
            [
              "2.04-09-private-nsg-rdp-configuration.png",
              "Figure 5.20 — Private NSG RDP configuration",
              "Configure TCP 3389 from the planned Jump Host private IP 10.0.0.4/32.",
            ],
            [
              "2.04-10-private-nsg-rdp-verification.png",
              "Figure 5.21 — Private NSG RDP verification",
              "Allow-RDP-JumpHost is present at priority 100.",
            ],
            [
              "2.04-11-private-nsg-deny-rdp-configuration.png",
              "Figure 5.22 — Private NSG deny rule configuration",
              "Deny-RDP-Others is configured at priority 110 for destination port 3389.",
            ],
            [
              "2.04-12a-private-nsg-warning-analysis.png",
              "Figure 5.22a — Private NSG warning analysis",
              "Azure warns that the deny rule overrides default virtual network and load balancer access for matching traffic.",
            ],
            [
              "2.04-12-private-nsg-inbound-rules.png",
              "Figure 5.23 — Private NSG inbound rules",
              "The allow and deny rules are present at priorities 100 and 110 respectively.",
            ],
            [
              "2.04-13-private-nsg-association.png",
              "Figure 5.24 — Private NSG association configuration",
              "PrivateSN is selected for association.",
            ],
            [
              "2.04-14-private-nsg-associated.png",
              "Figure 5.25 — Private NSG association verification",
              "Azure confirms successful association with PrivateSN (10.0.0.64/26).",
            ],
            [
              "2.04-15-final-nsg-verification.png",
              "Figure 5.26 — Final NSG subnet verification",
              "Both workload subnets have their respective NSGs; AzureFirewallSubnet has no NSG and no subnet has a route table yet.",
            ],
          ].map(([file, title, detail]) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-04/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>{title}.</strong> {detail}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "Priority",
                  "Rule",
                  "Source",
                  "Protocol / port",
                  "Action",
                ].map((h) => (
                  <th key={h} className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "100",
                  "Allow-RDP-JumpHost",
                  "10.0.0.4/32",
                  "TCP / 3389",
                  "Allow",
                ],
                ["110", "Deny-RDP-Others", "Any", "Any / 3389", "Deny"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i} className="border p-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong>Result:</strong> Both NSGs and their custom inbound rules are
          configured. PublicSN (10.0.0.0/26) and PrivateSN (10.0.0.64/26) have
          their respective NSGs. AzureFirewallSubnet (10.0.0.128/26) remains
          without an NSG. Functional connectivity is not yet tested.
        </p>
        <p>
          <strong>Security interpretation:</strong> The private allow rule takes
          precedence over the explicit deny rule, which in turn overrides the
          default AllowVnetInBound and AllowAzureLoadBalancerInBound rules for
          matching port 3389 traffic. Other ports remain governed by existing
          rules. TCP RDP is permitted from the planned Jump Host address; UDP
          3389 is denied even from that host. Verify and reserve the Jump Host
          private IP during deployment. The public NSG restricts
          internet-originated RDP, but its default virtual network allow rule
          remains. Azure warnings reflect the intentional restriction of
          matching traffic; no load balancer dependency has been demonstrated.
          Redact public IP, subscription ID and account identifiers before
          publishing evidence publicly.
        </p>
        <p>
          <strong>Cost protection:</strong> NSG creation and rule configuration
          do not incur a standalone NSG charge. Virtual machines and Azure
          Firewall remain deferred.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Checkpoint 2.04 configuration complete.</strong> Both NSGs and
          subnet associations verified. Functional RDP allow/deny testing
          remains pending VM deployment.
        </p>

        <h3 className="border-t pt-5 text-lg font-bold">
          5.5 — Checkpoint 2.05: Virtual machine deployment and RDP verification
        </h3>
        <p>
          <strong>Purpose:</strong> Deploy the public comparison Jump Host and
          private TestVM, verify network segmentation and demonstrate
          administrative access without assigning a public IP to TestVM.
        </p>
        <p>
          <strong>Action:</strong> Deploy both Windows virtual machines in
          Australia East, using PublicSN and PrivateSN respectively. Record
          compute, disk, networking, management, monitoring and tagging
          configurations. Connect to the Jump Host using Remote Desktop, then
          initiate a second RDP session to the private TestVM.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {["Setting", "Jump Host", "TestVM"].map((h) => (
                  <th key={h} className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Hostname", "270907283-JumpH", "270907283-TestV"],
                ["Subnet", "PublicSN", "PrivateSN"],
                ["Private IPv4", "10.0.0.4", "10.0.0.68"],
                ["Subnet mask", "255.255.255.192", "255.255.255.192"],
                ["Default gateway", "10.0.0.1", "10.0.0.65"],
                ["Public IP", "Assigned", "None"],
                [
                  "RDP access",
                  "Administrator to Jump Host",
                  "Jump Host to TestVM",
                ],
              ].map((row) => (
                <tr key={row[0]} className="break-inside-avoid">
                  {row.map((cell, i) => (
                    <td key={i} className="border p-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h4 className="font-bold">Administrative connectivity path</h4>
        <div className="flex flex-col items-center gap-2 rounded-xl border bg-slate-50 p-4 text-center sm:flex-row sm:justify-center">
          <div className="rounded-lg border bg-white p-3">
            <strong>Local administrator</strong>
            <p className="text-sm">RDP to public IP</p>
          </div>
          <span aria-hidden="true" className="text-sky-700">
            →
          </span>
          <div className="rounded-lg border border-sky-300 bg-sky-50 p-3">
            <strong>Jump Host</strong>
            <p className="text-sm">PublicSN · 10.0.0.4</p>
          </div>
          <span aria-hidden="true" className="text-sky-700">
            →
          </span>
          <div className="rounded-lg border border-green-300 bg-green-50 p-3">
            <strong>TestVM</strong>
            <p className="text-sm">PrivateSN · 10.0.0.68</p>
          </div>
        </div>
        <p>
          From the Jump Host, verify TCP connectivity before opening the nested
          RDP session:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm">
          <code>{`Test-NetConnection -ComputerName 10.0.0.68 -Port 3389
mstsc /v:10.0.0.68`}</code>
        </pre>
        <p>
          Run the following commands inside each virtual machine to distinguish
          the two sessions:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm">
          <code>{`hostname
ipconfig
whoami`}</code>
        </pre>
        <h4 className="font-bold">Deployment and validation evidence</h4>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [
              "jumphost-basic-configuration.png",
              "Figure 5.27 — Jump Host basics",
              "Initial compute configuration.",
            ],
            [
              "jumphost-disks-configuration.png",
              "Figure 5.28 — Jump Host disks",
              "Disk configuration record.",
            ],
            [
              "jumphost-networking-configuration.png",
              "Figure 5.29 — Jump Host networking",
              "Network interface and subnet configuration.",
            ],
            [
              "jumphost-management-cost-protection.png",
              "Figure 5.30 — Jump Host management",
              "Management and cost protection settings.",
            ],
            [
              "jumphost-monitoring-configuration.png",
              "Figure 5.31 — Jump Host monitoring",
              "Monitoring configuration record.",
            ],
            [
              "jumphost-advanced-configuration.png",
              "Figure 5.32 — Jump Host advanced settings",
              "Advanced configuration record.",
            ],
            [
              "jumphost-tags-configuration.png",
              "Figure 5.33 — Jump Host tags",
              "Resource classification settings.",
            ],
            [
              "confirmed-review-create.png",
              "Figure 5.34 — Jump Host review",
              "Review and creation configuration record.",
            ],
            [
              "JumpHost-Deployment-Success.png",
              "Figure 5.35 — Jump Host deployment",
              "Deployment success evidence.",
            ],
            [
              "JumpHost-Network-Security-Verification.png",
              "Figure 5.36 — Jump Host network security",
              "Network security configuration evidence.",
            ],
            [
              "JumpHost-RDP-Connectivity-Success.png",
              "Figure 5.37 — Jump Host RDP",
              "Remote administrative connectivity evidence.",
            ],
            [
              "JumpHost-Identity-IP-Verification.png",
              "Figure 5.38 — Jump Host identity",
              "Host identity and private address verification.",
            ],
            [
              "TestVM-Basics-Quota-Resolution.png",
              "Figure 5.39 — TestVM compute selection",
              "Compute selection and quota resolution record.",
            ],
            [
              "TestVM-Disk-Configuration.png",
              "Figure 5.40 — TestVM disks",
              "Disk configuration record.",
            ],
            [
              "TestVM-Network-Configuration.png",
              "Figure 5.41 — TestVM networking",
              "Private subnet network configuration.",
            ],
            [
              "TestVM-Management-Configuration.png",
              "Figure 5.42 — TestVM management",
              "Management configuration record.",
            ],
            [
              "TestVM-Monitoring-Configuration.png",
              "Figure 5.43 — TestVM monitoring",
              "Monitoring configuration record.",
            ],
            [
              "TestVM-Advanced-Configuration.png",
              "Figure 5.44 — TestVM advanced settings",
              "Advanced configuration record.",
            ],
            [
              "TestVM-Tags-Configuration.png",
              "Figure 5.45 — TestVM tags",
              "Resource classification settings.",
            ],
            [
              "TestVM-Review-Basics-Configuration.png",
              "Figure 5.46 — TestVM review",
              "Review of compute configuration.",
            ],
            [
              "TestVM-Deployment-Success-Overview.png",
              "Figure 5.47 — TestVM deployment",
              "Deployment overview; running Windows Server 2022, Standard D2als v6, private IP 10.0.0.68 and no public IP.",
            ],
            [
              "TestVM-Security-AutoShutdown-Verification.png",
              "Figure 5.48 — TestVM cost protection",
              "Security and auto-shutdown configuration evidence.",
            ],
            [
              "TestVM-Internal-TCP-3389-Success.png",
              "Figure 5.49 — Internal TCP connectivity",
              "Test-NetConnection from 10.0.0.4 to 10.0.0.68 on TCP 3389 returned True.",
            ],
            [
              "TestVM-rdp-connection-success.png",
              "Figure 5.50 — Private RDP session",
              "Remote desktop session established to 10.0.0.68.",
            ],
            [
              "testvm-identity-verification.png",
              "Figure 5.51 — Nested RDP identity verification",
              "Both PowerShell windows show distinct hostnames and private IP addresses, confirming the administrative path.",
            ],
          ].map(([file, title, detail]) => (
            <figure
              key={file}
              className={`break-inside-avoid rounded-xl border border-slate-200 p-3 ${file === "testvm-identity-verification.png" ? "sm:col-span-2" : ""}`}
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-05/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>{title}.</strong> {detail}
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Result:</strong> Both virtual machines are accessible through
          the intended administrative path. The internal TCP test returned
          TcpTestSucceeded: True, and the nested RDP session confirmed TestVM
          identity and private IPv4 address.
        </p>
        <p>
          <strong>Security interpretation:</strong> TestVM has no public IP.
          Successful RDP from the Jump Host confirms the permitted path, but
          does not independently prove that all other sources are denied.
          Negative access testing, effective routes, encryption verification and
          firewall filtering remain separate validation activities.
        </p>
        <p>
          <strong>Cost protection:</strong> Review auto-shutdown settings and
          deallocate both VMs when not required. Disks and other retained
          billable resources may continue to incur charges. Redact public IPs,
          account identifiers and subscription IDs before publishing screenshots
          publicly.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>
            Checkpoint 2.05 complete for deployment and positive RDP validation.
          </strong>{" "}
          Next: Azure Firewall deployment, routing and policy configuration.
        </p>
      </section>
      <section
        id="firewall"
        className="scroll-mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
          06 · Implementation
        </p>
        <h2 className="text-2xl font-bold">Firewall &amp; routing</h2>
        <h3 className="text-lg font-bold">
          6.1 — Checkpoint 2.06: Azure Firewall deployment
        </h3>
        <p>
          <strong>Purpose:</strong> Establish a central enforcement point for
          outbound traffic from the secured subnet.
        </p>
        <p>
          <strong>Action:</strong> Deploy Azure Firewall and its associated
          policy in the dedicated firewall subnet. The deployed firewall is
          270907283-fw and the policy is 270907283-fw-policy.
        </p>
        <p>
          <strong>Result:</strong> Subsequent application and network logs
          demonstrate that the firewall is operational. Deployment-specific
          screenshots from checkpoint-2-06 remain to be indexed using their
          exact local filenames.
        </p>
        <h3 className="border-t pt-5 text-lg font-bold">
          6.2 — Checkpoint 2.07: Routing and next-hop validation
        </h3>
        <p>
          <strong>Purpose:</strong> Direct internet-bound traffic from PrivateSN
          through the firewall while retaining the Jump Host as the comparison
          machine.
        </p>
        <p>
          <strong>Action:</strong> Configure the default route to the firewall
          as a virtual appliance, associate it with PrivateSN and inspect
          routing using Network Watcher.
        </p>
        <p>
          <strong>Result:</strong> Firewall records for source 10.0.0.68
          independently confirm that the tested outbound traffic reached the
          firewall.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [
              "v3-route-table-subnet-association.png",
              "Route table subnet association",
            ],
            [
              "v3-network-watcher-next-hop.png",
              "Network Watcher next-hop test",
            ],
          ].map(([file, title], i) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-07/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>
                  Figure 6.{i + 1} — {title}
                </strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Security interpretation:</strong> Routing determines the path;
          firewall policy determines whether the traffic is permitted. DNS
          configuration and resolver-specific network rules still require final
          evidence reconciliation.
        </p>
      </section>
      <section
        id="testing"
        className="scroll-mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-sky-700">
          07 · Functional validation
        </p>
        <h2 className="text-2xl font-bold">
          Checkpoint 2.08 — Firewall policy and log correlation
        </h2>
        <p>
          <strong>Purpose:</strong> Demonstrate default-deny behavior and
          selective application-layer HTTPS access from TestVM (10.0.0.68).
        </p>
        <p>
          <strong>Action:</strong> Test outbound HTTPS before creating a rule,
          then create Allow-Web-Traffic with priority 100, source 10.0.0.68,
          HTTPS:443 and destination www.google.com. Google was used as a
          temporary diagnostic allowlist target, not the final business
          requirement.
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm">
          <code>{`curl.exe -I --connect-timeout 10 --max-time 20 https://www.google.com
curl.exe -I --ssl-revoke-best-effort --connect-timeout 10 --max-time 20 https://www.google.com
curl.exe -I --ssl-revoke-best-effort --connect-timeout 10 --max-time 20 https://www.bing.com`}</code>
        </pre>
        <p>
          <strong>Result:</strong> Google returned HTTP/1.1 200 OK using
          best-effort certificate revocation checking. Bing failed its TLS
          handshake. The original Google request encountered
          CRYPT_E_REVOCATION_OFFLINE. Best-effort revocation is a diagnostic
          workaround, not a recommended permanent security configuration.
        </p>
        <h3 className="text-lg font-bold">
          7.1 — Application and network log verification
        </h3>
        <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm">
          <code>{`AZFWApplicationRule
| where TimeGenerated > ago(30m)
| where SourceIp == "10.0.0.68"
| where Fqdn in~ ("www.google.com", "www.bing.com")
| project TimeGenerated, SourceIp, Fqdn, Protocol, DestinationPort, Action, ActionReason
| order by TimeGenerated desc`}</code>
        </pre>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {["UTC (12 Dec 2026)", "Destination", "Action"].map((h) => (
                  <th key={h} className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["03:05:07", "Google HTTPS", "Deny"],
                ["03:23:50", "Google HTTPS", "Allow"],
                ["03:23:56", "Bing HTTPS", "Deny"],
                ["03:25:01", "Google HTTPS", "Allow"],
                ["03:25:11", "Bing HTTPS", "Deny"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((v, i) => (
                    <td key={i} className="border p-2">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Network logs also recorded denied UDP/123 traffic to 52.148.114.188,
          consistent with blocked time synchronization traffic. This is not
          evidence of DNS filtering.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["v3-google-default-deny.png", "Google denied before allow rule"],
            ["v3-network-default-deny.png", "Network rule default deny"],
            [
              "v3-google-application-rule.png",
              "Temporary Google HTTPS application rule",
            ],
            [
              "v3-application-rule-collection.png",
              "Saved application rule collection",
            ],
            [
              "v3-allow-deny-log-correlation.png",
              "Google allow and Bing deny log correlation",
            ],
          ].map(([file, title], i) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-08/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>
                  Figure 7.{i + 1} — {title}
                </strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Interpretation:</strong> Matching client results and firewall
          decisions demonstrate selective FQDN filtering. A successful TCP
          connection alone would not establish HTTPS authorization.
        </p>
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
          Checkpoint 2.08 established the diagnostic baseline. The temporary
          Google allowlist was subsequently replaced by the Bing-only policy
          documented below.
        </p>
        <h3 className="border-t pt-5 text-lg font-bold">
          7.2 — Checkpoint 2.09: Bing-only firewall policy validation
        </h3>
        <p>
          <strong>Purpose:</strong> Implement the CTO’s website restriction
          across PrivateSN rather than only the individual TestVM.
        </p>
        <p>
          <strong>Action:</strong> Replace the temporary Google rule with
          Allow-Bing-Only in Allow-Web-Traffic (priority 100, action Allow).
          Change the source from 10.0.0.68 to 10.0.0.64/26 and configure
          www.bing.com as the destination FQDN using HTTPS:443.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {["Parameter", "Implemented configuration"].map((h) => (
                  <th key={h} className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Policy", "270907283-fw-policy"],
                ["Collection / priority", "Allow-Web-Traffic / 100"],
                ["Rule", "Allow-Bing-Only"],
                ["Source", "10.0.0.64/26 (PrivateSN)"],
                ["Destination", "www.bing.com"],
                ["Protocol", "HTTPS:443"],
                ["Action", "Allow; unmatched traffic subject to default deny"],
              ].map(([key, value]) => (
                <tr key={key}>
                  <td className="border p-2">{key}</td>
                  <td className="border p-2">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm">
          <code>{`hostname
Get-Date
curl.exe -I --ssl-revoke-best-effort --connect-timeout 10 --max-time 20 https://www.bing.com
curl.exe -I --ssl-revoke-best-effort --connect-timeout 10 --max-time 20 https://www.google.com`}</code>
        </pre>
        <p>
          <strong>Result:</strong> From TestVM (10.0.0.68), Bing returned
          HTTP/1.1 200 OK and Google failed the SSL/TLS handshake. The firewall
          application logs independently confirmed the corresponding decisions.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "UTC (12 Dec 2026)",
                  "Destination",
                  "Client result",
                  "Firewall action",
                ].map((h) => (
                  <th key={h} className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["04:36:46.706", "www.bing.com", "HTTP 200 OK", "Allow"],
                [
                  "04:36:59.150",
                  "www.google.com",
                  "TLS handshake failed",
                  "Deny — no rule matched",
                ],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((v, i) => (
                    <td key={i} className="border p-2">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            [
              "2.09A-01-bing-application-rule.png",
              "Bing-only application rule",
            ],
            [
              "2.09A-01-bing-application-rule-2.png",
              "Rule configuration and scope",
            ],
            [
              "2.09B-01-bing-allow-google-deny-test.png",
              "TestVM HTTPS allow and deny results",
            ],
            [
              "2.09C-01-bing-allow-google-deny-firewall-logs.png",
              "Firewall log correlation",
            ],
          ].map(([file, title], i) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-09/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>
                  Figure 7.{i + 6} — {title}
                </strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Interpretation:</strong> The subnet CIDR extends the rule
          scope to PrivateSN. The observed TestVM results demonstrate selective
          HTTPS access, and the firewall’s default-deny log explains the Google
          failure. The test validates one permitted and one denied destination;
          it does not independently establish behaviour for every host or
          website. Best-effort certificate revocation checking remains a
          diagnostic workaround, not a permanent security recommendation.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>
            Checkpoint 2.09 validated for the tested HTTPS destinations.
          </strong>{" "}
          Bing allowed; Google denied; subnet-scoped policy and firewall log
          correlation recorded.
        </p>
        <h3 className="text-lg font-bold">
          7.4 — Checkpoint 2.10: Comparative network validation
        </h3>
        <p>
          <strong>Purpose:</strong> Verify that PrivateSN is subject to
          selective outbound HTTPS filtering while PublicSN retains independent
          internet access.
        </p>
        <p>
          <strong>Action:</strong> Identify both Windows VMs using hostname,
          Get-Date and ipconfig. Run equivalent curl HTTPS HEAD requests to
          Bing, Google and Yahoo, correlate the private VM results with
          AZFWApplicationRule logs, and inspect both NIC effective route tables.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "Destination / control",
                  "Jump Host (10.0.0.4)",
                  "TestVM (10.0.0.68)",
                ].map((h) => (
                  <th key={h} className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["www.bing.com", "HTTP 200", "HTTP 200 — Allow"],
                ["www.google.com", "HTTP 200", "TLS failure / HTTP 000 — Deny"],
                [
                  "www.yahoo.com",
                  "HTTP 429 — remote response",
                  "TLS failure / HTTP 000 — Deny",
                ],
                [
                  "Default route",
                  "Internet — Active",
                  "Virtual appliance — Active",
                ],
                ["Route table", "None", "270907283-rt"],
                [
                  "Firewall next hop",
                  "Not used for default route",
                  "10.0.0.132",
                ],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((v, i) => (
                    <td key={i} className="border p-2">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["2.10A-01-jumphost-identity.png", "Jump Host identity"],
            [
              "2.10B-01-jumphost-https-access-test.png",
              "Jump Host HTTPS access",
            ],
            [
              "2.10C-01-testvm-https-restriction-test.png",
              "TestVM HTTPS restriction evidence",
            ],
            [
              "2.10C-01-testvm-https-restriction-test-testVM.png",
              "TestVM supporting identity and restriction evidence",
            ],
            [
              "2.10D-01-comparative-firewall-logs.png",
              "Comparative firewall logs",
            ],
            [
              "2.10E-01-jumphost-effective-routes.png",
              "Jump Host effective routes",
            ],
            ["2.10E-02-testvm-effective-routes.png", "TestVM effective routes"],
          ].map(([file, title], i) => (
            <figure
              key={file}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-10/${file}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>
                  Figure 7.{i + 10} — {title}
                </strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Result and interpretation:</strong> The Jump Host retains the
          active system internet route. TestVM uses the active Route-to-Firewall
          UDR for 0.0.0.0/0, overriding the system internet route. Both NICs
          retain the local VNet route. Firewall application logs identify source
          10.0.0.68 and HTTPS port 443: Bing is allowed, while Google and Yahoo
          are denied because no rule matched. No Jump Host entries are shown in
          the filtered application logs, consistent with its independent default
          route.
        </p>
        <p>
          Yahoo returned HTTP 429 on the Jump Host, demonstrating a responding
          web service rather than successful page loading. HTTP 000 on TestVM is
          a curl indicator of no HTTP response, not a server status code. The
          tests used best-effort certificate revocation checking for diagnosis.
          These results validate the tested destinations, not every possible
          website or host, and do not yet demonstrate browser behaviour or plain
          HTTP filtering.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Checkpoint 2.10 complete:</strong> Comparative HTTPS testing,
          private firewall log correlation and effective route verification
          recorded.
        </p>
        <h3 className="text-lg font-bold">
          7.5 — Checkpoint 2.11: Designated DNS configuration and validation
        </h3>
        <p>
          <strong>Purpose:</strong> Verify that TestVM can resolve domain names
          through the designated external DNS resolvers while website access
          remains governed separately by the firewall application policy.
        </p>
        <p>
          <strong>Action:</strong> Record the initial DNS configuration, test
          resolver connectivity, deploy the Allow-Designated-DNS network rule,
          configure custom DNS on the TestVM NIC, verify the guest configuration
          and correlate subsequent DNS tests with firewall logs.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "Source",
                  "Destination",
                  "Port",
                  "Protocol",
                  "Observed action",
                ].map((h) => (
                  <th key={h} scope="col" className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {["209.244.0.3", "209.244.0.4"].flatMap((ip) =>
                ["UDP", "TCP"].map((protocol) => (
                  <tr key={`${ip}-${protocol}`} className="break-inside-avoid">
                    {["10.0.0.68", ip, "53", protocol, "Allow"].map(
                      (value, i) => (
                        <td key={i} className="border p-2">
                          {value}
                        </td>
                      ),
                    )}
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600">
          All four combinations were observed under Allow-Designated-DNS in
          AZFWNetworkRule.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["2.11A-01-testvm-dns-baseline", "TestVM DNS baseline"],
            [
              "2.11B-01-testvm-dns-before-network-",
              "TestVM DNS before network rule",
            ],
            [
              "2.11B-02-jumphost-dns-resolver-test",
              "Jump Host resolver comparison",
            ],
            [
              "2.11B-03-secondary-dns-tcp-success",
              "Secondary resolver TCP baseline",
            ],
            [
              "2.11B-04-primary-dns-tcp-success",
              "Primary resolver TCP baseline",
            ],
            [
              "2.11C-01-dns-network-rule-configura",
              "DNS network rule configuration",
            ],
            [
              "2.11C-02-dns-network-rule-deployed",
              "DNS network rule deployment",
            ],
            ["2.11D-01-jumphost-dns-retest", "Jump Host DNS retest"],
            ["2.11D-02-testvm-primary-dns", "TestVM primary resolver test"],
            ["2.11D-03-testvm-secondary-dns", "TestVM secondary resolver test"],
            ["2.11D-04-testvm-primary-dns-tcp", "TestVM primary TCP DNS test"],
            [
              "2.11D-05-testvm-secondary-dns-tcp",
              "TestVM secondary TCP DNS test",
            ],
            ["2.11D-06-firewall-dns-network-logs", "Initial firewall DNS logs"],
            [
              "2.11D-07-testvm-custom-dns-configu",
              "TestVM custom NIC DNS configuration",
            ],
            [
              "2.11E-01-testvm-custom-dns-verified",
              "Custom DNS verified in Windows",
            ],
            ["2.11E-02-testvm-bing-dns-resolution", "Bing DNS resolution"],
            [
              "2.11E-03-testvm-google-yahoo-dns-r",
              "Google and Yahoo DNS comparison",
            ],
            [
              "2.11F-01-testvm-yahoo-secondary-pri",
              "Yahoo secondary resolver and primary TCP retest",
            ],
            [
              "2.11F-02-testvm-yahoo-secondary-tcp",
              "Yahoo secondary TCP retest",
            ],
            [
              "2.11G-01-final-dns-firewall-log-correlation",
              "Final DNS firewall log correlation",
            ],
          ].map(([prefix, title], i) => (
            <figure
              key={prefix}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              <img
                src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-11/${dnsEvidenceFiles[prefix.match(/^2\.11[A-G]-\d+/)?.[0] ?? ""] ?? `${prefix}.png`}`}
                alt={title}
                className="h-auto w-full rounded"
              />
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>
                  Figure 7.{i + 17} — {title}
                </strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Result and interpretation:</strong> TestVM initially reported
          Azure-provided DNS (168.63.129.16). Following custom NIC
          configuration, Windows reported 209.244.0.3 and 209.244.0.4. Bing and
          Google resolved successfully; Yahoo initially timed out but
          subsequently resolved using the secondary resolver and explicit TCP
          queries to both resolvers. The final firewall query returned 48
          records in the selected 30-minute window, including allowed TCP and
          UDP port 53 traffic to both designated addresses.
        </p>
        <p>
          <strong>Limitation:</strong> Intermittent DNS timeouts remain
          unexplained. DNS resolution does not establish website access, and the
          filtered Allow logs do not prove that all unauthorised resolvers are
          blocked. HTTP and browser validation remain separate tests.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Checkpoint 2.11 complete:</strong> Designated DNS
          configuration and permitted connectivity validated.
        </p>
        <h3 className="text-lg font-bold">
          7.6 — Checkpoint 2.12: Browser filtering, HTTP denial and encryption
          in transit
        </h3>
        <p>
          <strong>Purpose:</strong> Validate the CTO’s website access
          requirement from the secured private subnet, compare the public Jump
          Host, correlate firewall decisions and verify encrypted HTTPS
          communication.
        </p>
        <p>
          <strong>Action:</strong> Test HTTP and HTTPS from TestVM (10.0.0.68),
          compare browser access from the Jump Host, query AZFWApplicationRule,
          and inspect the HTTPS response and browser certificate.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                {["Destination", "HTTP : 80", "HTTPS : 443"].map((h) => (
                  <th key={h} scope="col" className="border p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["www.bing.com", "Deny", "Allow"],
                ["www.google.com", "Deny", "Deny"],
                ["www.yahoo.com", "Deny", "Deny"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((value, i) => (
                    <td key={i} className="border p-2">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600">
          Observed private TestVM firewall decisions on 12 December 2026. The
          final query returned ten records: one HTTPS Allow and nine Deny
          records across HTTP and HTTPS. Plain HTTP to Bing was denied;
          successful Bing access was demonstrated using HTTPS.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["2.12A-01", "TestVM HTTP validation"],
            ["2.12A-02", "HTTPS application rule baseline"],
            ["2.12B-01", "HTTP firewall denial logs"],
            ["2.12C-01", "Private TestVM \u2014 Bing browser access"],
            ["2.12C-02", "Private TestVM \u2014 Google browser denial"],
            ["2.12C-03", "Private TestVM \u2014 Yahoo browser denial"],
            ["2.12D-03", "Public Jump Host \u2014 browser comparison"],
            ["2.12E-03", "Combined HTTP and HTTPS firewall log correlation"],
            ["2.12F-01", "TestVM HTTPS and TLS verification"],
            ["2.12F-01B", "HTTPS response headers (supporting evidence)"],
            ["2.12F-02", "Browser secure connection"],
            ["2.12F-03A", "Browser certificate trust"],
            ["2.12F-03B", "Certificate issuer and validity details"],
            ["2.12F-03", "Supporting Bing certificate and connection output"],
          ].map(([id, title], i) => (
            <figure
              key={id}
              className="break-inside-avoid rounded-xl border border-slate-200 p-3"
            >
              {webEvidenceFiles[id] ? (
                <img
                  src={`${basePath}/evidence/task-3/phase-2/checkpoint-2-12/${encodeURIComponent(webEvidenceFiles[id])}`}
                  alt={title}
                  className="h-auto w-full rounded"
                />
              ) : (
                <p className="p-3 text-sm text-amber-800">
                  Evidence file not found: {id}
                </p>
              )}
              <figcaption className="mt-2 text-sm text-slate-600">
                <strong>
                  Figure 7.{i + 37} — {title}
                </strong>
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>Result and interpretation:</strong> The private TestVM
          successfully accessed Bing over HTTPS while Google and Yahoo were
          denied in the firewall logs. The public Jump Host browser comparison
          provides supporting evidence of the separate outbound path. The Bing
          curl test returned HTTP 200, remote port 443 and SSL verification
          result 0. Edge reported a secure connection and a valid certificate.
          The certificate viewer showed common name r.bing.com, Microsoft
          Corporation, issuer Microsoft TLS G2 ECC CA OCSP 06, and validity from
          30 November 2026 to 16 June 2027.
        </p>
        <p>
          <strong>Security interpretation:</strong> Firewall application rules
          restrict permitted destinations; TLS protects permitted communication
          in transit and authenticates the server. These are complementary
          controls, not evidence that Azure Firewall itself encrypts traffic.
        </p>
        <p>
          <strong>Limitations:</strong> The tests establish behaviour for the
          sampled destinations and source VM, not every possible website or
          client. The negotiated TLS version, cipher suite and certificate
          Subject Alternative Names were not established by the captured
          evidence. The earlier blueprint proposed HTTP and HTTPS; the observed
          final behaviour permits Bing over HTTPS only. Any requirement for
          plain HTTP access must be assessed separately.
        </p>
        <p className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <strong>Checkpoint 2.12 complete:</strong> Browser comparison, HTTP
          denial, HTTPS filtering, firewall correlation and
          encryption-in-transit evidence recorded.
        </p>
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm">
          <strong>Remaining work:</strong> Review outstanding rubric
          requirements, consolidate security evaluation and references, and
          complete cost-protection cleanup after evidence capture.
        </div>
      </section>
      {pending.map(([id, num, title, description]) => (
        <section
          key={id}
          id={id}
          className="scroll-mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-7 print:hidden"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            {num} · Planned
          </p>
          <h2 className="mt-2 text-2xl font-bold">{title}</h2>
          <p className="mt-3">{description}</p>
        </section>
      ))}
      <footer className="border-t pt-4 text-sm text-slate-500">
        Task 3 V3 · Phase 1 complete · Checkpoint 2.12 web filtering and HTTPS
        encryption validated · Security evaluation and cleanup pending
      </footer>
    </main>
  );
}
