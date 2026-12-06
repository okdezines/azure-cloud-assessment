const references = [
  {
    "author": "Joint Task Force Transformation Initiative",
    "year": "2012",
    "title": "Guide for conducting risk assessments",
    "detail": "(NIST Special Publication 800-30, Revision 1)",
    "source": "National Institute of Standards and Technology",
    "url": "https://doi.org/10.6028/NIST.SP.800-30r1"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-a",
    "title": "Azure Firewall and traffic inspection",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/networking/design-guide/azure-firewall"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-b",
    "title": "Azure Firewall DNS settings",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/firewall/dns-settings"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-c",
    "title": "Azure network security groups overview",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-d",
    "title": "Azure network security overview",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-e",
    "title": "Azure virtual network traffic routing",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-f",
    "title": "Monitor Azure Firewall",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/firewall/monitor-firewall"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-g",
    "title": "Overview of managed disk encryption options",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption-overview"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-h",
    "title": "Shared responsibility in the cloud",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility"
  },
  {
    "author": "Microsoft",
    "year": "n.d.-i",
    "title": "What is Azure Virtual Network?",
    "detail": "",
    "source": "Microsoft Learn",
    "url": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview"
  }
];
const lectures = ["Introduction to Azure", "Azure Virtual Network", "Azure Virtual Network, NSG and ASG", "Azure \u2014 Create a Windows Web Server", "Azure Firewall", "Azure Firewall Assessment Help Video"];
export default function Task3References() {
 return <section id="task3-references" className="mt-10 border-t border-slate-200 pt-6 text-sm leading-6 print:break-before-page">
 <h2 className="text-2xl font-bold">References</h2>
 <div className="mt-4 space-y-3">{references.map(r=><p key={r.url} className="pl-[1.27cm] -indent-[1.27cm] break-words print:break-inside-avoid">{r.author} ({r.year}). <i>{r.title}</i>{r.detail && ` ${r.detail}`}. {r.source}. <a className="text-blue-700 break-all" href={r.url}>{r.url}</a></p>)}</div>
 <h3 className="mt-6 text-lg font-bold">Tutor video learning resources</h3>
 <p className="mt-2">Yoobee Colleges — Cloud Engineering course materials. Six lecture topics reviewed; exact recording titles, authorship and dates require confirmation.</p>
 <ul className="mt-2 list-disc pl-6">{lectures.map(t=><li key={t}>{t}</li>)}</ul>
 <p className="mt-3 text-xs text-slate-600">The introductory Azure lecture is listed in the existing assessment bibliography as Verma, A. (2025). Remaining recording metadata is not independently verified. Microsoft dates are provisional; letter suffixes apply to this standalone Task 3 list.</p>
 </section>;
}
