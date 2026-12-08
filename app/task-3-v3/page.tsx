import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Task 3 V3 | Azure Firewall & Network Security",
};
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : "");
const evidencePath = `${basePath}/evidence/task-3/phase-1/checkpoint-1-01`;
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
    "network",
    "05",
    "Network foundation & access control",
    "Create the resource group, VNet, subnets, NSGs and two Windows VMs. Verify private addressing and controlled administrative access.",
  ],
  [
    "firewall",
    "06",
    "Firewall & routing",
    "Associate the route table with PrivateSN only, verify DNS resolvers, and configure firewall rules and diagnostic logging.",
  ],
  [
    "testing",
    "07",
    "Functional testing",
    "Demonstrate permitted and denied web and DNS traffic, controlled RDP access, effective routes and matching firewall logs.",
  ],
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
            ["Status", "Ready for deployment"],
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
          <strong>Phase 1 complete — ready to begin Phase 2.</strong> Next:
          create the dedicated resource group and network foundation. Confirm
          resource group name availability at creation.
        </p>
        <p className="text-sm text-slate-600">
          VM capacity, final charges, V3 disk encryption, connectivity and
          firewall effectiveness remain subject to deployment and testing.
          Existing monitoring resources may still incur charges. Redact account
          identifiers in screenshots before publishing.
        </p>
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
        Task 3 V3 · Phase 1 complete · Deployment pending
      </footer>
    </main>
  );
}
