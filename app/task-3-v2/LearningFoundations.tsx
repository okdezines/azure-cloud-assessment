const lectures = [
  ["Introduction to Azure", "Resource management and cloud infrastructure"],
  ["Azure Virtual Network", "Address planning and subnet segmentation"],
  ["Azure Virtual Network, NSG and ASG", "Network access controls"],
  ["Azure — Create a Windows Web Server", "Windows VM deployment and remote administration"],
  ["Azure Firewall", "Centralised traffic filtering and policies"],
  ["Azure Firewall Assessment Help Video", "Task-specific configuration guidance"],
];
export default function LearningFoundations() {
 return <section className="mb-10 space-y-5 text-sm leading-6">
 <h2 className="text-xl font-bold">Executive summary</h2>
 <p>Implementation V2 demonstrates segmented Azure networking, controlled remote administration and outbound filtering for a private Windows workload. Positive RDP connectivity and four selected firewall acceptance outcomes were documented. The deployed private subnet address and route table association differ from the prescribed scenario; these exceptions and remaining validation gaps are discussed in Checkpoint 3.10.</p>
 <h2 className="text-xl font-bold">Phase 1 — Learning and research foundations</h2>
 <p>Six tutor video lessons informed the planning and implementation of Task 3. The following topic labels summarise the learning sequence; exact publication metadata remains to be confirmed for APA 7 referencing.</p>
 <table className="w-full text-left text-xs border border-slate-200"><thead className="bg-slate-50"><tr><th className="p-2">Tutor lecture topic</th><th className="p-2">Application to Task 3</th></tr></thead><tbody>{lectures.map(([title, use],i)=><tr key={title} className="border-t border-slate-200 print:break-inside-avoid"><td className="p-2">{i+1}. {title}</td><td className="p-2">{use}</td></tr>)}</tbody></table>
 <h2 className="text-xl font-bold">Phase 2 — Architecture and design</h2>
 <figure className="rounded-lg border border-slate-200 p-3 print:break-inside-avoid">
 <svg viewBox="0 0 720 480" className="w-full" role="img" aria-label="Deployed V2 network architecture and traffic paths">
 <defs><marker id="v2-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#334155"/></marker></defs>
 <g fontFamily="sans-serif" fontSize="13" fill="#0f172a" textAnchor="middle">
 <rect x="20" y="75" width="680" height="315" rx="12" fill="#f8fafc" stroke="#94a3b8"/><text x="360" y="98" fontWeight="bold">Australia East • VNet 10.0.0.0/24</text>
 <rect x="40" y="120" width="300" height="105" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="190" y="142" fontWeight="bold">PublicSN • 10.0.0.0/26</text><text x="190" y="163">Jump Host • 10.0.0.4</text><text x="190" y="183">Public IP • NSG: admin RDP</text>
 <rect x="380" y="120" width="300" height="105" rx="8" fill="#dcfce7" stroke="#15803d"/><text x="530" y="142" fontWeight="bold">PrivateSN • 10.0.0.128/26</text><text x="530" y="163">TestVM • 10.0.0.132</text><text x="530" y="183">No public IP • NSG: PublicSN RDP</text>
 <rect x="380" y="280" width="300" height="90" rx="8" fill="#ffedd5" stroke="#c2410c"/><text x="530" y="302" fontWeight="bold">AzureFirewallSubnet • 10.0.0.64/26</text><text x="530" y="324">Firewall Standard • 10.0.0.68</text><text x="530" y="345">Application and network rules</text>
 <rect x="40" y="280" width="300" height="90" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="190" y="307" fontWeight="bold">Unallocated • 10.0.0.192/26</text><text x="190" y="332">Reserved address space</text>
 <rect x="65" y="8" width="250" height="40" rx="6" fill="#fff" stroke="#64748b"/><text x="190" y="33">Authorised administrator</text>
 <rect x="380" y="425" width="300" height="40" rx="6" fill="#fff" stroke="#64748b"/><text x="530" y="450">Internet • filtered HTTPS / DNS</text>
 <g stroke="#334155" strokeWidth="2" fill="none" markerEnd="url(#v2-arrow)"><path d="M190 48 V120"/><path d="M340 198 H380"/><path d="M530 225 V280"/><path d="M530 370 V425"/></g><text x="240" y="66">RDP 3389</text><text x="360" y="216" fontSize="11">RDP</text><text x="540" y="248" textAnchor="start">UDR 0.0.0.0/0</text><text x="540" y="264" textAnchor="start">Next hop 10.0.0.68</text><text x="540" y="410" textAnchor="start">Policy enforcement</text>
 </g></svg>
 <figcaption className="mt-2 text-xs text-slate-600"><strong>Figure P2.1.</strong> As-built V2 architecture, derived from checkpoints 3.03–3.09. Arrows show documented access and outbound paths, not every possible flow. Firewall diagnostics were sent to Log Analytics.</figcaption></figure>
 <p>The private workload default route points to Azure Firewall, while internal RDP uses the VNet route. PublicSN is not associated with this UDR. Technical background: (Microsoft, n.d.-d, n.d.-e, n.d.-i). This is an as-built design description, not a claim of exact rubric compliance.</p>
 </section>;
}
