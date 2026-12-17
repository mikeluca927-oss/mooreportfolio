import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Mail, Search } from 'lucide-react'
import { CATEGORIES, CLUBS, type Category, type Club } from './clubs'

type Exp = { title: string; firm: string; when: string; status: 'now' | 'incoming' | 'past' }
type Person = { name: string; headline: string; year: number | null; url: string; photo: string; exp?: Exp[]; bio?: string }
type Data = { scholars: Person[]; alumni: Person[] }

const surname = (n: string) => n.replace(/\(.*?\)/g, '').trim().split(/\s+/).pop()!.toLowerCase()
const byName = (a: Person, b: Person) => surname(a.name).localeCompare(surname(b.name)) || a.name.localeCompare(b.name)
const initials = (n: string) => n.replace(/\(.*?\)/g, '').split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase()

/* ---------- Official program content (sc.edu Finance Scholars page) ---------- */
const TIMELINE = [
  { when: 'Before the semester', what: ['Finance Scholars Boot Camp: three days in January on Excel, Bloomberg, CapIQ and problem solving'] },
  { when: 'Spring 2027', what: ['FINA 365 Corporate Financial Analysis (full semester)', 'Practicum 1: Financial Institutions and Capital Markets (first 7 weeks)', 'Practicum 2: Investment Banking (second 7 weeks)'] },
  { when: 'Summer 2027', what: ['Ideally an internship and active networking'] },
  { when: 'Fall 2027', what: ['FINA 469 Investments and FINA 470 Financial Statement Analysis (full semester)', 'Practicum 3: Risk Analysis in Finance and Risk Management (first 7 weeks)', 'Practicum 4: Portfolio Optimization with Python (second 7 weeks)'] },
  { when: 'Spring 2028', what: ['Study abroad or study on campus'] },
  { when: 'Summer 2028', what: ['Finance internship'] },
  { when: 'Fall 2028', what: ['Practicum 5: Public Policy, Ethical, and Philosophical Issues in Finance (second 7 weeks)'] },
]
const RATES = [['Banking', 60], ['Consulting', 20], ['Asset management', 10], ['Other', 10]] as const
const LOGOS: Record<string, string> = {"Goldman Sachs": "logos/goldman-sachs.svg", "Morgan Stanley": "logos/morgan-stanley.svg", "JPMorgan": "logos/jpmorgan.svg", "Evercore": "logos/evercore.svg", "Lazard": "logos/lazard.svg", "Bank of America": "logos/bank-of-america.svg", "Deutsche Bank": "logos/deutsche-bank.svg", "Wells Fargo": "logos/wells-fargo.svg", "Jefferies": "logos/jefferies.svg", "Piper Sandler": "logos/piper-sandler.gif", "William Blair": "logos/william-blair.svg", "Lincoln International": "logos/lincoln-international.png", "Truist": "logos/truist.svg", "Bain": "logos/bain.svg", "Deloitte": "logos/deloitte.svg", "EY": "logos/ey.svg", "KPMG": "logos/kpmg.svg", "FTI Consulting": "logos/fti-consulting.svg", "Bloomberg": "logos/bloomberg.svg", "IBM": "logos/ibm.svg", "Barings": "logos/barings.svg", "Federal Reserve": "logos/federal-reserve.svg", "McKinsey": "logos/mckinsey.svg", "424 Capital": "logos/li-424-capital.jpg", "AEA Investors": "logos/li-aea-investors.jpg", "AMG Resources": "logos/li-amg-resources.jpg", "ATI": "logos/li-ati.jpg", "Accenture": "logos/li-accenture.jpg", "Activate Consulting": "logos/li-activate-consulting.jpg", "AgFirst Farm Credit Bank": "logos/li-agfirst-farm-credit-bank.jpg", "Ameribrands": "logos/li-ameribrands.jpg", "Anheuser-Busch": "logos/li-anheuser-busch.jpg", "Arrow Financial Corporation": "logos/li-arrow-financial-corporation.jpg", "Asana Partners": "logos/li-asana-partners.jpg", "Asenti Diligence Partners": "logos/li-asenti-diligence-partners.jpg", "Atlas Holdings": "logos/li-atlas-holdings.jpg", "BJ's Restaurants": "logos/li-bj-s-restaurants.jpg", "Bain Capital": "logos/li-bain-capital.jpg", "Bayview Asset Management": "logos/li-bayview-asset-management.jpg", "Blackstone": "logos/li-blackstone.jpg", "Boeing": "logos/li-boeing.jpg", "Boston Children's Hospital": "logos/li-boston-children-s-hospital.jpg", "Boston Consulting Group": "logos/li-boston-consulting-group.jpg", "Breakwater": "logos/li-breakwater.jpg", "Brio Real Estate": "logos/li-brio-real-estate.jpg", "CHANEL": "logos/li-chanel.jpg", "Caerus Capital Group": "logos/li-caerus-capital-group.jpg", "Capital One": "logos/li-capital-one.jpg", "Cboe Global Markets": "logos/li-cboe-global-markets.jpg", "Chubb": "logos/li-chubb.jpg", "Cisco": "logos/li-cisco.jpg", "Citizens": "logos/li-citizens.jpg", "Commonwealth Bank": "logos/li-commonwealth-bank.jpg", "Country Walk Consulting": "logos/li-country-walk-consulting.jpg", "Credit Suisse": "logos/li-credit-suisse.jpg", "DCI, Inc.": "logos/li-dci-inc.jpg", "DLA Piper": "logos/li-dla-piper.jpg", "David Wealth Management Group": "logos/li-david-wealth-management-group.jpg", "Dentsply Sirona": "logos/li-dentsply-sirona.jpg", "Ellucian": "logos/li-ellucian.jpg", "Energy Innovation Capital": "logos/li-energy-innovation-capital.jpg", "Federal Reserve Bank of New York": "logos/li-federal-reserve-bank-of-new-york.jpg", "Fifth Third Bank": "logos/li-fifth-third-bank.jpg", "First Citizens Bank": "logos/li-first-citizens-bank.jpg", "First Command Financial Services": "logos/li-first-command-financial-services.jpg", "Five Peaks Capital Group": "logos/li-five-peaks-capital-group.jpg", "Forvis Mazars": "logos/li-forvis-mazars.jpg", "Founders Capital Network": "logos/li-founders-capital-network.jpg", "Frontier Growth": "logos/li-frontier-growth.jpg", "Frost": "logos/li-frost.jpg", "Fund Finance Partners": "logos/li-fund-finance-partners.jpg", "Global Infrastructure Partners": "logos/li-global-infrastructure-partners.jpg", "Google": "logos/li-google.jpg", "Grant Thornton": "logos/li-grant-thornton.jpg", "Grupo SPH": "logos/li-grupo-sph.jpg", "HDH Advisors": "logos/li-hdh-advisors.jpg", "HSBC": "logos/li-hsbc.jpg", "HUB International": "logos/li-hub-international.jpg", "Hg": "logos/li-hg.jpg", "Hillandale Advisors": "logos/li-hillandale-advisors.jpg", "Houlihan Lokey": "logos/li-houlihan-lokey.jpg", "Huntington National Bank": "logos/li-huntington-national-bank.jpg", "ICV Partners": "logos/li-icv-partners.jpg", "IMA Financial Group": "logos/li-ima-financial-group.jpg", "Insight Global": "logos/li-insight-global.jpg", "Invesco": "logos/li-invesco.jpg", "Invest Atlanta": "logos/li-invest-atlanta.jpg", "Joseph J. Blake and Associates": "logos/li-joseph-j-blake-and-associates.jpg", "KKR": "logos/li-kkr.jpg", "Kelso & Company": "logos/li-kelso-company.jpg", "Kroger": "logos/li-kroger.jpg", "L3Harris Technologies": "logos/li-l3harris-technologies.jpg", "LFM Capital": "logos/li-lfm-capital.jpg", "Landmark Properties": "logos/li-landmark-properties.jpg", "Lennox": "logos/li-lennox.jpg", "LinkedIn": "logos/li-linkedin.jpg", "Manulife John Hancock Investments": "logos/li-manulife-john-hancock-investments.jpg", "MarketAxess": "logos/li-marketaxess.jpg", "Merrymeeting Group": "logos/li-merrymeeting-group.jpg", "Mizuho": "logos/li-mizuho.jpg", "Moelis & Company": "logos/li-moelis-company.jpg", "NIBL Equity Partners": "logos/li-nibl-equity-partners.jpg", "New Wood Capital": "logos/li-new-wood-capital.jpg", "Nomura": "logos/li-nomura.jpg", "ORIX Corporation USA": "logos/li-orix-corporation-usa.jpg", "Omega Morgan": "logos/li-omega-morgan.jpg", "Oridian Capital Partners": "logos/li-oridian-capital-partners.jpg", "Outerlands Capital": "logos/li-outerlands-capital.jpg", "PGIM": "logos/li-pgim.jpg", "Paul, Weiss": "logos/li-paul-weiss.jpg", "Plexus Capital": "logos/li-plexus-capital.jpg", "Point72": "logos/li-point72.jpg", "Provariant Equity Partners": "logos/li-provariant-equity-partners.jpg", "PwC": "logos/li-pwc.jpg", "Raymond James": "logos/li-raymond-james.jpg", "Regions Bank": "logos/li-regions-bank.jpg", "RiverGlade Capital": "logos/li-riverglade-capital.jpg", "SC Retirement System Investment Commission": "logos/li-sc-retirement-system-investment-commission.jpg", "SMBC": "logos/li-smbc.jpg", "SS&C Technologies": "logos/li-ss-c-technologies.jpg", "SageGuard Financial Group": "logos/li-sageguard-financial-group.jpg", "Salesforce": "logos/li-salesforce.jpg", "Santander": "logos/li-santander.jpg", "Saratoga Investment Corp.": "logos/li-saratoga-investment-corp.jpg", "Scout Motors": "logos/li-scout-motors.jpg", "Service Logic": "logos/li-service-logic.jpg", "Societe Generale": "logos/li-societe-generale.jpg", "Solum Partners": "logos/li-solum-partners.jpg", "Sonoco": "logos/li-sonoco.jpg", "Starr Private Equity Partners": "logos/li-starr-private-equity-partners.jpg", "Syneos Health": "logos/li-syneos-health.jpg", "Third Coast Capital Advisors": "logos/li-third-coast-capital-advisors.jpg", "Tigbourne Capital": "logos/li-tigbourne-capital.jpg", "Trane Technologies": "logos/li-trane-technologies.jpg", "Trivest Partners": "logos/li-trivest-partners.jpg", "U.S. Department of Health and Human Services": "logos/li-u-s-department-of-health-and-human-services.jpg", "Unilever": "logos/li-unilever.jpg", "VMG Partners": "logos/li-vmg-partners.jpg", "Vinson & Elkins": "logos/li-vinson-elkins.jpg", "WJ Partners": "logos/li-wj-partners.jpg", "Western New York Law Center": "logos/li-western-new-york-law-center.jpg", "Truist Securities": "logos/truist.svg"}
const TIER1 = ['Goldman Sachs', 'Morgan Stanley', 'JPMorgan', 'Evercore', 'Lazard', 'Moelis & Company', 'Blackstone', 'KKR', 'Bain Capital', 'McKinsey', 'Bain', 'Boston Consulting Group', 'Point72', 'Federal Reserve', 'Federal Reserve Bank of New York']
const TIER2 = ['Bank of America', 'Jefferies', 'Deutsche Bank', 'Wells Fargo', 'Houlihan Lokey', 'William Blair', 'Piper Sandler', 'Credit Suisse', 'HSBC', 'Societe Generale', 'Mizuho', 'Nomura', 'Barings', 'PGIM', 'Raymond James', 'Lincoln International', 'Truist', 'Citizens', 'Santander', 'SMBC', 'Kelso & Company', 'AEA Investors', 'Hg', 'Global Infrastructure Partners', 'Invesco', 'Bloomberg', 'Cboe Global Markets', 'MarketAxess', 'Deloitte', 'EY', 'KPMG', 'PwC', 'Accenture', 'FTI Consulting', 'Capital One', 'Fifth Third Bank', 'Regions Bank', 'Huntington National Bank', 'First Citizens Bank', 'IBM', 'Google', 'Cisco', 'Salesforce', 'LinkedIn', 'Boeing', 'Unilever']
const BADGE_LOGOS = new Set(['Wells Fargo', 'EY', 'Federal Reserve'])
const tier = (f: string) => TIER1.includes(f) ? 0 : TIER2.includes(f) ? 1 : 2

/* ---------- Pieces ---------- */
function Photo({ p, className = '' }: { p: Person; className?: string }) {
  return p.photo
    ? <img src={p.photo} alt={p.name} loading="lazy" width={640} height={640} className={'block aspect-square w-full object-cover object-top ' + className} />
    : <div className={'aspect-square w-full min-w-full grid place-items-center bg-mist text-ink/40 font-display text-4xl ' + className}>{initials(p.name)}</div>
}

const FS = '#/finance-scholars'
const SCHOLAR_PAGES = [['Overview', FS], ['Scholars', FS + '/scholars'], ['Alumni', FS + '/alumni'], ['Program', FS + '/program'], ['Placements', FS + '/placements']] as const
const PORTFOLIO_PAGES = [['Home', '#/'], ['The Portfolio', '#/clubs'], ['Finance Scholars', FS]] as const

function Wordmark({ dark }: { dark: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src={dark ? 'mark-white.png' : 'mark-garnet.png'} alt="" className="h-8 sm:h-9 w-auto" />
      <span className={`leading-none ${dark ? 'text-white' : 'text-ink'}`}>
        <span className="block font-display text-[19px] sm:text-[21px] tracking-tight">Moore Finance</span>
        <span className={`block mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] ${dark ? 'text-white/55' : 'text-garnet'}`}>Portfolio</span>
      </span>
    </span>
  )
}

function Nav({ solid, route, dim }: { solid: boolean; route: string; dim: boolean }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [route])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  const dark = !solid || open
  const scholarsMode = route.startsWith('/finance-scholars')
  const pages = scholarsMode ? SCHOLAR_PAGES : PORTFOLIO_PAGES
  const isActive = (h: string) => {
    const r = '/' + h.replace(/^#\/?/, '')
    if (r === '/') return route === '/'
    if (r === '/clubs') return route === '/clubs' || route.startsWith('/club/')
    if (r === '/finance-scholars') return scholarsMode ? route === '/finance-scholars' : false
    return route === r
  }
  const cta = scholarsMode ? ['How to apply', FS + '/apply'] : null
  return (
    <>
    <div aria-hidden={!open} className={`${scholarsMode ? 'xl:hidden' : 'lg:hidden'} fixed inset-0 z-40 bg-[#0b0909] text-white transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(115,0,10,.45),transparent_60%)]" />
      <div className="relative h-full flex flex-col px-6 pt-28 pb-10 overflow-y-auto">
        {scholarsMode && <a href="#/" onClick={() => setOpen(false)} className="mb-6 flex items-center justify-center gap-3 py-3.5 rounded-lg border border-white/20 text-white font-medium"><img src="mark-white.png" alt="" className="h-6 w-auto" />Back to Moore Finance Portfolio</a>}
        <div className="flex flex-col">
          {pages.map(([l, h], i) => (
            <a key={h} href={h} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
              className={`py-3 border-b border-white/10 font-display text-[36px] leading-tight tracking-tight transition-all duration-500 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'} ${isActive(h) ? 'text-white' : 'text-white/55'}`}>{l}</a>
          ))}
        </div>
        {cta && <a href={cta[1]} onClick={() => setOpen(false)} className="mt-auto flex items-center justify-center gap-2 py-4 bg-white text-ink font-medium rounded-lg">{cta[0]}</a>}
      </div>
    </div>
    <nav className={`fixed top-0 left-0 right-0 z-50 px-5 sm:px-10 md:px-14 py-3 sm:py-3.5 flex items-center justify-between transition-colors duration-300 ${open ? '' : solid ? 'bg-white/90 backdrop-blur-md border-b border-gray-200' : dim ? 'bg-[#0b0909]/80 backdrop-blur-md border-b border-white/[0.06]' : ''}`}>
      <div className="flex items-center gap-3 sm:gap-4">
        {scholarsMode ? (
          <>
            <a href="#/" aria-label="Back to Moore Finance Portfolio" className={`group hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[13px] font-medium border transition-colors ${dark ? 'border-white/20 text-white/80 hover:text-white hover:bg-white/10' : 'border-gray-300 text-ink/70 hover:text-ink hover:bg-mist'}`}><span>Moore Finance Portfolio</span></a>
            <a href="#/" aria-label="Back to Moore Finance Portfolio" className={`sm:hidden -ml-2 w-10 h-10 grid place-items-center rounded-lg transition-colors ${dark ? 'text-white/60 hover:text-white' : 'text-ink/50 hover:text-ink'}`}><ArrowLeft className="w-5 h-5" /></a>
            <span className={`hidden sm:block w-px h-8 ${dark ? 'bg-white/15' : 'bg-gray-200'}`} />
            <a href={FS} aria-label="Carolina Finance Scholars" className="flex items-center max-sm:absolute max-sm:left-1/2 max-sm:-translate-x-1/2"><img src={dark ? 'logo-white.png' : 'logo-black.png'} alt="Carolina Finance Scholars" className="h-11 sm:h-12 w-auto" /></a>
          </>
        ) : (
          <a href="#/" aria-label="Moore Finance Portfolio home"><Wordmark dark={dark} /></a>
        )}
      </div>
      <div className={`hidden items-center gap-8 absolute left-1/2 -translate-x-1/2 ${scholarsMode ? 'xl:flex' : 'lg:flex'}`}>
        {pages.map(([l, h]) => (
          <a key={h} href={h} aria-current={isActive(h) ? 'page' : undefined}
            className={`text-sm transition-colors duration-200 ${dark ? (isActive(h) ? 'text-white' : 'text-white/70 hover:text-white') : (isActive(h) ? 'text-ink font-medium' : 'text-ink/70 hover:text-ink')}`}>{l}</a>
        ))}
      </div>
      <div className="flex items-center gap-2">
        {cta && <a href={cta[1]} className={`hidden sm:inline-block px-5 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${dark ? 'bg-white text-ink hover:bg-white/90' : 'bg-ink text-white hover:bg-ink/90'}`}>{cta[0]}</a>}
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`${scholarsMode ? 'xl:hidden' : 'lg:hidden'} relative -mr-2 w-11 h-11 grid place-items-center rounded-lg ${dark ? 'text-white' : 'text-ink'}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
        </button>
      </div>
    </nav>
    </>
  )
}

function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="relative bg-[#0b0909] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(115,0,10,.45),transparent_60%)]" />
      <img src="gc-white.png" alt="" aria-hidden="true" className="absolute -right-16 -bottom-24 w-[520px] opacity-[0.05] pointer-events-none" />
      <div className="relative px-6 sm:px-10 md:px-14 pt-28 pb-10 sm:pt-36 sm:pb-16 md:pt-44 md:pb-20 max-w-[1400px] mx-auto">
        <h1 className="font-display text-[44px] sm:text-6xl md:text-7xl tracking-tighter leading-[1.05]">{title}</h1>
        {intro && <p className="mt-4 sm:mt-6 max-w-xl text-white/70 leading-relaxed md:text-lg">{intro}</p>}
      </div>
    </header>
  )
}

function useTicker(n: number, ms = 3200) {
  const [i, setI] = useState(0)
  useEffect(() => { if (n < 2) return; const t = setInterval(() => setI(x => (x + 1) % n), ms); return () => clearInterval(t) }, [n, ms])
  return i
}

function StripLogo({ f }: { f: string }) {
  const src = LOGOS[f]
  if (!src) return null
  return src.includes('/li-')
    ? <img src={src} alt={f} title={f} className="h-11 w-11 object-contain mix-blend-multiply" />
    : <img src={src} alt={f} title={f} className="h-7 w-auto max-w-[130px] object-contain" />
}

function Hero({ data }: { data: Data }) {
  const firms = useFirms(data)
  const strip = [...firms.keys()].filter(f => LOGOS[f] && !LOGOS[f].includes('/li-'))
    .sort((a, b) => tier(a) - tier(b) || (firms.get(b)!.length - firms.get(a)!.length)).slice(0, 36)
  const spotlight = useMemo(() => {
    const seen = new Set<string>(); const out: Row[] = []
    const rows = [...firms.entries()].filter(([f]) => tier(f) <= 1 && LOGOS[f]).flatMap(([, r]) => r).filter(r => r.e.status !== 'past' && r.p.photo)
    rows.sort((a, b) => RANK[a.e.status] - RANK[b.e.status] || tier(a.e.firm) - tier(b.e.firm))
    for (const r of rows) if (!seen.has(r.p.url)) { seen.add(r.p.url); out.push(r) }
    for (let i = out.length - 1; i > 0; i--) { const j = (i * 7919) % (i + 1); [out[i], out[j]] = [out[j], out[i]] }
    return out
  }, [firms])
  const k = useTicker(spotlight.length, 3600)
  const r = spotlight[k]
  const label = (e: Exp) => e.status === 'now' ? 'Now at' : e.when === 'Full-time' ? 'Incoming full-time' : `Incoming, ${e.when}`
  return (
    <section className="relative bg-[#0b0909] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(115,0,10,.45),transparent_60%)]" />
      <img src="gc-white.png" alt="" aria-hidden="true" className="absolute -left-24 bottom-24 w-[620px] opacity-[0.04] pointer-events-none" />
      <div className="relative px-6 sm:px-10 md:px-14 pt-28 md:pt-40 pb-12 md:pb-24 max-w-[1400px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
        <div>
          <a href="#/" className="inline-flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors"><span className="w-8 h-px bg-garnet" />Part of the Moore Finance Portfolio</a>
          <h1 className="mt-7 font-display text-[52px] sm:text-7xl xl:text-[78px] tracking-tight leading-[1.02]">Carolina Finance Scholars</h1>
          <p className="mt-6 font-display text-2xl md:text-3xl text-white/65 tracking-tight">Built for high-trajectory finance careers.</p>
          <div className="mt-12 flex flex-wrap gap-3">
            <a href="#/finance-scholars/scholars" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-white text-ink text-sm font-medium rounded-lg hover:bg-white/90 transition-colors">Meet the scholars</a>
            <a href="#/finance-scholars/placements" className="px-6 py-3.5 border border-white/20 text-white text-sm font-medium rounded-lg hover:bg-white/[0.06] transition-colors">View placements</a>
          </div>
        </div>

        <div className="w-full max-w-[440px] lg:ml-auto space-y-3">
          <div className="bg-white text-ink p-6 sm:p-7 shadow-2xl">
            <div className="text-[13px] font-medium text-garnet">Career placement</div>
            <div className="mt-4 grid grid-cols-2 gap-6">
              <div><div className="font-display text-6xl tracking-tight leading-none">60%</div><div className="mt-2 text-sm text-ink/60">Banking</div></div>
              <div><div className="font-display text-6xl tracking-tight leading-none">20%</div><div className="mt-2 text-sm text-ink/60">Consulting</div></div>
            </div>
            <div className="mt-6 flex h-1 bg-gray-200">
              <div className="bg-garnet" style={{ width: '60%' }} /><div className="bg-garnet/55" style={{ width: '20%' }} /><div className="bg-garnet/25" style={{ width: '10%' }} />
            </div>
            <div className="mt-2.5 flex justify-between text-[12px] text-ink/50"><span>Asset management 10%</span><span>Other 10%</span></div>
          </div>

          {r && (
            <button onClick={() => { location.hash = '#/finance-scholars/placements' }} className="w-full text-left bg-white text-ink p-6 sm:p-7 shadow-2xl group">
              <div className="relative h-[178px]">
                {spotlight.map((x, j) => (
                  <div key={x.p.url} aria-hidden={j !== k} className={`absolute inset-0 transition-all duration-700 ease-out ${j === k ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5 pointer-events-none'}`}>
                    <div className="text-[13px] font-medium text-garnet h-5">{label(x.e)}</div>
                    <div className="mt-5 h-12 flex items-center">
                      {(LOGOS[x.e.firm].includes('/li-') || BADGE_LOGOS.has(x.e.firm))
                        ? <div className="flex items-center gap-3 min-w-0"><img src={LOGOS[x.e.firm]} alt="" className="h-12 w-12 flex-none object-contain mix-blend-multiply" /><span className="font-display text-2xl tracking-tight truncate">{x.e.firm}</span></div>
                        : <img src={LOGOS[x.e.firm]} alt={x.e.firm} className="h-9 w-auto max-w-[220px] object-contain object-left" />}
                    </div>
                    <div className="absolute bottom-0 inset-x-0 pt-5 border-t border-gray-100 flex items-center gap-3.5">
                      <img src={x.p.photo} alt="" loading="lazy" className="w-12 h-12 flex-none rounded-full object-cover object-top" />
                      <div className="min-w-0 flex-1">
                        <div className="font-medium truncate">{x.p.name} <span className="text-ink/40 font-normal text-sm">· {x.alum ? 'Alum' : `Class of ${x.p.year}`}</span></div>
                        <div className="text-[13px] text-ink/60 truncate">{cleanTitle(x.e.title) || 'Summer Analyst'}</div>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="absolute top-1.5 right-0 flex gap-1.5">{Array.from({ length: 6 }, (_, j) => <span key={j} className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${j === k % 6 ? 'bg-garnet' : 'bg-gray-200'}`} />)}</div>
              </div>
            </button>
          )}
        </div>
      </div>

      <div className="relative bg-white text-ink border-t border-gray-200">
        <div className="px-6 sm:px-10 md:px-14 py-8 max-w-[1400px] mx-auto flex items-center">
          <div className="flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <a href="#/finance-scholars/placements" className="marquee flex w-max items-center gap-14">
              {[...strip, ...strip].map((f, i) => <span key={i} className="flex-none"><StripLogo f={f} /></span>)}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ title, children }: { title?: string; children?: React.ReactNode }) {
  return (
    <div className={`flex flex-col md:flex-row md:items-end gap-6 mb-10 md:mb-14 ${title ? 'md:justify-between' : 'md:justify-end'}`}>
      {title && <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05]">{title}</h2>}
      {children}
    </div>
  )
}

function Scholars({ list, onOpen }: { list: Person[]; onOpen: (p: Person) => void }) {
  const years = useMemo(() => [...new Set(list.map(p => p.year!))].sort((a, b) => b - a), [list])
  const [year, setYear] = useState<number | 'all'>('all')
  const shown = list.filter(p => year === 'all' || p.year === year).sort((a, b) => (b.year! - a.year!) || byName(a, b))
  return (
    <section id="scholars" className="px-6 sm:px-10 md:px-14 py-16 md:py-24 max-w-[1400px] mx-auto">
      <SectionHead>
        <div role="tablist" className="flex flex-wrap gap-1.5">
          {(['all', ...years] as const).map(y => (
            <button key={y} role="tab" aria-selected={year === y} onClick={() => setYear(y)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${year === y ? 'bg-ink text-white' : 'bg-mist text-ink/70 hover:bg-[#eaeaea]'}`}>
              {y === 'all' ? `All ${list.length}` : y === 2026 ? 'Dec 2026' : `Class of ${y}`}
            </button>
          ))}
        </div>
      </SectionHead>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-8">
        {shown.map((p, i) => (
          <button key={p.url} onClick={() => onOpen(p)} className="group text-left flex flex-col justify-start self-start w-full rise" style={{ animationDelay: `${Math.min(i * 20, 400)}ms` }}>
            <div className="w-full overflow-hidden bg-mist">
              <Photo p={p} className="grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500" />
            </div>
            <div className="mt-3 text-[13px] font-medium text-garnet">Class of {p.year}</div>
            <div className="mt-0.5 font-medium leading-snug">{p.name}</div>
          </button>
        ))}
      </div>
    </section>
  )
}

function Alumni({ list }: { list: Person[] }) {
  const [q, setQ] = useState('')
  const f = q.trim().toLowerCase()
  const groups = new Map<string, { person: Person; experience?: Exp }[]>()
  for (const person of list) {
    const experience = f ? person.exp?.find(e => e.firm.toLowerCase().includes(f)) : undefined
    if (f && !experience && !(person.name + ' ' + person.headline).toLowerCase().includes(f)) continue
    const year = person.year ? String(person.year) : 'Year not listed'
    const entries = groups.get(year) || []
    entries.push({ person, experience })
    groups.set(year, entries)
  }
  const keys = [...groups.keys()].sort((a, b) => (a === 'Year not listed' ? 1 : 0) - (b === 'Year not listed' ? 1 : 0) || +b - +a)
  return (
    <section id="alumni" className="bg-mist">
      <div className="px-6 sm:px-10 md:px-14 py-16 md:py-24 max-w-[1400px] mx-auto">
        <SectionHead>
          <input value={q} onChange={e => setQ(e.target.value)} type="search" aria-label="Search alumni by name or firm" placeholder="Search by name or firm"
            className="w-full md:w-80 bg-white border border-gray-200 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-ink/20" />
        </SectionHead>
        {keys.length === 0 && <p className="text-ink/60">No alumni match “{q}”.</p>}
        {keys.map(k => (
          <div key={k} className="grid md:grid-cols-[160px_1fr] gap-4 md:gap-10 py-8 border-t border-gray-300/70">
            <h3 className="font-display text-3xl tracking-tight">{k}</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {groups.get(k)!.sort((a, b) => byName(a.person, b.person)).map(({ person: p, experience }) => (
                <a key={p.url} href={p.url} target="_blank" rel="noopener" className="group flex items-center gap-3.5">
                  <div className="w-12 h-12 flex-none rounded-full overflow-hidden bg-white"><Photo p={p} className="grayscale text-base" /></div>
                  <div className="min-w-0">
                    <div className="font-medium leading-tight group-hover:underline underline-offset-2">{p.name}</div>
                    <div className="text-[13px] text-ink/60 leading-snug">{experience ? [experience.title, experience.firm, experience.when].filter(Boolean).join(' · ') : p.headline}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Program() {
  return (
    <section id="program" className="px-6 sm:px-10 md:px-14 py-16 md:py-24 max-w-[1400px] mx-auto">
      <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2 className="font-display text-4xl sm:text-5xl tracking-tight leading-[1.05]">Class of 2029</h2>
        <p className="max-w-md text-ink/70 leading-relaxed">Tentative timeline for the cohort beginning in Spring 2027, as published by the Moore School. Later classes follow the same sequence a year later.</p>
      </div>
      <div className="border-t border-gray-200">
        {TIMELINE.map(t => (
          <div key={t.when} className="grid md:grid-cols-[240px_1fr] gap-2 md:gap-10 py-6 border-b border-gray-200">
            <div className="font-display text-2xl tracking-tight">{t.when}</div>
            <ul className="space-y-1.5 text-ink/75 leading-relaxed">{t.what.map(w => <li key={w}>{w}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}

const RANK = { now: 0, incoming: 1, past: 2 } as const
type Row = { p: Person; e: Exp; alum: boolean; group: 'working' | 'worked' }

function useFirms(data: Data) {
  return useMemo(() => {
    const m = new Map<string, Map<string, Row>>()
    for (const [list, alum] of [[data.scholars, false], [data.alumni, true]] as const)
      for (const p of list) for (const e of p.exp || []) {
        const byPerson = m.get(e.firm) || new Map<string, Row>()
        const prev = byPerson.get(p.url)
        if (!prev || RANK[e.status] < RANK[prev.e.status])
          byPerson.set(p.url, { p, e, alum, group: e.status === 'past' ? 'worked' : 'working' })
        m.set(e.firm, byPerson)
      }
    const out = new Map<string, Row[]>()
    m.forEach((v, k) => out.set(k, [...v.values()]))
    return out
  }, [data])
}

const whenLabel = (e: Exp) => e.status === 'now' ? 'Current' : e.status === 'incoming' ? (e.when === 'Full-time' ? 'Starting full-time' : `Starting ${e.when}`) : e.when

function cleanTitle(t: string) {
  return t.replace(/^Incoming\s+(Summer\s+)?(20\d\d\s+)?/i, '').replace(/\s*\(return offer\)/i, '').replace(/^Summer 2027 offer$/i, '').trim()
}

function FirmPanel({ name, rows, onClose, onOpen }: { name: string | null; rows: Row[]; onClose: () => void; onOpen: (p: Person) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (name) ref.current?.showModal(); else ref.current?.close() }, [name])
  const groups = ([['working', 'Working there'], ['worked', 'Worked there']] as const).map(([g, label]) => [label, rows.filter(r => r.group === g).sort((a, b) => RANK[a.e.status] - RANK[b.e.status] || byName(a.p, b.p))] as const).filter(([, r]) => r.length)
  return (
    <dialog ref={ref} onClose={onClose} onClick={e => { if (e.target === ref.current) onClose() }} className="p-0 w-[min(680px,94vw)] max-h-[86vh] bg-white text-ink rounded-2xl shadow-2xl overscroll-contain">
      {name && (
        <div className="p-7 md:p-9">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-4">
              {LOGOS[name] && <div className="group"><Logo f={name} small /></div>}
              <div>
                <h3 className="font-display text-3xl tracking-tight leading-tight">{name}</h3>
                <p className="text-sm text-ink/60 mt-1">{rows.length} Finance Scholars</p>
              </div>
            </div>
            <button onClick={onClose} aria-label="Close" className="w-10 h-10 grid place-items-center rounded-lg bg-mist hover:bg-[#eaeaea] text-lg">×</button>
          </div>
          {groups.length === 0 && <p className="mt-8 text-ink/60">No scholars in this directory have listed this firm yet.</p>}
          {groups.map(([label, list]) => (
            <div key={label} className="mt-8">
              <div className="flex items-baseline justify-between mb-2"><div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-garnet">{label}</div><div className="text-[12px] text-ink/40">{list.length}</div></div>
              <div className="divide-y divide-gray-100 border-t border-gray-100">
                {list.map((r, i) => (
                  <button key={i} onClick={() => onOpen(r.p)} className="w-full grid grid-cols-[44px_1fr] sm:grid-cols-[48px_1fr_auto] items-center gap-3.5 sm:gap-4 py-4 text-left text-ink hover:bg-mist/70 px-3 -mx-3 rounded-lg transition-colors">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-mist"><Photo p={r.p} className="text-sm" /></div>
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold text-ink leading-tight truncate">{r.p.name}</div>
                      <div className="mt-1 text-[13px] text-ink/60 leading-snug sm:truncate">{cleanTitle(r.e.title) || 'Summer Analyst'}</div>
                      <div className="sm:hidden mt-2 flex items-center gap-2">
                        <span className={`text-[11px] font-medium rounded-full px-2.5 py-0.5 ${r.e.status === 'now' ? 'bg-garnet text-white' : r.e.status === 'incoming' ? 'bg-garnet/10 text-garnet' : 'bg-mist text-ink/60'}`}>{whenLabel(r.e)}</span>
                        <span className="text-[11px] text-ink/45">{r.alum ? 'Alum' : 'Scholar'}{r.p.year ? ` '${String(r.p.year).slice(2)}` : ''}</span>
                      </div>
                    </div>
                    <div className="hidden sm:flex flex-col items-end gap-1.5">
                      <span className={`text-[11px] font-medium rounded-full px-2.5 py-1 whitespace-nowrap ${r.e.status === 'now' ? 'bg-garnet text-white' : r.e.status === 'incoming' ? 'bg-garnet/10 text-garnet' : 'bg-mist text-ink/60'}`}>{whenLabel(r.e)}</span>
                      <span className="text-[11px] text-ink/45 whitespace-nowrap">{r.alum ? 'Alum' : 'Scholar'}{r.p.year ? `, Class of ${r.p.year}` : ''}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </dialog>
  )
}

function Logo({ f, small = false }: { f: string; small?: boolean }) {
  const src = LOGOS[f]
  if (!src) return <span className={`font-display ${small ? 'text-base' : 'text-sm sm:text-xl'} leading-tight text-center`}>{f}</span>
  const square = src.includes('/li-')
  return <img src={src} alt={f} loading="lazy" className={`${square ? (small ? 'h-10 w-10' : 'h-11 w-11 sm:h-16 sm:w-16') + ' rounded-md mix-blend-multiply' : (small ? 'max-h-8 max-w-[110px]' : 'max-h-7 sm:max-h-12 max-w-full sm:max-w-[160px]')} w-auto object-contain grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300`} />
}

function Placements({ data, onOpen }: { data: Data; onOpen: (p: Person) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [firmOpen, setFirmOpen] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const firms = useFirms(data)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: .3 })
    io.observe(el); return () => io.disconnect()
  }, [])
  const count = (f: string) => (firms.get(f) || []).length
  const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, '')
  const all = [...firms.keys()].filter(f => f !== 'University of South Carolina' && count(f) > 0).sort((a, b) => tier(a) - tier(b) || count(b) - count(a) || a.localeCompare(b))
  const offers = data.scholars.flatMap(p => (p.exp || []).filter(e => e.when === 'Summer 2027').map(e => ({ p, e })))
    .sort((a, b) => a.e.firm.localeCompare(b.e.firm) || byName(a.p, b.p))
  const openPerson = (p: Person) => { setFirmOpen(null); setTimeout(() => onOpen(p), 50) }
  return (
    <section id="placements">
      <div className="px-6 sm:px-10 md:px-14 py-16 md:py-24 max-w-[1400px] mx-auto">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {RATES.map(([l, v]) => (
            <div key={l} className="bg-mist p-6 md:p-8">
              <div className="font-display text-5xl md:text-7xl tracking-tight">{v}%</div>
              <div className="mt-2 text-sm text-ink/60">{l}</div>
              <div className="mt-6 h-1 bg-gray-300/70"><div className="h-full bg-garnet transition-[width] duration-[1200ms] ease-out" style={{ width: on ? `${v}%` : 0 }} /></div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-ink/50">Career placement rates as reported by the Moore School.</p>

        <div className="mt-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h3 className="font-display text-4xl tracking-tight">Placements</h3>
          <p className="text-ink/60 max-w-md">Every firm where scholars and alumni have worked, ranked by tier, then by number of scholars. Click a firm to see who worked there.</p>
        </div>
        <div className="mt-8 relative max-w-xl">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search a company, e.g. Goldman Sachs" className="w-full h-12 pl-11 pr-4 rounded-lg border border-gray-200 bg-white text-[15px] placeholder:text-ink/40 focus:outline-none focus:border-ink/40" />
        </div>
        {q.trim() && (() => { const hits = all.filter(f => norm(f).includes(norm(q))); return (
          <p className="mt-3 text-sm text-ink/60">{hits.length ? `${hits.length} firm${hits.length > 1 ? 's' : ''} with Finance Scholars placements` : `No Finance Scholars placements found at "${q.trim()}" yet.`}</p>
        ) })()}
        <div className="mt-6 grid grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
          {all.filter(f => !q.trim() || norm(f).includes(norm(q))).map(f => (
            <button key={f} aria-label={f} title={f} onClick={() => setFirmOpen(f)} className="group relative bg-white border border-gray-200 hover:border-gray-400 hover:shadow-sm transition-all duration-200 h-20 sm:h-28 flex items-center justify-center px-3 sm:px-6 overflow-hidden">
              {count(f) > 0 && <span className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 text-[10px] sm:text-[11px] font-medium bg-mist text-ink/60 rounded-full px-1.5 sm:px-2 py-0.5">{count(f)}</span>}
              <Logo f={f} />
            </button>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h3 className="font-display text-4xl tracking-tight">Summer 2027 offers</h3>
          <p className="text-ink/60 max-w-md">Current scholars with summer 2027 internships, from their LinkedIn profiles.</p>
        </div>
        <div className="mt-6 grid md:grid-cols-2 gap-x-10 border-t border-gray-200">
          {offers.map(({ p, e }, i) => (
            <button key={i} onClick={() => onOpen(p)} className="flex items-center gap-4 py-4 border-b border-gray-200 text-left group">
              <div className="w-12 h-12 flex-none rounded-full overflow-hidden bg-mist"><Photo p={p} className="grayscale group-hover:grayscale-0 transition-all" /></div>
              <div className="min-w-0 flex-1">
                <div className="font-medium">{p.name} <span className="text-ink/40 font-normal text-sm">· Class of {p.year}</span></div>
                <div className="text-[13px] text-ink/60 truncate">{e.title.replace(/^Incoming (Summer )?2027 /, '').replace(/^Incoming /, '')}</div>
              </div>
              <div className="text-sm font-medium text-right">{e.firm}</div>
            </button>
          ))}
        </div>
      </div>
      <FirmPanel name={firmOpen} rows={firmOpen ? firms.get(firmOpen) || [] : []} onClose={() => setFirmOpen(null)} onOpen={openPerson} />
    </section>
  )
}

function Apply() {
  const steps = [
    ['Send your materials', 'Email a resume, a one-page statement explaining why you should be admitted, and your transcript to financescholars@moore.sc.edu.'],
    ['Interview on campus', 'Finance faculty review applications and invite candidates to interview with faculty and current Finance Scholars.'],
    ['Interview with an alum', 'A smaller group interviews virtually with an alumnus. About 30 students are selected for the January start.'],
  ]
  return (
    <section id="apply" className="px-6 sm:px-10 md:px-14 py-16 md:py-24 max-w-[1400px] mx-auto">
      <div className="bg-ink text-white p-8 md:p-12 mb-12 grid md:grid-cols-[1fr_auto] gap-6 items-center">
        <div>
          <div className="text-white/60 text-sm">Next application round</div>
          <div className="mt-2 font-display text-3xl md:text-5xl tracking-tight">Fall 2027, for the Class of 2030</div>
          <p className="mt-4 text-white/70 max-w-2xl leading-relaxed">Current freshmen apply in the second half of the fall 2027 semester to start the program in January 2028.</p>
        </div>
        <a href="https://sc.edu/study/colleges_schools/moore/study/finance/finance_scholars.php" target="_blank" rel="noopener" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-white text-ink text-sm font-medium rounded-lg hover:bg-white/90 transition-colors duration-200 whitespace-nowrap">Official page</a>
      </div>
      <SectionHead>
        <p className="max-w-md text-ink/70 leading-relaxed">Applicants must have completed FINA 363 by January and plan to take all courses required for the finance major. The process runs in the second half of the fall semester.</p>
      </SectionHead>
      <div className="grid md:grid-cols-3 gap-3">
        {steps.map(([t, d], i) => (
          <div key={t} className="bg-mist p-7 md:p-9">
            <div className="text-sm text-ink/40">0{i + 1}</div>
            <h3 className="mt-6 font-display text-2xl tracking-tight">{t}</h3>
            <p className="mt-3 text-ink/70 leading-relaxed text-[15px]">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-gray-200 pt-8">
        <p className="text-ink/70 max-w-xl">This year's round for the Class of 2029 closed October 20, 2026, with final decisions expected by December 16, 2026. Watch the official page for next year's exact deadline.</p>
        <a href="mailto:financescholars@moore.sc.edu" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-ink text-white text-sm font-medium rounded-lg hover:bg-ink/90 transition-colors duration-200">
          financescholars@moore.sc.edu
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0b0909] text-white/60 text-sm">
      <div className="px-6 sm:px-10 md:px-14 py-16 max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div>
          <img src="logo-white.png" alt="Carolina Finance Scholars" className="w-44 sm:w-56 h-auto" />
          <p className="mt-6 max-w-xs leading-relaxed">Built by Carolina Finance Scholars as part of the Moore Finance Portfolio. Not an official University of South Carolina website.</p>
        </div>
        <div className="grid grid-cols-1 sm:flex gap-10 sm:gap-16">
          <div className="grid grid-cols-2 sm:block gap-x-6 gap-y-2.5 sm:space-y-2.5">
            <div className="col-span-2 text-white font-medium mb-1 sm:mb-3">Site</div>
            {[['Scholars', '#/finance-scholars/scholars'], ['Alumni', '#/finance-scholars/alumni'], ['Program', '#/finance-scholars/program'], ['Placements', '#/finance-scholars/placements'], ['Apply', '#/finance-scholars/apply']].map(([l, h]) => <a key={h} href={h} className="block hover:text-white transition-colors">{l}</a>)}
          </div>
          <div className="space-y-2.5">
            <div className="text-white font-medium mb-3">Contact</div>
            <a href="#/" className="flex items-center gap-1.5 text-white hover:text-white/80 transition-colors"><ArrowLeft className="w-3.5 h-3.5" /> Moore Finance Portfolio</a>
            <a href="mailto:financescholars@moore.sc.edu" className="block hover:text-white transition-colors">financescholars@moore.sc.edu</a>
            <a href="mailto:brandon.mendez@moore.sc.edu" className="block hover:text-white transition-colors">Brandon Mendez<span className="hidden sm:inline"> · </span><br className="sm:hidden" />brandon.mendez@moore.sc.edu</a>
            <a href="https://sc.edu/study/colleges_schools/moore/study/finance/finance_scholars.php" target="_blank" rel="noopener" className="block hover:text-white transition-colors">Official program page</a>
            <a href="https://www.linkedin.com/groups/17769002/" target="_blank" rel="noopener" className="block hover:text-white transition-colors">LinkedIn group</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Profile({ p, onClose }: { p: Person | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (p) ref.current?.showModal(); else ref.current?.close() }, [p])
  return (
    <dialog ref={ref} onClose={onClose} onClick={e => { if (e.target === ref.current) onClose() }} className="p-0 w-[min(440px,92vw)] max-h-[90vh] bg-white text-ink rounded-2xl shadow-2xl">
      {p && (
        <div>
          <div className="h-[260px] sm:h-[300px] overflow-hidden"><Photo p={p} className="!aspect-auto h-full !object-[center_22%]" /></div>
          <div className="p-7">
            <div className="text-[13px] font-medium text-garnet">{p.year ? `Class of ${p.year}` : "Alum"}</div>
            <h3 className="mt-1 font-display text-3xl tracking-tight">{p.name}</h3>
            {(p.bio || p.headline) && <p className="mt-3 text-ink/75 leading-relaxed text-[15px]">{p.bio || p.headline}</p>}
            {!!p.exp?.length && (
              <ul className="mt-5 border-t border-gray-100 divide-y divide-gray-100">
                {p.exp.map((e, i) => (
                  <li key={i} className="py-2.5 flex justify-between gap-4 text-sm">
                    <span><span className="font-semibold text-ink">{e.firm}</span><span className="block text-ink/60 text-[13px] leading-snug">{cleanTitle(e.title) || (e.status === 'incoming' ? 'Summer Analyst' : '')}</span></span>
                    <span className="text-ink/45 text-[12px] whitespace-nowrap">{e.when}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 flex gap-2">
              <a href={p.url} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 px-5 py-3 bg-ink text-white text-sm font-medium rounded-lg hover:bg-ink/90 transition-colors duration-200">{p.url.includes('linkedin.com') ? 'View LinkedIn' : 'View source'}</a>
              <button onClick={onClose} className="px-5 py-3 bg-mist text-sm font-medium rounded-lg hover:bg-[#eaeaea] transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

function Home({ data }: { data: Data }) {
  const best = (p: Person) => (p.exp || []).filter(e => e.firm !== 'University of South Carolina')
    .map(e => ({ e, s: tier(e.firm) * 3 + (e.status === 'past' ? 1 : 0) })).sort((a, b) => a.s - b.s)[0]
  const recent = data.scholars.filter(p => p.photo && p.year === 2028 && best(p))
    .sort((a, b) => best(a)!.s - best(b)!.s || a.year! - b.year! || byName(a, b)).slice(0, 10)
  const cards = [
    ['Program', 'Boot camp, advanced sections of FINA 365, 469 and 470, and five 1-credit practicums.', '#/finance-scholars/program'],
    ['Placements', 'Banking, consulting and asset management, with recent placements across the Street.', '#/finance-scholars/placements'],
    ['Alumni', 'Program graduates by class year, with where they work now.', '#/finance-scholars/alumni'],
  ]
  return (
    <>
      <Hero data={data} />
      <section className="px-6 sm:px-10 md:px-14 py-20 md:py-28 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div><h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05]">Featured scholars</h2><p className="mt-3 text-ink/60">Featured placements from the Class of 2028.</p></div>
          <a href="#/finance-scholars/scholars" className="group inline-flex items-center gap-2 text-sm font-medium">See all {data.scholars.length} scholars <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" /></a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {recent.map(p => (
            <a key={p.url} href="#/finance-scholars/scholars" className="group flex flex-col self-start w-full">
              <div className="w-full overflow-hidden bg-mist"><Photo p={p} className="grayscale group-hover:grayscale-0 transition-all duration-500" /></div>
              <div className="mt-2.5 text-[13px] font-medium text-garnet">Class of {p.year}</div>
              <div className="font-medium leading-snug">{p.name}</div>
              <div className="mt-0.5 text-[13px] text-ink/55 leading-snug">{best(p)!.e.status === 'past' ? 'Interned at ' : best(p)!.e.status === 'now' ? '' : 'Incoming, '}{best(p)!.e.firm}</div>
            </a>
          ))}
        </div>
      </section>
      <section className="bg-mist">
        <div className="px-6 sm:px-10 md:px-14 py-20 md:py-28 max-w-[1400px] mx-auto grid md:grid-cols-3 gap-3">
          {cards.map(([t, d, h]) => (
            <a key={t} href={h} className="group bg-white p-6 sm:p-8 md:p-10 flex flex-col sm:min-h-[240px] hover:shadow-sm transition-shadow">
              <h3 className="font-display text-3xl tracking-tight">{t}</h3>
              <p className="mt-3 text-ink/70 leading-relaxed">{d}</p>
              <span className="mt-auto pt-5 sm:pt-8 inline-flex items-center gap-2 text-sm font-medium">Open <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all duration-200" /></span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}

/* =====================================================================
   Moore Finance Portfolio: hub, club directory and club pages
   ===================================================================== */

const clubHref = (c: Club) => `#/club/${c.slug}`
const monogram = (c: Club) => c.short || c.name.replace(/^The /, '').split(/\s+/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).join('').slice(0, 4)

function ClubLogo({ c, className = '', size = 'md', eager = false }: { c: Club; className?: string; size?: 'sm' | 'md' | 'lg'; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  const txt = size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-sm' : 'text-xl'
  if (c.logo && !failed)
    return <img src={c.logo} alt={`${c.name} logo`} loading={eager ? 'eager' : 'lazy'} draggable={false} onError={() => setFailed(true)} className={'object-contain min-w-0 min-h-0 max-w-full max-h-full ' + className} />
  return <div className={`grid place-items-center font-display text-garnet tracking-tight ${txt} ${className}`}>{monogram(c)}</div>
}

/* ---------- Rotating globe of club logos (decorative) ---------- */
const GLOBE_STEP = 20 // degrees between rows and columns
const GLOBE = (() => {
  // one entry per distinct logo image (e.g. CFIA and FFA share a logo)
  const pool = [...new Map(CLUBS.filter(c => c.logo).map(c => [c.logo, c])).values()]
  const out: { c: Club; lat: number; lon: number }[] = []
  let k = 0
  const near = (a: number, b: number) => { const d = Math.abs(((a - b) % 360 + 540) % 360 - 180); return d < GLOBE_STEP * 1.6 }
  for (let lat = -60; lat <= 80; lat += GLOBE_STEP) { // no tiles on the top pole
    const n = Math.max(4, Math.round((360 * Math.cos(lat * Math.PI / 180)) / GLOBE_STEP))
    const row: { c: Club; lat: number; lon: number }[] = []
    for (let j = 0; j < n; j++) {
      const lon = (360 / n) * j + (lat / GLOBE_STEP) * 9
      // logos already used by touching tiles: this row and the row above
      const taken = new Set([...row.filter(t => near(t.lon, lon)), ...out.filter(t => t.lat === lat - GLOBE_STEP && near(t.lon, lon))].map(t => t.c.logo))
      if (j === n - 1 && row[0]) taken.add(row[0].c.logo) // row wraps around
      let c = pool[k % pool.length], tries = 0
      while (taken.has(c.logo) && tries++ < pool.length) c = pool[++k % pool.length]
      k += 7
      row.push({ c, lat, lon })
    }
    out.push(...row)
  }
  return out
})()

function LogoSphere() {
  const wrap = useRef<HTMLDivElement>(null)
  const ball = useRef<HTMLDivElement>(null)
  const tiles = useRef<(HTMLDivElement | null)[]>([])
  const [dims, setDims] = useState({ R: 240, tile: 70 })

  useEffect(() => {
    const el = wrap.current; if (!el) return
    const ro = new ResizeObserver(() => {
      const R = Math.min(el.clientWidth, el.clientHeight) * 0.44
      setDims({ R, tile: R * (GLOBE_STEP * Math.PI / 180) * 0.84 })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pitch = -12, rad = Math.PI / 180
    let yaw = 20, raf = 0
    const frame = () => {
      if (!reduce) yaw = (yaw + 0.08) % 360
      if (ball.current) ball.current.style.transform = `rotateX(${pitch}deg) rotateY(${yaw}deg)`
      GLOBE.forEach(({ lat, lon }, i) => {
        const t = tiles.current[i]; if (!t) return
        // 1 = facing the viewer, 0 = on the edge: fade tiles as they turn away
        const a = (lon + yaw) * rad, l = lat * rad, p = pitch * rad
        const z = Math.cos(l) * Math.cos(a) * Math.cos(p) + Math.sin(l) * Math.sin(p)
        const f = Math.min(1, Math.max(0, (z - 0.3) / 0.4))
        t.style.opacity = String(f)
        t.style.filter = `brightness(${0.4 + 0.42 * f})`
      })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0 select-none" style={{ perspective: `${Math.round(dims.R * 4.5)}px` }} aria-hidden="true">
      <div ref={ball} className="absolute left-1/2 top-1/2" style={{ transformStyle: 'preserve-3d' }}>
        {GLOBE.map(({ c, lat, lon }, i) => (
          <div key={i} ref={el => { tiles.current[i] = el }}
            className="absolute rounded-[12%] overflow-hidden grid place-items-center p-[9%] [backface-visibility:hidden] shadow-[0_10px_24px_-10px_rgba(0,0,0,.9)] ring-1 ring-white/10"
            style={{ background: c.logoBg, width: dims.tile, height: dims.tile, left: -dims.tile / 2, top: -dims.tile / 2, transform: `rotateY(${lon}deg) rotateX(${-lat}deg) translateZ(${dims.R}px)` }}>
            <ClubLogo c={c} size="sm" eager className="w-full h-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

function PortfolioHero() {
  const counts = useMemo(() => CATEGORIES.map(k => [k, CLUBS.filter(c => c.category === k).length] as const), [])
  return (
    <section className="relative bg-[#0b0909] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(115,0,10,.45),transparent_60%)]" />
      <div className="relative h-[min(100svh,640px)] min-h-[580px] sm:h-[100svh] sm:min-h-[640px] sm:max-h-[1000px] flex items-center justify-center overflow-hidden">
        <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 aspect-square w-[min(100vw,80svh)] sm:w-[min(110vw,92svh,980px)]">
          <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(115,0,10,.35),transparent_70%)] blur-2xl" />
          <LogoSphere />
        </div>
        <div className="pointer-events-none absolute inset-0 hidden sm:block bg-[radial-gradient(ellipse_46%_30%_at_50%_52%,rgba(11,9,9,.9),rgba(11,9,9,.6)_55%,transparent_85%)]" />
        <div className="pointer-events-none absolute inset-0 sm:hidden bg-[radial-gradient(ellipse_75%_30%_at_50%_50%,rgba(11,9,9,.88),rgba(11,9,9,.55)_60%,transparent_100%)]" />
        <div className="relative text-center px-6 pt-6 sm:pt-10">
          <div className="flex items-center justify-center gap-3 text-sm text-white/70"><span className="w-8 h-px bg-garnet" />Darla Moore School of Business<span className="w-8 h-px bg-garnet" /></div>
          <h1 className="mt-6 font-display text-[44px] sm:text-6xl xl:text-[80px] tracking-tight leading-[1.03] max-w-4xl mx-auto [text-shadow:0_4px_30px_rgba(0,0,0,.6)]">Every finance club at the Moore School.</h1>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="#/clubs" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-white text-ink text-sm font-medium rounded-lg hover:bg-white/90 transition-colors">Explore the Portfolio</a>
            <a href={FS} className="px-6 py-3.5 border border-white/25 text-white text-sm font-medium rounded-lg bg-[#0b0909]/60 backdrop-blur-sm hover:bg-[#0b0909]/80 transition-colors">Finance Scholars</a>
          </div>
        </div>
      </div>
      <div className="relative bg-white text-ink border-t border-gray-200">
        <div className="px-6 sm:px-10 md:px-14 py-6 max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-7 gap-x-6 gap-y-5">
          <a href="#/clubs" className="group col-span-2 md:col-span-1 flex md:block items-baseline gap-3 pb-4 md:pb-0 border-b md:border-0 border-gray-200">
            <div className="font-display text-3xl tracking-tight text-garnet">{CLUBS.length}</div>
            <div className="text-[13px] text-ink/55">Total clubs</div>
          </a>
          {counts.map(([k, n]) => (
            <a key={k} href={`#/clubs?c=${encodeURIComponent(k)}`} className="group">
              <div className="font-display text-3xl tracking-tight group-hover:text-garnet transition-colors">{n}</div>
              <div className="text-[13px] text-ink/55 leading-snug">{k}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClubCard({ c, i = 0 }: { c: Club; i?: number }) {
  return (
    <a href={clubHref(c)} className="group rise bg-white border border-gray-200 hover:border-gray-400 hover:shadow-sm transition-all duration-200 p-4 sm:p-6 flex sm:flex-col items-center sm:items-stretch gap-4 sm:gap-0 sm:min-h-[250px]" style={{ animationDelay: `${Math.min(i * 25, 400)}ms` }}>
      <div className="flex-none sm:flex sm:items-start sm:justify-between sm:gap-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 flex-none border border-gray-100 rounded-lg p-1.5 grid place-items-center" style={{ background: c.logoBg }}><ClubLogo c={c} size="sm" className="w-full h-full sm:grayscale group-hover:grayscale-0 transition-[filter] duration-300" /></div>
        <span className="hidden sm:inline text-[11px] font-medium rounded-full px-2.5 py-1 bg-mist text-ink/60 whitespace-nowrap">{c.category}</span>
      </div>
      <div className="min-w-0 flex-1 sm:flex-none">
        <h3 className="sm:mt-5 font-display text-lg sm:text-2xl tracking-tight leading-tight">{c.name}</h3>
        <p className="mt-1 sm:mt-2 text-[14px] text-ink/65 leading-relaxed">{c.tagline}</p>
        {c.membership && <p className="mt-2 text-xs font-medium text-garnet">{c.membership}</p>}
      </div>
      <span className="hidden sm:inline-flex mt-auto pt-6 items-center gap-2 text-sm font-medium">
        {c.board.length ? `Board of ${c.board.length}` : 'Overview'}
      </span>
    </a>
  )
}

function ScholarsFeature({ data }: { data: Data }) {
  const faces = data.scholars.filter(p => p.photo).slice(0, 6)
  return (
    <section className="px-6 sm:px-10 md:px-14 pb-4 max-w-[1400px] mx-auto">
      <a href={FS} className="group relative block bg-[#0b0909] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_0%,rgba(115,0,10,.5),transparent_60%)]" />
        <img src="gc-white.png" alt="" aria-hidden="true" className="absolute -right-10 -bottom-16 w-[420px] opacity-[0.05] pointer-events-none" />
        <div className="relative p-6 sm:p-8 md:p-12 grid lg:grid-cols-[1.3fr_1fr] gap-8 sm:gap-10 items-center">
          <div>
            <div className="text-[13px] font-medium text-white/60">Featured program</div>
            <h2 className="mt-3 font-display text-[32px] sm:text-4xl md:text-5xl tracking-tight leading-[1.05]">Carolina Finance Scholars</h2>
            <p className="mt-4 text-white/70 max-w-xl leading-relaxed">The full Scholars directory lives here: {data.scholars.length} current scholars, {data.alumni.length} alumni, the program timeline and placements firm by firm.</p>
            <span className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 bg-white text-ink text-sm font-medium rounded-lg group-hover:bg-white/90 transition-colors">Open Finance Scholars</span>
          </div>
          <div className="grid grid-cols-3 gap-2 max-w-[360px] lg:ml-auto">
            {faces.map(p => <div key={p.url} className="overflow-hidden"><Photo p={p} className="grayscale group-hover:grayscale-0 transition-all duration-500" /></div>)}
          </div>
        </div>
      </a>
    </section>
  )
}

function PortfolioHome({ data }: { data: Data }) {
  return (
    <>
      <PortfolioHero />
      <section className="px-6 sm:px-10 md:px-14 pt-14 md:pt-28 pb-10 sm:pb-16 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
          <div><h2 className="font-display text-[34px] sm:text-5xl md:text-6xl tracking-tight leading-[1.05]">Where to start</h2><p className="mt-3 text-ink/60 max-w-lg">The programs and funds most finance students look at first.</p></div>
          <a href="#/clubs" className="group inline-flex items-center gap-2 text-sm font-medium">See all {CLUBS.length} <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" /></a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {['cfia', 'freshman-finance-academy', 'carolina-fund', 'garnet-fund'].map((s, i) => <ClubCard key={s} c={CLUBS.find(c => c.slug === s)!} i={i} />)}
        </div>
      </section>
      <ScholarsFeature data={data} />
      <section className="bg-mist mt-12 md:mt-24">
        <div className="px-6 sm:px-10 md:px-14 py-14 md:py-28 max-w-[1400px] mx-auto">
          <h2 className="font-display text-[34px] sm:text-5xl tracking-tight">By focus</h2>
          <div className="mt-6 sm:mt-10 border-t border-gray-300/70">
            {CATEGORIES.map(k => {
              const list = CLUBS.filter(c => c.category === k)
              return (
                <div key={k} className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)] gap-4 md:gap-10 py-6 sm:py-8 border-b border-gray-300/70">
                  <a href={`#/clubs?c=${encodeURIComponent(k)}`} className="group">
                    <h3 className="font-display text-2xl sm:text-3xl tracking-tight group-hover:text-garnet transition-colors">{k}</h3>
                    <div className="mt-1 text-sm text-ink/50">{list.length} {list.length === 1 ? 'club' : 'clubs'}</div>
                  </a>
                  <div className="min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
                    {list.map(c => (
                      <a key={c.slug} href={clubHref(c)} className="group flex items-center gap-3.5 min-w-0">
                        <div className="w-11 h-11 flex-none rounded-lg p-1 grid place-items-center" style={{ background: c.logoBg }}><ClubLogo c={c} size="sm" className="w-full h-full grayscale group-hover:grayscale-0 transition-[filter]" /></div>
                        <div className="min-w-0 font-medium leading-snug group-hover:underline underline-offset-2">{c.name}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

const PINNED = ['finance-scholars', 'freshman-finance-academy', 'garnet-fund', 'carolina-fund', 'cfia', 'smif', 'gamecock-consulting', 'alpha-kappa-psi', 'delta-sigma-pi', 'sigma-omega-upsilon', 'cif']
// the nine pinned clubs come first in this exact order; everyone else is shuffled once per page load
const shuffle = <T,>(a: T[]) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const PORTFOLIO_ORDER = [
  ...PINNED.map(slug => CLUBS.find(c => c.slug === slug)!),
  ...shuffle(CLUBS.filter(c => !PINNED.includes(c.slug))),
]

function ClubsPage() {
  const initial = decodeURIComponent((location.hash.split('?c=')[1] || '')) as Category | ''
  const [cat, setCat] = useState<Category | 'all'>(CATEGORIES.includes(initial as Category) ? initial as Category : 'all')
  const [q, setQ] = useState('')
  const f = q.trim().toLowerCase()
  const shown = PORTFOLIO_ORDER.filter(c => (cat === 'all' || c.category === cat) && (!f || [c.name, c.short, c.tagline, ...c.focus].join(' ').toLowerCase().includes(f)))
  return (
    <section className="px-6 sm:px-10 md:px-14 py-10 md:py-24 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 sm:mb-10">
        <div role="tablist" className="flex flex-wrap gap-1.5">
          {(['all', ...CATEGORIES] as const).map(k => (
            <button key={k} role="tab" aria-selected={cat === k} onClick={() => setCat(k)}
              className={`flex-none whitespace-nowrap px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${cat === k ? 'bg-ink text-white' : 'bg-mist text-ink/70 hover:bg-[#eaeaea]'}`}>
              {k === 'all' ? `All ${CLUBS.length}` : k}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={e => setQ(e.target.value)} type="search" placeholder="Search clubs or focus areas" className="w-full h-12 pl-11 pr-4 rounded-lg border border-gray-200 bg-white text-[15px] placeholder:text-ink/40 focus:outline-none focus:border-ink/40" />
        </div>
      </div>
      {shown.length === 0 && <p className="text-ink/60">No clubs match “{q}”.</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3">
        {shown.map((c, i) => <ClubCard key={c.slug} c={c} i={i} />)}
      </div>
    </section>
  )
}

function usePeople(data: Data) {
  return useMemo(() => {
    const m = new Map<string, Person>()
    for (const p of [...data.scholars, ...data.alumni]) {
      const clean = p.name.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
      m.set(clean, p)
      const nick = p.name.match(/\((.*?)\)/)?.[1]
      if (nick) m.set(`${nick} ${surname(p.name)}`.toLowerCase(), p)
    }
    return m
  }, [data])
}

function ClubPage({ c, data, onOpen }: { c: Club; data: Data; onOpen: (p: Person) => void }) {
  const people = usePeople(data)
  const idx = CLUBS.indexOf(c)
  const next = CLUBS[(idx + 1) % CLUBS.length], prev = CLUBS[(idx - 1 + CLUBS.length) % CLUBS.length]
  const ext = (h: string) => !h.startsWith('#')
  const joinLink = c.joinByEmail && c.email
    ? { label: 'Email the organizers', href: 'mailto:' + c.email }
    : c.joinLink ?? c.primary
  return (
    <>
      <header className="relative bg-[#0b0909] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(115,0,10,.45),transparent_60%)]" />
        <img src="gc-white.png" alt="" aria-hidden="true" className="absolute -right-16 -bottom-24 w-[520px] opacity-[0.05] pointer-events-none" />
        <div className="relative px-6 sm:px-10 md:px-14 pt-24 pb-10 md:pt-40 md:pb-20 max-w-[1400px] mx-auto">
          <a href="#/clubs" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" /> The Portfolio</a>
          <div className="mt-6 sm:mt-8 flex flex-row items-center md:items-end gap-5 md:gap-10">
            <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 flex-none rounded-2xl p-2 sm:p-3 shadow-2xl grid place-items-center" style={{ background: c.logoBg }}><ClubLogo c={c} size="lg" className="w-full h-full rounded-lg" /></div>
            <div className="min-w-0">
              <div className="text-[13px] font-medium text-white/60">{c.category}{c.short ? ` · ${c.short}` : ''}</div>
              <h1 className="mt-1 sm:mt-2 font-display text-[28px] sm:text-5xl md:text-6xl tracking-tighter leading-[1.08]">{c.name}</h1>
              <p className="hidden sm:block mt-4 max-w-2xl text-white/70 leading-relaxed md:text-lg">{c.tagline}</p>
            </div>
          </div>
          <p className="sm:hidden mt-5 text-white/70 leading-relaxed">{c.tagline}</p>
          <div className="mt-6 sm:mt-10 flex flex-wrap gap-2 sm:gap-3">
            <a href={c.primary.href} {...(ext(c.primary.href) ? { target: '_blank', rel: 'noopener' } : {})} className="group inline-flex items-center gap-2 px-6 py-3.5 bg-white text-ink text-sm font-medium rounded-lg hover:bg-white/90 transition-colors">
              {c.primary.label}
            </a>
            {c.links.map(l => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener" className="px-4 sm:px-5 py-3 sm:py-3.5 border border-white/20 text-white text-sm font-medium rounded-lg hover:bg-white/[0.06] transition-colors">{l.label}</a>
            ))}
          </div>
        </div>
      </header>

      <section className="px-6 sm:px-10 md:px-14 py-12 md:py-24 max-w-[1400px] mx-auto grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-20">
        <div>
          <h2 className="font-display text-3xl sm:text-5xl tracking-tight">Overview</h2>
          <div className="mt-5 sm:mt-6 space-y-4 text-ink/75 leading-relaxed text-base sm:text-[17px] max-w-2xl">{c.overview.map((t, i) => <p key={i}>{t}</p>)}</div>
          <div className="mt-8 flex flex-wrap gap-2">{c.focus.map(t => <span key={t} className="text-[13px] font-medium rounded-full px-3 py-1.5 bg-garnet/10 text-garnet">{t}</span>)}</div>
        </div>
        <aside className="order-first lg:order-none bg-mist p-6 md:p-8 self-start">
          <h2 className="font-display text-2xl tracking-tight">How to join</h2>
          <p className="mt-3 text-[15px] text-ink/80 leading-relaxed">{c.join}</p>
          <a href={joinLink.href} {...(joinLink.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
            className="mt-4 inline-flex items-center rounded-lg bg-ink px-4 py-3 text-sm font-medium text-white hover:bg-ink/90">{joinLink.label}</a>
          <dl className="mt-6 space-y-5 text-[15px]">
            {c.meets && <div><dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-garnet">Meets</dt><dd className="mt-1 text-ink/80">{c.meets}</dd></div>}
            {c.email && <div><dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-garnet">Contact</dt><dd className="mt-1"><a href={`mailto:${c.email}`} className="inline-flex items-start gap-2 text-ink/80 hover:text-ink [overflow-wrap:anywhere]"><Mail className="w-4 h-4 flex-none mt-1" />{c.email}</a></dd></div>}
            <div><dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-garnet">Website</dt><dd className="mt-1"><a href={c.primary.href} {...(ext(c.primary.href) ? { target: '_blank', rel: 'noopener' } : {})} className="text-ink/80 hover:text-ink underline underline-offset-2 break-all">{ext(c.primary.href) ? c.primary.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : 'Finance Scholars section'}</a></dd></div>
          </dl>
        </aside>
      </section>

      <section className="bg-mist">
        <div className="px-6 sm:px-10 md:px-14 py-12 md:py-24 max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 mb-8 sm:mb-10">
            <h2 className="font-display text-3xl sm:text-5xl tracking-tight">{c.slug === 'finance-scholars' || c.slug === 'smif' ? 'Leadership' : 'Current board'}</h2>
            <p className="text-[13px] text-ink/50">Source: {c.boardSource}</p>
          </div>
          {c.board.length === 0 && <p className="text-ink/60 max-w-lg">No student board is published for this one. Use the link above for the latest contacts.</p>}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-3 sm:gap-x-5 gap-y-6 sm:gap-y-8">
            {c.board.map((o, i) => {
              const p = people.get(o.name.toLowerCase())
              const inner = (
                <>
                  <div className="w-full overflow-hidden bg-white">
                    {p?.photo ? <Photo p={p} className="grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500" />
                      : <div className="aspect-square w-full grid place-items-center bg-white text-ink/30 font-display text-4xl">{initials(o.name)}</div>}
                  </div>
                  <div className="mt-3 text-[13px] font-medium text-garnet">{o.role}</div>
                  <div className="mt-0.5 font-medium leading-snug">{o.name}</div>
                  {p && <div className="mt-0.5 text-[12px] text-ink/45">Finance Scholar{p.year ? `, Class of ${p.year}` : ''}</div>}
                </>
              )
              return p
                ? <button key={i} onClick={() => onOpen(p)} className="group text-left flex flex-col self-start w-full rise" style={{ animationDelay: `${i * 30}ms` }}>{inner}</button>
                : <div key={i} className="flex flex-col self-start w-full rise" style={{ animationDelay: `${i * 30}ms` }}>{inner}</div>
            })}
          </div>
        </div>
      </section>

      <nav className="px-6 sm:px-10 md:px-14 py-10 max-w-[1400px] mx-auto grid grid-cols-2 gap-4 border-t border-gray-200">
        <a href={clubHref(prev)} className="group"><div className="text-[13px] text-ink/50 inline-flex items-center gap-1.5"><ArrowLeft className="w-3.5 h-3.5" /> Previous</div><div className="mt-1 font-display text-base sm:text-xl md:text-2xl leading-tight tracking-tight group-hover:text-garnet transition-colors">{prev.name}</div></a>
        <a href={clubHref(next)} className="group text-right"><div className="text-[13px] text-ink/50 inline-flex items-center gap-1.5">Next <ArrowRight className="w-3.5 h-3.5" /></div><div className="mt-1 font-display text-base sm:text-xl md:text-2xl leading-tight tracking-tight group-hover:text-garnet transition-colors">{next.name}</div></a>
      </nav>
    </>
  )
}

function PortfolioFooter() {
  return (
    <footer className="bg-[#0b0909] text-white/60 text-sm">
      <div className="px-6 sm:px-10 md:px-14 py-16 max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div>
          <Wordmark dark />
          <p className="mt-6 max-w-xs leading-relaxed">A student-built guide to finance clubs and programs at the Darla Moore School of Business. Not an official University of South Carolina website. Boards are from Garnet Gate and club sites, December 2026.</p>
        </div>
        <div className="grid grid-cols-2 sm:flex gap-10 sm:gap-16">
          {CATEGORIES.slice(0, 3).map(k => (
            <div key={k} className="space-y-2.5">
              <div className="text-white font-medium mb-3">{k}</div>
              {CLUBS.filter(c => c.category === k).slice(0, 6).map(c => <a key={c.slug} href={clubHref(c)} className="block hover:text-white transition-colors">{c.short || c.name}</a>)}
            </div>
          ))}
          <div className="space-y-2.5">
            <div className="text-white font-medium mb-3">Site</div>
            <a href="#/clubs" className="block hover:text-white transition-colors">The Portfolio</a>
            <a href={FS} className="block hover:text-white transition-colors">Finance Scholars</a>
            <a href="https://garnetgate.sa.sc.edu/organizations" target="_blank" rel="noopener" className="block hover:text-white transition-colors">Garnet Gate</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

const useRoute = () => {
  const get = () => '/' + location.hash.replace(/^#\/?/, '').split('?')[0]
  const [r, setR] = useState(get)
  useEffect(() => { const on = () => { setR(get()); window.scrollTo(0, 0) }; addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  return r
}

let introSeen = false
function Intro({ ready, scholars = typeof location !== 'undefined' && location.hash.startsWith('#/finance-scholars'), force = false, minMs = 1500 }: { ready: boolean; scholars?: boolean; force?: boolean; minMs?: number }) {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [phase, setPhase] = useState<'show' | 'out' | 'gone'>(() => (introSeen && !force) || reduce ? 'gone' : 'show')
  const [minDone, setMinDone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMinDone(true), minMs); return () => clearTimeout(t) }, [minMs])
  useEffect(() => {
    if (phase !== 'show' || !ready || !minDone) return
    introSeen = true
    setPhase('out')
  }, [ready, minDone, phase])
  useEffect(() => {
    if (phase !== 'out') return
    const t = setTimeout(() => setPhase('gone'), 900)
    return () => clearTimeout(t)
  }, [phase])
  useEffect(() => { document.documentElement.style.overflow = phase === 'gone' ? '' : 'hidden' }, [phase])
  if (phase === 'gone') return null
  return (
    <div aria-hidden="true" className={`fixed inset-0 z-[100] grid place-items-center bg-[#0b0909] transition-opacity duration-[900ms] ease-out ${phase === 'out' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(115,0,10,.35),transparent_60%)]" />
      <div className={`relative flex flex-col items-center transition-transform duration-[900ms] ease-out ${phase === 'out' ? 'scale-[1.04]' : 'scale-100'}`}>
        {scholars
          ? <img src="logo-white.png" alt="" className="intro-logo w-[min(320px,62vw)] h-auto" />
          : <div className="intro-logo scale-[1.6] sm:scale-[2]"><Wordmark dark /></div>}
        <div className="intro-line mt-8 h-px bg-white/35" />
      </div>
    </div>
  )
}

function Site({ onReady }: { onReady: () => void }) {
  const [data, setData] = useState<Data | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [dim, setDim] = useState(false)
  const [open, setOpen] = useState<Person | null>(null)
  const route = useRoute()
  const [fsIntro, setFsIntro] = useState(0)
  const prevRoute = useRef(route)
  useEffect(() => {
    const was = prevRoute.current.startsWith('/finance-scholars'), now = route.startsWith('/finance-scholars')
    if (now && !was) setFsIntro(k => k + 1)
    prevRoute.current = route
  }, [route])
  useEffect(() => { fetch('data.json').then(r => r.json()).then(d => { setData(d); onReady() }) }, [])
  useEffect(() => {
    const on = () => { setScrolled(window.scrollY > (route === '/' || route === '/finance-scholars' ? window.innerHeight * 0.95 : 220)); setDim(window.scrollY > 20) }
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [route])
  useEffect(() => {
    const t: Record<string, string> = { '/finance-scholars': 'Finance Scholars', '/finance-scholars/scholars': 'Scholars', '/finance-scholars/alumni': 'Alumni', '/finance-scholars/program': 'Program', '/finance-scholars/placements': 'Placements', '/finance-scholars/apply': 'Apply', '/clubs': 'The Portfolio' }
    const club = route.startsWith('/club/') ? CLUBS.find(c => c.slug === route.slice(6)) : null
    document.title = club ? `${club.name} | Moore Finance Portfolio` : t[route] ? `${t[route]} | Moore Finance Portfolio` : 'Moore Finance Portfolio'
  }, [route])
  if (!data) return <div className="min-h-screen bg-[#0b0909]" />
  let page: React.ReactNode
  const scholarsMode = route.startsWith('/finance-scholars')
  const club = route.startsWith('/club/') ? CLUBS.find(c => c.slug === route.slice(6)) : null
  switch (route) {
    case '/finance-scholars': page = <Home data={data} />; break
    case '/finance-scholars/scholars': page = <><PageHeader title="The Scholars." intro={`${data.scholars.length} current Carolina Finance Scholars. Click anyone to see their profile.`} /><Scholars list={data.scholars} onOpen={setOpen} /></>; break
    case '/finance-scholars/alumni': page = <><PageHeader title="Alumni." intro="Program graduates, grouped by the year they graduated from USC." /><Alumni list={data.alumni} /></>; break
    case '/finance-scholars/program': page = <><PageHeader title="The program." intro="Advanced coursework, data source instruction, live case studies with industry partners, career management training and alumni networking." /><Program /></>; break
    case '/finance-scholars/placements': page = <><PageHeader title="Placements." intro="Where Finance Scholars intern and start their careers, firm by firm." /><Placements data={data} onOpen={setOpen} /></>; break
    case '/finance-scholars/apply': page = <><PageHeader title="How to apply." intro="The next round is fall 2027, for the Class of 2030. The program admits about 30 students each year and is rigorous and highly competitive." /><Apply /></>; break
    case '/clubs': page = <><PageHeader title="The Portfolio." intro={`${CLUBS.length} finance clubs, investment funds and programs at the Moore School. Open any card for its overview, current board and links.`} /><ClubsPage /></>; break
    default: page = club ? <ClubPage c={club} data={data} onOpen={setOpen} /> : <PortfolioHome data={data} />
  }
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Nav solid={scrolled} route={route} dim={dim} />
      <main key={route}>{page}</main>
      {scholarsMode ? <Footer /> : <PortfolioFooter />}
      <Profile p={open} onClose={() => setOpen(null)} />
      {fsIntro > 0 && <Intro key={fsIntro} ready scholars force minMs={1100} />}
    </div>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  return <><Intro ready={ready} /><Site onReady={() => setReady(true)} /></>
}
