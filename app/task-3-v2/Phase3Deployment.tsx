import EvidenceCard from "./EvidenceCard";

const checkpoints = [
  ["3.01A", "Existing resource inventory and protection", "Verified"],
  ["3.01B", "Subscription and expenditure verification", "Reviewed"],
  ["3.01C", "Region, VM availability and quota", "Reviewed"],
  ["3.01D", "Resource group creation and governance", "Verified"],
  ["3.01E", "Route table preparation (UDR verified in 3.08)", "Verified"],
  ["3.01F", "DNS and FQDN configuration", "Pending"],
  ["3.01G", "Deployment readiness approval", "Pending"],
];

export default function Phase3Deployment() {
  const completed = checkpoints.filter(
    ([, , status]) => status === "Verified" || status === "Reviewed",
  ).length;
  return (
    <section className="min-w-0 max-w-full [overflow-wrap:anywhere]">
      <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
        Phase 3 — Practical Deployment
      </p>
      <h2 className="mt-3 text-2xl font-bold">
        3.01 — Pre-deployment verification
      </h2>
      <div className="mt-5 rounded-xl border border-slate-200 p-4 sm:p-6 print:break-inside-avoid">
        <p className="text-sm font-semibold">
          {completed} of {checkpoints.length} checkpoints reviewed or verified
        </p>
        <div
          role="progressbar"
          aria-label="Pre-deployment verification"
          aria-valuenow={completed}
          aria-valuemin={0}
          aria-valuemax={checkpoints.length}
          className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"
        >
          <div
            className="h-full rounded-full bg-green-600"
            style={{ width: `${(completed / checkpoints.length) * 100}%` }}
          />
        </div>
        <ul className="mt-4 space-y-3 text-sm">
          {checkpoints.map(([id, title, status]) => (
            <li key={id} className="flex flex-wrap justify-between gap-2">
              <span>
                {id} — {title}
              </span>
              <span
                className={
                  status === "Verified" || status === "Reviewed"
                    ? "font-semibold text-green-700"
                    : "text-slate-600"
                }
              >
                {status}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <EvidenceCard
        figure="P3.01A"
        title="3.01A — Existing resource inventory and protection"
        image="/images/task-3-v2/evidence/phase-3/checkpoint-3-01/P3.01A-Existing-Resource-Inventory.png"
        alt="Azure Resource Manager showing eight existing resources in Azure subscription 1"
        caption="Pre-deployment inventory, 3 December 2026: five Kirap Pairap resources and three default Azure resources. Screenshot cropped and directory identifier redacted for privacy."
        purpose="Establish the deployment baseline and protect existing production resources."
        action="Inspect Azure Resource Manager — All resources, with the selected subscription and no resource group, type or location restrictions."
        result="Eight resources were visible: five in rg-kirap-pairap, two Log Analytics workspaces and one Network Watcher. No previous Task 3 virtual machines, firewall or network infrastructure appeared in the inventory. No resources were changed."
        significance="The inventory supports separation of assessment and production infrastructure. Empty resource groups and ongoing charges require separate verification. All existing resources are retained at this stage."
      />
      <section className="mt-10 border-t border-slate-200 pt-6 print:break-inside-avoid print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.01B — Subscription and expenditure verification
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Establish subscription readiness and a
            cost-effective deployment baseline.
          </p>
          <p>
            <strong>Action:</strong> Inspect subscription Overview and November
            and December Cost Analysis without modifying resources or budgets.
          </p>
          <p>
            <strong>Result:</strong> Active subscription, Owner access, Azure
            Plan and NZD cost reporting. November actual expenditure was
            NZ$119.76, including NZ$79.53 for Azure Firewall (66.4%). Kirap
            Pairap cost less than NZ$0.01. December forecast was NZ$109.50
            against a displayed NZ$20 monthly budget.
          </p>
          <p>
            <strong>Interpretation:</strong> Minimise firewall runtime and
            deploy chargeable resources only after routing and DNS are resolved.
            Preserve Kirap Pairap and its existing budget. December actual
            costs, budget scope and payment arrangement remain unverified;
            forecasts are not confirmed charges.
          </p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 print:grid-cols-3 print:gap-2">
          {[
            [
              "P3.01B.1",
              "P3.01B-1-Subscription-Overview.png",
              "Active subscription and Owner access.",
            ],
            [
              "P3.01B.2",
              "P3.01B-2-Cost-Analysis.png",
              "December forecast and NZD reporting.",
            ],
            [
              "P3.01B.3",
              "P3.01B-3-Daily-Expenditure.png",
              "November actual costs and service breakdown.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-01/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img src={src} alt={caption} className="w-full" />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:break-inside-avoid print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.01C — Compute quota and VM selection
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Establish regional compute readiness and
            select cost-effective VM candidates for secure administrative access
            and private subnet testing.
          </p>
          <p>
            <strong>Action:</strong> Inspect Australia East regional and
            VM-family quotas and compare Windows Server 2022 x64 VM sizes and
            portal cost estimates without deploying resources.
          </p>
          <p>
            <strong>Result:</strong> Regional quota was 0 of 12 vCPUs used;
            Basv2 quota was 0 of 2. The proposed Jump Host and TestVM require
            four vCPUs across separate VM families. A quota-adjustment
            permission warning was displayed; no quota changes were made.
          </p>
          <p>
            <strong>Interpretation:</strong> Separate VM families avoid
            exceeding the observed Basv2 quota. The combined monthly estimate is
            US$182.28 (approximately US$1.50 for six hours using a 730-hour
            month), excluding additional infrastructure charges. Actual SKU
            capacity and deployment validation remain pending.
          </p>
        </div>
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2">Resource</th>
                <th className="p-2">VM size</th>
                <th className="p-2">vCPU / RAM</th>
                <th className="p-2">USD/month</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200">
                <td className="p-2">Jump Host</td>
                <td className="p-2">Standard_B2als_v2</td>
                <td className="p-2">2 / 4 GiB</td>
                <td className="p-2">$41.39</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">TestVM</td>
                <td className="p-2">Standard_D2als_v6</td>
                <td className="p-2">2 / 4 GiB</td>
                <td className="p-2">$140.89</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          {[
            [
              "P3.01C.1",
              "P3.01C-1-Compute-Quota.png",
              "Australia East regional quota: 0 of 12 vCPUs used.",
            ],
            [
              "P3.01C.2",
              "P3.01C-2-VM-Family-Quota.png",
              "Basv2 family quota: 0 of 2 vCPUs used.",
            ],
            [
              "P3.01C.3a",
              "P3.01C-3-D-Series-Quota.png",
              "D-series family quota review in Australia East.",
            ],
            [
              "P3.01C.3b",
              "P3.01C.3-vm-size-comparison.png",
              "VM size and estimated cost comparison.",
            ],
            [
              "P3.01C.4",
              "P3.01C.4-vm-configuration-cost.png",
              "Jump Host candidate: B2als_v2, US$41.39/month.",
            ],
            [
              "P3.01C.5",
              "P3.01C.5-d-series-size-comparison.png",
              "D-series VM size and estimated cost comparison.",
            ],
            [
              "P3.01C.6",
              "P3.01C.6-testvm-size-verification.png",
              "TestVM candidate: D2als_v6, US$140.89/month.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-01/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img
                    src={src}
                    alt={caption}
                    className="aspect-video w-full object-contain"
                  />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.01D — Resource group creation and governance
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Establish a dedicated administrative
            boundary for Task 3 V2 infrastructure, supporting resource
            governance, cost management and lifecycle control.
          </p>
          <p>
            <strong>Action:</strong> Create the resource group in Australia East
            and apply eight governance tags. Review subscription-level tags and
            remove six assessment-specific tags that were mistakenly applied at
            subscription scope.
          </p>
          <p>
            <strong>Result:</strong> Resource group 270907283-rg-task3-v2 was
            successfully created and eight tags were verified at resource group
            scope. The subscription-level correction retained CostCentre and
            ManagedBy; their suitability for the shared subscription remains
            subject to review.
          </p>
          <p>
            <strong>Interpretation:</strong> The dedicated resource group
            separates the assessment infrastructure's administrative lifecycle
            from Kirap Pairap. Consistent tagging supports classification, cost
            attribution and controlled decommissioning. Tags do not
            automatically inherit from resource groups to resources. Network
            isolation will be implemented separately using virtual networks,
            subnets, NSGs and Azure Firewall.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:break-inside-avoid">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2">Tag</th>
                <th className="p-2">Resource group value</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Project", "Azure-Cloud-Assessment"],
                ["Task", "Task-3-V2"],
                ["StudentID", "Redacted for privacy"],
                ["Environment", "Assessment"],
                ["Purpose", "Network-Security"],
                ["CostCentre", "Education"],
                ["ManagedBy", "Azure-Portal"],
                ["Lifecycle", "Temporary"],
              ].map(([name, value]) => (
                <tr key={name} className="border-t border-slate-200">
                  <td className="p-2">{name}</td>
                  <td className="p-2">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          {[
            [
              "P3.01D.3",
              "P3.01D-3-Resource-Group-Created.png",
              "Successful creation of the dedicated resource group in Australia East.",
            ],
            [
              "P3.01D.2B",
              "P3.01D-2B-Resource-Group-Tags.png",
              "Eight governance tags verified at resource group scope.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-01/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img
                    src={src}
                    alt={caption}
                    className="aspect-video w-full object-contain"
                  />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.01E — Route table creation and routing preparation
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Establish a dedicated route table to
            support controlled traffic routing through Azure Firewall.
          </p>
          <p>
            <strong>Action:</strong> Create the route table within the Task 3 V2
            resource group in Australia East and apply the Environment:
            Assessment tag.
          </p>
          <p>
            <strong>Result:</strong> Deployment succeeded. The route table has
            no custom routes or subnet associations at this stage. Peering
            routes are enabled.
          </p>
          <p>
            <strong>Interpretation:</strong> The routing foundation is
            established. User-defined routes and subnet associations remain
            pending until the network infrastructure and firewall private IP
            address are available.
          </p>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          {[
            [
              "P3.01E.1",
              "P3.01E-Route-Table-Deployment.png",
              "Successful route table deployment in Australia East; custom routes and subnet associations pending.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-01/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img
                    src={src}
                    alt={caption}
                    className="aspect-video w-full object-contain"
                  />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.03 — Virtual network and subnet deployment <span className="text-xs font-normal text-slate-600">(Microsoft, n.d.-i)</span>
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Establish the network foundation for
            administrative access, private workload testing and centralised
            firewall inspection.
          </p>
          <p>
            <strong>Action:</strong> Create 270907283-vnet-task3-v2 in Australia
            East with address space 10.0.0.0/24, three /26 subnets and the
            Environment: Assessment tag.
          </p>
          <p>
            <strong>Result:</strong> Deployment succeeded. All three subnets
            were verified, each with 59 available IP addresses. Azure-provided
            DNS is configured. No subnet-level NSGs or route table associations
            were shown at verification.
          </p>
          <p>
            <strong>Interpretation:</strong> The non-overlapping subnets provide
            a foundation for network segmentation. The PrivateSN and
            AzureFirewallSubnet allocations are reversed relative to the earlier
            design; subsequent firewall rules, routes and diagrams must use the
            deployed addresses below. The /26 firewall subnet meets the minimum
            size requirement. Security enforcement and connectivity testing
            remain pending. Any rubric-specific address requirements must still
            be confirmed.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:break-inside-avoid">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2">Subnet</th>
                <th className="p-2">CIDR</th>
                <th className="p-2">Purpose</th>
                <th className="p-2">Available IPs</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["PublicSN", "10.0.0.0/26", "Jump Host", "59"],
                ["AzureFirewallSubnet", "10.0.0.64/26", "Azure Firewall", "59"],
                ["PrivateSN", "10.0.0.128/26", "TestVM", "59"],
                ["Unallocated", "10.0.0.192/26", "Future expansion", "—"],
              ].map(([name, cidr, purpose, available]) => (
                <tr key={name} className="border-t border-slate-200">
                  <td className="p-2">{name}</td>
                  <td className="p-2">{cidr}</td>
                  <td className="p-2">{purpose}</td>
                  <td className="p-2">{available}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          {[
            [
              "P3.03.1",
              "P3.03-1-VNet-Deployment.png",
              "Successful virtual network deployment in Australia East with 10.0.0.0/24 address space.",
            ],
            [
              "P3.03.2",
              "P3.03-2-Subnet-Verification.png",
              "Three deployed /26 subnets verified; NSG and route table associations pending.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-03/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img
                    src={src}
                    alt={caption}
                    className="aspect-video w-full object-contain"
                  />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.04 — Network security groups and subnet associations <span className="text-xs font-normal text-slate-600">(Microsoft, n.d.-c)</span>
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Restrict administrative RDP access at the
            subnet level.
          </p>
          <p>
            <strong>Action:</strong> Create 270907283-nsg-public-v2 and
            270907283-nsg-private-v2, configure TCP 3389 allow and deny rules,
            and associate each NSG with its respective subnet.
          </p>
          <p>
            <strong>Result:</strong> Both NSGs and their custom rules were
            created. PublicSN and PrivateSN associations were verified.
            AzureFirewallSubnet has no NSG association.
          </p>
          <p>
            <strong>Interpretation:</strong> Priority 100 permits the intended
            RDP source before priority 110 denies other TCP RDP traffic. The
            private rule permits the entire PublicSN, not exclusively the Jump
            Host. Default rules still permit other virtual network traffic.
            Effective rules and connectivity remain to be tested.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:break-inside-avoid">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                {["NSG", "Priority", "Source", "Destination", "Action"].map(
                  (h) => (
                    <th key={h} className="p-2">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Public",
                  "100",
                  "Administrator IP",
                  "10.0.0.0/26",
                  "Allow TCP 3389",
                ],
                ["Public", "110", "Any", "10.0.0.0/26", "Deny TCP 3389"],
                [
                  "Private",
                  "100",
                  "10.0.0.0/26",
                  "10.0.0.128/26",
                  "Allow TCP 3389",
                ],
                ["Private", "110", "Any", "10.0.0.128/26", "Deny TCP 3389"],
              ].map((cells, i) => (
                <tr key={i} className="border-t border-slate-200">
                  {cells.map((cell, k) => (
                    <td key={k} className="p-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          {[
            [
              "P3.04.1",
              "P3.04.1-Public-NSG-Inbound-Rules.png",
              "Public NSG custom inbound RDP rules.",
            ],
            [
              "P3.04.2",
              "P3.04.2-Private-NSG-Inbound-Rules.png",
              "Private NSG custom inbound RDP rules.",
            ],
            [
              "P3.04.3",
              "P3.04.3-NSG-Subnet-Associations.png",
              "Both workload subnet NSG associations verified.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-04/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img
                    src={src}
                    alt={caption}
                    className="aspect-video w-full object-contain"
                  />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.05 — Jump Host virtual machine deployment
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Deploy a controlled administrative access
            point in PublicSN.
          </p>
          <p>
            <strong>Action:</strong> Deploy Windows Server 2022 Datacenter Azure
            Edition in Australia East using Standard SSD storage, the existing
            PublicSN NSG, managed boot diagnostics and the Environment:
            Assessment tag. Configure auto-shutdown for 1:00 AM
            Auckland/Wellington time.
          </p>
          <p>
            <strong>Result:</strong> Deployment succeeded on 6 December 2026 (NZ
            local time). The VM is running, the agent is Ready, and private IP
            10.0.0.4 and a public IP are assigned.
          </p>
          <p>
            <strong>Interpretation:</strong> The deployed Standard_D2als_v7
            differs from the earlier B2als_v2 candidate. The portal quoted
            US$0.193/hour for compute and US$157.60/month including estimated
            disk and public IP costs. Deallocation stops compute billing, but
            retained disks and public IP can still incur charges.
            Post-deployment checks confirmed the subnet NSG configuration,
            enabled auto-shutdown and successful RDP access. Unauthorised RDP
            rejection and firewall inspection remain to be tested.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:break-inside-avoid">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                {["Configuration", "Actual / selected value"].map((h) => (
                  <th key={h} className="p-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["VM name", "270907283-jumphost-v2"],
                ["Resource group", "270907283-rg-task3-v2"],
                ["Region", "Australia East"],
                ["VM size", "Standard_D2als_v7 — 2 vCPU / 4 GiB"],
                ["OS", "Windows Server 2022 Datacenter Azure Edition"],
                ["Subnet", "PublicSN — 10.0.0.0/26"],
                ["Private IP", "10.0.0.4"],
                ["Public IP", "Assigned (see portal evidence)"],
                ["OS disk", "Standard SSD, image default 127 GiB"],
                ["Status / agent", "Running / Ready"],
                [
                  "Auto-shutdown",
                  "1:00 AM Auckland/Wellington time (enabled; schedule verified)",
                ],
                ["Tag", "Environment: Assessment"],
                ["Guest hostname", "270907283-jumph"],
                ["Guest account", "azureuser"],
                ["Subnet mask", "255.255.255.192 (/26)"],
                ["Default gateway", "10.0.0.1"],
                ["RDP connectivity", "Successful"],
              ].map((cells, i) => (
                <tr key={i} className="border-t border-slate-200">
                  {cells.map((cell, k) => (
                    <td key={k} className="p-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <h4 className="font-bold text-slate-800">
            Post-deployment verification
          </h4>
          <p>
            <strong>Purpose:</strong> Validate administrative access, subnet
            security and guest network configuration.
          </p>
          <p>
            <strong>Action:</strong> Inspect Network settings and Auto-shutdown,
            connect via RDP from the authorised workstation, and execute the
            following command inside the Jump Host.
          </p>
          <pre className="whitespace-pre-wrap rounded-lg bg-slate-100 p-3 font-mono text-xs">
            hostname &amp; whoami &amp; ipconfig
          </pre>
          <p>
            <strong>Result:</strong> PublicSN uses 270907283-nsg-public-v2.
            Priority 100 allows TCP 3389 from the administrator IP and priority
            110 denies other TCP 3389 sources. Auto-shutdown is enabled at 1:00
            AM with email notification. RDP authentication succeeded and guest
            output confirmed hostname 270907283-jumph, account azureuser, IPv4
            10.0.0.4, subnet mask 255.255.255.192 and gateway 10.0.0.1.
          </p>
          <p>
            <strong>Interpretation:</strong> Guest configuration matches the
            deployed PublicSN. Successful RDP validates the permitted access
            path, but does not independently prove rejection of unauthorised
            sources. The shutdown schedule is verified, not its execution.
            Private VM access and firewall routing remain pending.
          </p>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          {[
            [
              "P3.05.1",
              "P3.05.1-jumphost-deployment.png",
              "Successful Jump Host deployment.",
            ],
            [
              "P3.05.2",
              "P3.05.2-jumphost-overview.png",
              "Running Jump Host, assigned IP addresses and PublicSN placement.",
            ],
            [
              "P3.05.3",
              "P3.05.3-jumphost-network-security.png",
              "PublicSN NSG association and custom inbound RDP rules.",
            ],
            [
              "P3.05.4",
              "P3.05.4-jumphost-auto-shutdown.png",
              "Enabled auto-shutdown schedule and notification configuration.",
            ],
            [
              "P3.05.5",
              "P3.05.5-jumphost-rdp-success.png",
              "Successful remote desktop session displaying Windows Server Manager.",
            ],
            [
              "P3.05.6",
              "P3.05.6-jumphost-guest-validation.png",
              "Guest hostname, authenticated account, private IPv4, subnet mask and default gateway.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-05/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img
                    src={src}
                    alt={caption}
                    className="aspect-video w-full object-contain"
                  />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.06 — Private TestVM deployment and connectivity validation
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Deploy a private workload without a public
            IP and validate administrative access through the Jump Host.
          </p>
          <p>
            <strong>Action:</strong> Deploy Windows Server 2022 Datacenter Azure
            Edition in PrivateSN using the existing subnet NSG, Standard SSD
            storage, managed boot diagnostics and scheduled auto-shutdown.
          </p>
          <p>
            <strong>Result:</strong> Deployment succeeded on 6 December 2026.
            The VM was Running with agent Ready, private IP 10.0.0.132 and no
            public IP. The selected Standard_B2als_v2 differs from the earlier
            D-series candidate.
          </p>
          <p>
            <strong>Interpretation:</strong> The portal quoted US$0.0567/hour
            for compute and US$54.45/month including estimated disk costs. These
            are estimates, not actual charges. Deallocation stops compute
            billing; retained disks may still incur charges.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:break-inside-avoid">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2">Configuration</th>
                <th className="p-2">Actual / selected value</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["VM name", "270907283-testvm-v2"],
                ["Resource group", "270907283-rg-task3-v2"],
                ["Region", "Australia East"],
                ["VM size", "Standard_B2als_v2 — 2 vCPU / 4 GiB"],
                ["OS", "Windows Server 2022 Datacenter Azure Edition"],
                ["Subnet", "PrivateSN — 10.0.0.128/26"],
                ["Private IP", "10.0.0.132"],
                ["Public IP", "None"],
                ["NSG", "270907283-nsg-private-v2 (subnet level)"],
                ["Status / agent", "Running / Ready"],
                [
                  "Auto-shutdown",
                  "1:00 AM Auckland/Wellington time; email notification enabled",
                ],
                ["Tag", "Environment: Assessment"],
                ["Guest hostname", "270907283-testv"],
                ["Guest account", "azureuser"],
                ["Subnet mask", "255.255.255.192 (/26)"],
                ["Default gateway", "10.0.0.129"],
                ["Nested RDP", "Successful"],
              ].map(([name, value]) => (
                <tr key={name} className="border-t border-slate-200">
                  <td className="p-2">{name}</td>
                  <td className="p-2">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <h4 className="font-bold text-slate-800">
            Post-deployment connectivity validation
          </h4>
          <p>
            <strong>Purpose:</strong> Verify TCP 3389 reachability and
            authenticated access from the Jump Host to the private TestVM.
          </p>
          <p>
            <strong>Action:</strong> Execute the following in PowerShell inside
            the Jump Host, then initiate a nested RDP session.
          </p>
          <pre className="whitespace-pre-wrap rounded-lg bg-slate-100 p-3 font-mono text-xs">{`Test-NetConnection -ComputerName 10.0.0.132 -Port 3389
mstsc /v:10.0.0.132`}</pre>
          <p>
            <strong>Result:</strong> SourceAddress: 10.0.0.4; RemoteAddress:
            10.0.0.132; RemotePort: 3389; TcpTestSucceeded: True. Nested RDP
            authentication succeeded. Inside TestVM, execute the following in
            Command Prompt:
          </p>
          <pre className="whitespace-pre-wrap rounded-lg bg-slate-100 p-3 font-mono text-xs">
            hostname &amp; whoami &amp; ipconfig
          </pre>
          <p>
            Guest output confirmed hostname 270907283-testv, authenticated
            account azureuser, IPv4 10.0.0.132, subnet mask 255.255.255.192 and
            gateway 10.0.0.129.
          </p>
          <p>
            <strong>Security interpretation:</strong> Priority 100 allows TCP
            3389 from PublicSN (10.0.0.0/26) and priority 110 denies other TCP
            3389 sources. The rule permits the entire PublicSN, not exclusively
            the Jump Host. Successful connectivity validates the intended access
            path but does not independently demonstrate rejection of
            unauthorised traffic or Azure Firewall enforcement. Auto-shutdown
            configuration is verified, not its execution.
          </p>
          <p className="font-semibold text-green-700">
            Checkpoint status: Technical implementation and positive
            connectivity validation completed.
          </p>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          {[
            [
              "P3.06.1",
              "p3-06-1-testvm-deployment.png",
              "Successful private TestVM deployment in Azure.",
            ],
            [
              "P3.06.2",
              "p3-06-2-testvm-overview.png",
              "Running TestVM, agent Ready, PrivateSN placement and no public IP.",
            ],
            [
              "P3.06.3",
              "p3-06-3-testvm-network-security.png",
              "PrivateSN NSG association and custom inbound RDP rules.",
            ],
            [
              "P3.06.4",
              "p3-06-4-testvm-auto-shutdown.png",
              "Enabled auto-shutdown schedule and notification configuration.",
            ],
            [
              "P3.06.5",
              "p3-06-5-internal-rdp-connectivity.png",
              "Successful TCP 3389 test from Jump Host to private TestVM.",
            ],
            [
              "P3.06.6",
              "p3-06-6-testvm-guest-verification.png",
              "Successful nested RDP connection, private guest identity and network configuration.",
            ],
          ].map(([figure, file, caption]) => {
            const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-06/${file}`;
            return (
              <figure
                key={figure}
                className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
              >
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Figure ${figure} at full size`}
                >
                  <img
                    src={src}
                    alt={caption}
                    className="aspect-video w-full object-contain"
                  />
                </a>
                <figcaption className="p-2 text-xs text-slate-600">
                  <strong>Figure {figure}</strong> — {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">3.07 — Azure Firewall deployment <span className="text-xs font-normal text-slate-600">(Microsoft, n.d.-a)</span></h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Establish centralised outbound traffic
            inspection for the private workload.
          </p>
          <p>
            <strong>Action:</strong> Deploy Azure Firewall Standard with
            Standard Firewall Policy, zone-redundant public IP and the existing
            virtual network. Leave NAT gateway disabled.
          </p>
          <p>
            <strong>Result:</strong> Provisioning succeeded on 6 December 2026.
            Firewall private IP 10.0.0.68 was assigned. The policy was attached;
            no DNAT, network or application rules were configured at deployment.
          </p>
          <p>
            <strong>Interpretation:</strong> The firewall is deployed but
            permitted traffic and policy enforcement remain untested. NAT
            gateway is not required for this design. Firewall runtime incurs
            charges.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:break-inside-avoid">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2">Configuration</th>
                <th className="p-2">Verified value</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200">
                <td className="p-2">Firewall</td>
                <td className="p-2">270907283-fw-v2</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Policy</td>
                <td className="p-2">270907283-fw-policy-v2</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Public IP resource</td>
                <td className="p-2">270907283-fw-pip-v2</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Subnet</td>
                <td className="p-2">AzureFirewallSubnet — 10.0.0.64/26</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Private IP</td>
                <td className="p-2">10.0.0.68</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">SKU</td>
                <td className="p-2">Standard</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">NAT gateway</td>
                <td className="p-2">Disabled</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid">
            <a
              href={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-07/p3-07-4-firewall-overview.png`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-07/p3-07-4-firewall-overview.png`}
                alt="Successful deployment and assigned private IP."
                className="aspect-video w-full object-contain"
              />
            </a>
            <figcaption className="p-2 text-xs text-slate-600">
              <strong>Figure P3.07.4</strong> — Successful deployment and
              assigned private IP.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6 print:mt-4 print:pt-3">
        <h3 className="text-xl font-bold">
          3.08 — User-defined routing and effective route validation <span className="text-xs font-normal text-slate-600">(Microsoft, n.d.-e)</span>
        </h3>
        <div className="mt-4 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
          <p>
            <strong>Purpose:</strong> Direct private workload default outbound
            traffic to Azure Firewall.
          </p>
          <p>
            <strong>Action:</strong> Reuse the existing route table, add
            Default-To-Firewall with destination 0.0.0.0/0 and virtual appliance
            next hop 10.0.0.68, associate PrivateSN, and inspect TestVM NIC
            effective routes.
          </p>
          <p>
            <strong>Result:</strong> PrivateSN association was confirmed. The
            user route is Active, the default Internet route is Invalid, and the
            virtual network route remains Active.
          </p>
          <p>
            <strong>Interpretation:</strong> Longest prefix match preserves
            internal VNet routing. PublicSN is not associated with this route
            table in the observed configuration, avoiding a forced return path
            through the firewall for public-IP RDP. Effective routes verify
            routing configuration, not actual packet forwarding or firewall
            enforcement.
          </p>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:break-inside-avoid">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50">
              <tr>
                <th className="p-2">Configuration</th>
                <th className="p-2">Verified value</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-200">
                <td className="p-2">Route table</td>
                <td className="p-2">270907283-rt-task3-v2</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Route name</td>
                <td className="p-2">Default-To-Firewall</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Destination</td>
                <td className="p-2">0.0.0.0/0</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Next hop</td>
                <td className="p-2">Virtual appliance — 10.0.0.68</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Associated subnet</td>
                <td className="p-2">PrivateSN — 10.0.0.128/26</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">TestVM NIC</td>
                <td className="p-2">270907283-testvm-v2929</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Effective user route</td>
                <td className="p-2">Active</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">Default Internet route</td>
                <td className="p-2">Invalid</td>
              </tr>
              <tr className="border-t border-slate-200">
                <td className="p-2">VNet route</td>
                <td className="p-2">Active — 10.0.0.0/24</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
          <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid">
            <a
              href={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-1-route-table-overview.png`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-1-route-table-overview.png`}
                alt="Existing route table before configuration."
                className="aspect-video w-full object-contain"
              />
            </a>
            <figcaption className="p-2 text-xs text-slate-600">
              <strong>Figure P3.08.1</strong> — Existing route table before
              configuration.
            </figcaption>
          </figure>
          <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid">
            <a
              href={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-2-add-default-route.png`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-2-add-default-route.png`}
                alt="Default route configuration."
                className="aspect-video w-full object-contain"
              />
            </a>
            <figcaption className="p-2 text-xs text-slate-600">
              <strong>Figure P3.08.2</strong> — Default route configuration.
            </figcaption>
          </figure>
          <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid">
            <a
              href={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-3-default-route-created.png`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-3-default-route-created.png`}
                alt="Saved route pointing to firewall private IP."
                className="aspect-video w-full object-contain"
              />
            </a>
            <figcaption className="p-2 text-xs text-slate-600">
              <strong>Figure P3.08.3</strong> — Saved route pointing to firewall
              private IP.
            </figcaption>
          </figure>
          <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid">
            <a
              href={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-4-associate-private-subnet.png`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-4-associate-private-subnet.png`}
                alt="PrivateSN selected for association."
                className="aspect-video w-full object-contain"
              />
            </a>
            <figcaption className="p-2 text-xs text-slate-600">
              <strong>Figure P3.08.4</strong> — PrivateSN selected for
              association.
            </figcaption>
          </figure>
          <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid">
            <a
              href={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-5-private-subnet-associated.png`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-5-private-subnet-associated.png`}
                alt="PrivateSN association confirmed."
                className="aspect-video w-full object-contain"
              />
            </a>
            <figcaption className="p-2 text-xs text-slate-600">
              <strong>Figure P3.08.5</strong> — PrivateSN association confirmed.
            </figcaption>
          </figure>
          <figure className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid">
            <a
              href={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-6-effective-route-validation.png`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-08/p3-08-6-effective-route-validation.png`}
                alt="TestVM effective routes confirm active UDR and overridden Internet route."
                className="aspect-video w-full object-contain"
              />
            </a>
            <figcaption className="p-2 text-xs text-slate-600">
              <strong>Figure P3.08.6</strong> — TestVM effective routes confirm
              active UDR and overridden Internet route.
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="mt-10 border-t border-slate-200 pt-6">
        <h3 className="text-xl font-bold">
          3.09 — Firewall policy, rules and diagnostic validation <span className="text-xs font-normal text-slate-600">(Microsoft, n.d.-a, n.d.-b, n.d.-f)</span>
        </h3>
        <p className="mt-3 text-sm text-slate-600">
          Validation performed on 6 December 2026 using private TestVM
          10.0.0.132 and Azure Firewall 270907283-fw-v2 (10.0.0.68).
        </p>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09A — Firewall policy baseline
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Establish the initial policy state.
            </p>
            <p>
              <strong>Action:</strong> Inspect the attached firewall policy and
              rule collections.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> The screenshots document
              the policy baseline before rule configuration.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09A.1",
                "p3-09-1-firewall-policy-overview.png",
                "Firewall policy overview",
              ],
              [
                "P3.09A.2",
                "p3-09-2-empty-rule-collections.png",
                "Empty rule collections",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09B — Application rule configuration
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Permit approved HTTPS access.
            </p>
            <p>
              <strong>Action:</strong> Configure and save the application rule
              collection for Bing.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> The later application
              logs identify Allow-Bing as the matching rule.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09B.1",
                "p3-09-3-application-rule-configuration.png",
                "Application rule configuration",
              ],
              [
                "P3.09B.2",
                "p3-09-4-application-rule-collection-created.png",
                "Application rule collection created",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09C — DNS configuration and resolution
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Ensure name resolution is available for
              application testing.
            </p>
            <p>
              <strong>Action:</strong> Review firewall policy DNS settings and
              test resolution from TestVM.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> DNS resolution is
              distinct from permission to access a website.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09C.1",
                "p3-09-5-firewall-policy-dns-configuration.png",
                "Firewall policy dns configuration",
              ],
              [
                "P3.09C.2",
                "p3-09-6-testvm-dns-resolution.png",
                "Testvm dns resolution",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09D — HTTPS command-line validation
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Compare approved and unapproved web
              access.
            </p>
            <p>
              <strong>Action:</strong> Run HTTPS requests from the private
              Windows VM.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> Bing succeeds while the
              unapproved request fails; firewall logs below establish the policy
              decision.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09D.1",
                "p3-09-7-testvm-allowed-https-traffic.png",
                "Testvm allowed https traffic",
              ],
              [
                "P3.09D.2",
                "p3-09-8-testvm-denied-https-traffic.png",
                "Testvm denied https traffic",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09E — Browser and workload identity validation
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Verify the user-facing outcome and
              source workload.
            </p>
            <p>
              <strong>Action:</strong> Open Bing and Google in the private VM
              and inspect guest identity.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> Bing loads; Google fails
              to load. The guest evidence identifies TestVM.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09E.1",
                "p3-09-11-testvm-identity-verification.png",
                "Testvm identity verification",
              ],
              [
                "P3.09E.2",
                "p3-09-12-browser-denied-google-verified.png",
                "Browser denied google verified",
              ],
              [
                "P3.09E.3",
                "p3-09-9-browser-allowed-bing.png",
                "Browser allowed bing",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09F — Network rule configuration
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Restrict external DNS to an approved
              resolver.
            </p>
            <p>
              <strong>Action:</strong> Configure the network rule for external
              DNS and inspect the saved collection.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> The intended destination
              is 8.8.8.8 on port 53; subsequent logs verify TCP and UDP
              allowance.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09F.1",
                "p3-09-13-network-rules-before-configuration.png",
                "Network rules before configuration",
              ],
              [
                "P3.09F.2",
                "p3-09-14-network-rule-configuration.png",
                "Network rule configuration",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09G — Network rule functional validation
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Compare authorised and unauthorised DNS
              traffic.
            </p>
            <p>
              <strong>Action:</strong> Query the approved resolver 8.8.8.8 and
              unapproved resolver 1.1.1.1.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> Approved DNS resolves;
              unapproved DNS times out. Logs provide independent confirmation.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09G.1",
                "p3-09-15-network-rule-allow-deny-validation.png",
                "Network rule allow deny validation",
              ],
              [
                "P3.09G.2",
                "p3-09-15-network-rule-allow-test.png",
                "Network rule allow test",
              ],
              [
                "P3.09G.3",
                "p3-09-16-network-rule-deny-test.png",
                "Network rule deny test",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09H — Diagnostic settings
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Collect resource-specific firewall
              telemetry.
            </p>
            <p>
              <strong>Action:</strong> Configure diagnostic settings and verify
              the saved configuration.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> Application and network
              rule records subsequently become available in Log Analytics.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09H.1",
                "P3.09H.1-diagnostic-settings-configuration.png",
                "Diagnostic settings configuration",
              ],
              [
                "P3.09H.2",
                "P3.09H.2-diagnostic-settings-confirmed.png",
                "Diagnostic settings confirmed",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09I — Post-diagnostic traffic generation
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Generate fresh events for correlation.
            </p>
            <p>
              <strong>Action:</strong> Repeat approved and denied HTTPS and DNS
              tests after diagnostic settings are enabled.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> The repeated tests
              provide traffic for the subsequent KQL investigation.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09I.1",
                "P3.09I.1-allowed-https-post-diagnostics.png",
                "Allowed https post diagnostics",
              ],
              [
                "P3.09I.2",
                "P3.09I.2-denied-https-post-diagnostics.png",
                "Denied https post diagnostics",
              ],
              [
                "P3.09I.3",
                "P3.09I.3-allowed-dns-post-diagnostics.png",
                "Allowed dns post diagnostics",
              ],
              [
                "P3.09I.4",
                "P3.09I.4-denied-dns-post-diagnostics.png",
                "Denied dns post diagnostics",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <section className="mt-6 border-t border-slate-200 pt-4">
          <h4 className="font-bold text-slate-800">
            3.09J — KQL analysis and final DNS verification
          </h4>
          <div className="mt-3 space-y-2 text-sm leading-6 text-slate-600 print:text-xs print:leading-5">
            <p>
              <strong>Purpose:</strong> Confirm actual firewall enforcement for
              TestVM 10.0.0.132.
            </p>
            <p>
              <strong>Action:</strong> Query AZFWApplicationRule and
              AZFWNetworkRule; repeat DNS using ordinary and TCP-only
              resolution.
            </p>
            <p>
              <strong>Result / Interpretation:</strong> Application logs show
              one Bing Allow under Allow-Bing and two Google Deny records on
              port 443. Network logs show TCP and UDP Allow to 8.8.8.8 and UDP
              Deny to 1.1.1.1 on port 53. TCP denial to 1.1.1.1 is not
              established by the visible records.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2">
            {[
              [
                "P3.09J.1",
                "P3.09J.1-application-rule-kql-validation.png",
                "Application rule kql validation",
              ],
              [
                "P3.09J.2",
                "P3.09J.2-denied-network-rule-kql-validation.png",
                "Denied network rule kql validation",
              ],
              [
                "P3.09J.3",
                "P3.09J.3-Authorised-DNS-UDP-TCP-Success.png",
                "Authorised DNS UDP TCP Success",
              ],
              [
                "P3.09J.4",
                "P3.09J.4-Network-Rule-Allow-Deny-Logs.png",
                "Network Rule Allow Deny Logs",
              ],
            ].map(([figure, file, caption]) => {
              const src = `${process.env.NODE_ENV === "production" ? "/azure-cloud-assessment" : ""}/images/task-3-v2/evidence/phase-3/checkpoint-3-09/${file}`;
              return (
                <figure
                  key={figure}
                  className="min-w-0 overflow-hidden rounded-lg border border-slate-200 print:break-inside-avoid"
                >
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={caption}
                      className="w-full object-contain"
                    />
                  </a>
                  <figcaption className="p-2 text-xs text-slate-600">
                    <strong>Figure {figure}</strong> — {caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
        <h4 className="mt-6 font-bold">Reproducible KQL queries</h4>
        <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-slate-100 p-3 font-mono text-xs print:break-inside-avoid">{`AZFWApplicationRule
| where TimeGenerated > ago(1h)
| where SourceIp == "10.0.0.132"
| where Fqdn in~ ("www.bing.com", "www.google.com")
| project TimeGenerated, SourceIp, Fqdn, DestinationPort, Action, Rule
| order by TimeGenerated desc`}</pre>
        <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-slate-100 p-3 font-mono text-xs print:break-inside-avoid">{`AZFWNetworkRule
| where TimeGenerated > ago(2h)
| where SourceIp == "10.0.0.132"
| where DestinationIp in ("8.8.8.8", "1.1.1.1")
| where DestinationPort == 53
| project TimeGenerated, SourceIp, DestinationIp, DestinationPort, Protocol, Action, Rule
| order by TimeGenerated desc`}</pre>
        <h4 className="mt-6 font-bold">Final acceptance results</h4>
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50">
              <tr>
                {["Destination", "Protocol / port", "Expected", "Observed"].map(
                  (h) => (
                    <th key={h} className="p-2">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[
                ["www.bing.com", "HTTPS / 443", "Allow", "Allow — verified"],
                ["www.google.com", "HTTPS / 443", "Deny", "Deny — verified"],
                ["8.8.8.8", "UDP and TCP / 53", "Allow", "Allow — verified"],
                ["1.1.1.1", "UDP / 53", "Deny", "Deny — verified"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-slate-200">
                  {row.map((cell, i) => (
                    <td key={i} className="p-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          <strong>Security interpretation:</strong> The effective route and
          recorded firewall decisions demonstrate controlled outbound traffic
          for the tested destinations. The initial DNS query returned no
          records; generating fresh UDP and TCP traffic and widening the
          destination filter produced positive and negative evidence. The tests
          do not establish rejection of every possible destination or
          unauthorised RDP source.
        </p>
        <p className="mt-3 font-semibold text-green-700">
          Checkpoint 3.09 — Verified for the documented application and network
          tests.
        </p>
      </section>
      <section className="mt-8 rounded-xl border border-slate-200 p-4 print:break-inside-avoid">
        <h3 className="font-bold">
          Next — final security evaluation and evidence review
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Review rubric coverage, outstanding readiness items, limitations and
          cost-controlled decommissioning before final submission.
        </p>
      </section>
    </section>
  );
}
