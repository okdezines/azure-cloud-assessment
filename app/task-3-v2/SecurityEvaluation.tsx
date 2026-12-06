const controls = [
  ["VNet and subnet isolation", "P3.03.1–2", "Configured", "Explain why subnet separation alone does not prevent lateral movement."],
  ["RDP access restrictions", "P3.04.1–3; P3.05.5; P3.06.5–6", "Positive access verified", "Evaluate the whole-PublicSN allow rule and missing negative RDP test."],
  ["Private workload exposure", "P3.06.2", "No public IP documented", "Explain the remaining internal access paths."],
  ["Firewall and UDR", "P3.07.4; P3.08.3–5", "Configured", "Justify the private-subnet association and compare with the rubric."],
  ["Application filtering", "P3.09J.1", "Bing Allow; Google Deny", "Discuss the scope of the tested destinations."],
  ["DNS filtering", "P3.09J.2–4", "8.8.8.8 TCP/UDP Allow; 1.1.1.1 UDP Deny", "TCP denial to 1.1.1.1 remains unverified."],
  ["Monitoring", "P3.09H.1–2; P3.09J.1–4", "Logs documented", "Explain the value and limitations of diagnostic evidence."],
  ["Encryption", "P3.09I.1", "HTTPS test documented", "Distinguish TLS in transit, disk encryption and TLS inspection."],
];
const risks = [
  ["R01", "Unauthorised web access", "P3.09J.1"],
  ["R02", "Unauthorised RDP", "P3.04.1–3"],
  ["R03", "Lateral movement", "P3.04.2"],
  ["R04", "Unapproved DNS", "P3.09J.2–4"],
  ["R05", "Data exfiltration", "P3.09J.1–4"],
  ["R06", "Insufficient monitoring", "P3.09H.1–2"],
  ["R07", "Unencrypted data", "Disk evidence outstanding"],
  ["R08", "Routing misconfiguration", "P3.08.3–5"],
  ["R09", "Privileged account compromise", "Identity evidence outstanding"],
  ["R10", "Unnecessary expenditure", "P3.01B.2–3; P3.05.4; P3.06.4"],
];
function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 print:overflow-visible"><table className="w-full table-fixed text-left text-xs [overflow-wrap:anywhere]"><thead className="bg-slate-50"><tr>{headers.map(h => <th key={h} scope="col" className="p-2">{h}</th>)}</tr></thead><tbody>{rows.map((r,i) => <tr key={i} className="border-t border-slate-200 print:break-inside-avoid">{r.map((c,j) => <td key={j} className="p-2 align-top">{c}</td>)}</tr>)}</tbody></table></div>;
}
export default function SecurityEvaluation() {
  return <section id="checkpoint-3-10" className="mt-10 min-w-0 border-t border-slate-200 pt-6 text-sm leading-6 [overflow-wrap:anywhere] print:mt-4">
    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Checkpoint 3.10 — Evaluation workspace</p>
    <h2 className="mt-3 text-2xl font-bold">Final Security Evaluation and Risk Assessment</h2>
    <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">Working template — complete the evaluation and risk ratings in your own words before submission. Evidence references are drawn from the existing deployment documentation.</p>
    <h3 className="mt-6 text-xl font-bold">3.10A — Security architecture evaluation</h3>
    <Table headers={["Control", "Evidence", "Documented status", "Evaluation prompt"]} rows={controls}/>
    <h3 className="mt-6 text-xl font-bold">3.10B — Risk assessment matrix and register</h3>
    <p className="mt-2">Proposed method: likelihood (1–5) × impact (1–5). Low 1–4; medium 5–9; high 10–16; critical 17–25. Risk assessment background: (Joint Task Force Transformation Initiative, 2012). These are proposed qualitative thresholds, not rubric requirements.</p>
    <div className="mx-auto mt-4 max-w-md print:break-inside-avoid"><Table headers={["Likelihood / Impact", "1", "2", "3", "4", "5"]} rows={[5,4,3,2,1].map(l=>[String(l), ...[1,2,3,4,5].map(i=>String(l*i))])}/></div>
    <Table headers={["ID", "Risk", "Evidence", "Initial L×I", "Residual L×I"]} rows={risks.map(r=>[...r,"To assess","To assess"])}/>
    <p className="mt-2">Student evaluation: justify likelihood, impact, corrective controls and residual risk for each entry.</p>
    <h3 className="mt-6 text-xl font-bold">3.10C — Firewall effectiveness</h3>
    <Table headers={["Destination", "Protocol / port", "Recorded outcome", "Evidence"]} rows={[["www.bing.com","HTTPS / 443","Allow","P3.09J.1"],["www.google.com","HTTPS / 443","Deny","P3.09J.1"],["8.8.8.8","TCP and UDP / 53","Allow","P3.09J.3–4"],["1.1.1.1","UDP / 53","Deny","P3.09J.2–4"]]}/>
    <p className="mt-2">Student evaluation: correlate the client tests with KQL results and explain what the four documented outcomes do and do not establish.</p>
    <h3 className="mt-6 text-xl font-bold">3.10D — Access control and encryption</h3>
    <p className="mt-2">Student evaluation: explain the protection provided by NSGs, firewall rules and HTTPS. Identify evidence needed for disk encryption, RDP security and privileged identity controls. Azure Firewall Standard does not provide Premium TLS inspection. (Microsoft, n.d.-a, n.d.-g)</p>
    <h3 className="mt-6 text-xl font-bold">3.10E — Multi-tenant security and business relevance</h3>
    <p className="mt-2">Student evaluation: relate logical isolation, least privilege, shared responsibility, auditability and cost governance to the CTO scenario. Distinguish subnet segmentation from isolation between separate tenants. (Microsoft, n.d.-d, n.d.-h)</p>
    <h3 className="mt-6 text-xl font-bold">3.10F — Limitations and rubric review</h3>
    <Table headers={["Rubric / review item", "Documented V2 position", "Follow-up"]} rows={[["PrivateSN CIDR","10.0.0.128/26 rather than 10.0.0.64/26","Explain deviation; confirm with tutor"],["UDR association","PrivateSN rather than PublicSN","Justify design; confirm with tutor"],["Bing IP / NIC DNS instructions","Exact rubric sequence not established by final test outcomes","Review configuration evidence and explain any alternative"],["Other VM unrestricted browsing","Not established by the four private VM tests","Check evidence"],["Negative RDP and TCP DNS tests","Not verified","Record limitation or test if feasible"],["Encryption","Disk configuration not verified in supplied code","Review evidence"],["Cost governance","Shutdown schedules documented; execution not verified","Confirm decommissioning and actual charges"]]}/>
    <p className="mt-4 font-semibold text-slate-700">Status: evaluation layout prepared; student analysis and final evidence review pending.</p>
  </section>;
}
