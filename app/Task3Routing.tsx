import React from "react";

const base = "/images/task-3/3.6/";

function Evidence({
  number,
  title,
  file,
  purpose,
  action,
  result,
}: {
  number: string;
  title: string;
  file: string;
  purpose: string;
  action: string;
  result: string;
}) {
  return (
    <article className="my-7 break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="p-4 sm:p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
          Figure {number}
        </p>
        <h4 className="mb-3 font-semibold text-slate-900">{title}</h4>
        <img
          src={base + file}
          alt={title}
          className="w-full rounded-md border border-slate-200 object-contain"
          loading="lazy"
        />
        <p className="mt-2 text-xs text-slate-600">
          <strong>Figure {number} —</strong> {title}. Source: Azure Portal
          implementation evidence.
        </p>
      </div>
      <div className="grid gap-3 border-t border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-2">
        <div>
          <strong className="text-slate-900">Purpose</strong>
          <p>{purpose}</p>
        </div>
        <div>
          <strong className="text-slate-900">Action / Evidence</strong>
          <p>{action}</p>
        </div>
        <div className="sm:col-span-2">
          <strong className="text-slate-900">Result / Interpretation</strong>
          <p>{result}</p>
        </div>
      </div>
    </article>
  );
}

function RoutingDiagram() {
  return (
    <figure className="my-6 break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="p-5 text-center">
        <h3 className="mb-5 text-left text-sm font-semibold text-slate-900">
          Protected workload outbound traffic path
        </h3>
        <div className="mx-auto flex max-w-xl flex-col items-center text-sm">
          <div className="w-full rounded-lg border border-green-300 bg-green-50 p-4">
            <strong className="text-green-900">Ubuntu Test VM</strong>
            <p className="text-xs text-green-800">PrivateSN · 10.0.0.68</p>
          </div>
          <div className="py-2 text-slate-600">↓</div>
          <div className="w-full rounded-lg border border-amber-300 bg-amber-50 p-4">
            <strong className="text-amber-900">User-defined route</strong>
            <p className="text-xs text-amber-800">
              0.0.0.0/0 → Virtual appliance · 10.0.0.132
            </p>
          </div>
          <div className="py-2 text-slate-600">↓</div>
          <div className="w-full rounded-lg border border-red-300 bg-red-50 p-4">
            <strong className="text-red-900">Azure Firewall</strong>
            <p className="text-xs text-red-800">
              Evaluates application rules for HTTP/HTTPS requests
            </p>
          </div>
          <div className="py-2 text-slate-600">↓</div>
          <div className="grid w-full grid-cols-2 gap-3">
            <div className="rounded-lg border border-green-300 bg-green-50 p-3">
              <strong className="text-green-900">ALLOW</strong>
              <p className="text-xs text-green-800">
                Bing + documented Ubuntu repository exception
              </p>
            </div>
            <div className="rounded-lg border border-red-300 bg-red-50 p-3">
              <strong className="text-red-900">DENY</strong>
              <p className="text-xs text-red-800">Unlisted destinations</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
        <strong>Figure 3.20 —</strong> Conceptual outbound routing and firewall
        decision path. Actual rule enforcement is assessed in Sections 3.7–3.9.
      </figcaption>
    </figure>
  );
}

export default function Task3Routing() {
  return (
    <section
      id="section-3-6"
      className="mb-14 space-y-6 text-sm leading-7 text-slate-700"
    >
      <header className="border-b border-slate-200 pb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Section 3.6
        </p>
        <h2 className="mt-1 text-2xl font-bold text-slate-950">
          UDR, DNS & Routing
        </h2>
        <p className="text-slate-600">
          Default routes, subnet associations and effective-route verification
        </p>
      </header>
      <RoutingDiagram />
      <div>
        <h3 className="font-bold text-slate-900">
          3.6.1 Purpose and routing strategy
        </h3>
        <p>
          The protected VM must send outbound internet traffic through Azure
          Firewall so that destination restrictions can be applied. A
          user-defined route (UDR) specifies the firewall private IP as the next
          hop for the default route. Route configuration determines the path;
          firewall policy determines whether a request is allowed.
        </p>
      </div>
      <div>
        <h3 className="font-bold text-slate-900">
          3.6.2 Route table and default route
        </h3>
        <p>
          The route table <code>270907283-rt</code> contains{" "}
          <code>Route-To-Firewall</code>, with destination{" "}
          <code>0.0.0.0/0</code>, next-hop type <code>Virtual appliance</code>,
          and next-hop address <code>10.0.0.132</code>.
        </p>
        <Evidence
          number="3.21"
          title="User-defined default route to Azure Firewall"
          file="figure-3-21-default-route.png"
          purpose="Direct internet-bound traffic toward the central firewall."
          action="Inspected the Routes blade of 270907283-rt in Azure Portal."
          result="The route is configured with the firewall private IP as next hop. This is configuration evidence, not proof of traffic inspection."
        />
      </div>
      <div>
        <h3 className="font-bold text-slate-900">3.6.3 Subnet association</h3>
        <p>
          Route tables must be associated with the intended subnet before their
          routes apply to its network interfaces. The retained route-table
          overview shows <code>270907283-rt</code> associated with both{" "}
          <code>PublicSN</code> and <code>PrivateSN</code>. This establishes the
          intended subnet-level routing configuration, although it does not
          independently show the effective routes on the Ubuntu VM network
          interface.
        </p>
        <Evidence
          number="3.22"
          title="Subnet route-table association settings"
          file="figure-3-22-subnet-route-association.png"
          purpose="Verify which subnet is configured to use the route table."
          action="Inspected the subnet edit panel and its Route table setting."
          result="The subnet settings show 270907283-rt selected for PublicSN. Figure 3.24 provides separate evidence of the PrivateSN association."
        />
      </div>
      <div>
        <h3 className="font-bold text-slate-900">
          3.6.4 Effective route verification
        </h3>
        <p>
          Azure effective routes reveal which routes a particular VM network
          interface actually uses, including whether a user-defined route
          overrides the system default internet route.
        </p>
        <Evidence
          number="3.23"
          title="Jump Host NIC effective routes"
          file="figure-3-23-effective-routes.png"
          purpose="Check whether the UDR becomes active on a VM network interface."
          action="Opened Effective routes on the Jump Host network interface."
          result="The screenshot shows an active user-defined default route to virtual appliance 10.0.0.132 and an invalid system internet default route. This verifies the Jump Host NIC, not the Ubuntu VM NIC."
        />
        <Evidence
          number="3.24"
          title="Route-table subnet association overview"
          file="figure-3-24-route-table-subnets.png"
          purpose="Inspect the route table's subnet associations."
          action="Opened the Subnets blade for route table 270907283-rt."
          result="The overview identifies both PublicSN and PrivateSN as associated subnets. The Ubuntu VM NIC effective routes were not captured, so the precise effective route on that interface remains unverified."
        />
      </div>
      <div>
        <h3 className="font-bold text-slate-900">3.6.5 DNS configuration</h3>
        <p>
          DNS resolves hostnames such as www.bing.com into IP addresses before
          an outbound connection is attempted. The retained screenshots do not
          independently establish the rubric-specific DNS or network-interface
          change, or a VM restart resulting from that change. Therefore, these
          actions are not presented as verified. DNS resolution, routing and
          Azure Firewall application-rule filtering perform different functions;
          the observed website connectivity tests are documented in Section 3.8.
        </p>
      </div>
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <h3 className="font-bold text-blue-950">3.6.6 Checkpoint evaluation</h3>
        <p>
          The retained evidence confirms the default UDR, its firewall next hop,
          association of the route table with PublicSN and PrivateSN, and an
          active firewall route on the Windows Jump Host NIC. A separate
          effective-route screenshot for the Ubuntu VM NIC was not retained;
          therefore, its effective default route cannot be independently
          verified from the available screenshots. The DNS/NIC change and any
          resulting restart are likewise not established by the retained
          evidence. Following testing, both VMs and Azure Firewall were
          decommissioned under tutor guidance to limit Pay-As-You-Go costs, so
          live re-verification is unavailable. Connectivity tests and Azure
          Firewall diagnostic logs in Sections 3.8 and 3.9 provide additional,
          distinct evidence of observed traffic and firewall decisions.
        </p>
      </div>
    </section>
  );
}
