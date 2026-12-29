import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Calculator,
  Check,
  ChevronDown,
  Download,
  FileSpreadsheet,
  Github,
  Globe,
  Instagram,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Twitter,
  Users,
  WifiOff,
  X as Close,
} from 'lucide-react';
import { CAPABILITIES, EXTRAS, FAQ, LINKS, SHOTS, STATS, STEPS, TRUST_ITEMS, WHATS_NEW } from './data';
import { Counter, Reveal, Words, goTo, spotlight, useSmoothScroll } from './fx';

const NAV = [
  ['#features', 'Features'],
  ['#whats-new', "What's new"],
  ['#how', 'How it works'],
  ['#screens', 'Screenshots'],
  ['#faq', 'FAQ'],
];

const Phone = ({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) => (
  <div className="phone"><img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} /></div>
);

function Buttons({ align = 'left' }: { align?: 'left' | 'center' }) {
  return (
    <div className={`btns${align === 'center' ? ' center-btns' : ''}`}>
      <motion.a whileTap={{ scale: 0.96 }} className="btn btn-primary" href={LINKS.apk} target="_blank" rel="noreferrer">
        <Download size={18} aria-hidden /> Download APK
      </motion.a>
      <motion.a whileTap={{ scale: 0.96 }} className="btn btn-ghost" href={LINKS.web} target="_blank" rel="noreferrer">
        <Globe size={18} aria-hidden /> Open web app
      </motion.a>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq${open ? ' open' : ''}`}>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <motion.span className="faq-ico" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={20} aria-hidden />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [bar, setBar] = useState(false);
  const [menu, setMenu] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 24);
    setBar(v > 640);
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const stageY = useTransform(hp, [0, 1], [0, 48]);

  const stepsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: stepsRef, offset: ['start 75%', 'end 65%'] });
  const line = useSpring(sp, { stiffness: 100, damping: 22 });

  const nav = (h: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    goTo(h);
  };

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />

      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <div className="nav-left">
            <a className="brand" href="#top" onClick={nav('#top')}>
              <img src="/logo.png" alt="" width={30} height={30} />
              <span>BimaSaathi</span>
            </a>
            <span className="ver-pill">Offline · v1.1</span>
            <nav aria-label="Sections">
              {NAV.map(([h, l]) => (
                <a key={h} href={h} onClick={nav(h)}>{l}</a>
              ))}
            </nav>
          </div>

          <div className="nav-right desk">
            <a className="icon-link" href={LINKS.repo} target="_blank" rel="noreferrer" aria-label="GitHub repository">
              <Github size={18} />
            </a>
            <a className="nav-text-link" href={LINKS.web} target="_blank" rel="noreferrer">
              Web app
            </a>
            <a className="btn btn-small" href={LINKS.apk} target="_blank" rel="noreferrer">
              <Download size={15} aria-hidden /> Download APK
            </a>
          </div>

          <button
            className="burger"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div className="sheet" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {NAV.map(([h, l], i) => (
              <motion.a key={h} href={h} onClick={nav(h)} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                {l}
              </motion.a>
            ))}
            <div className="sheet-actions">
              <a className="btn btn-primary" href={LINKS.apk} target="_blank" rel="noreferrer"><Download size={18} /> Download APK</a>
              <a className="btn btn-ghost" href={LINKS.web} target="_blank" rel="noreferrer"><Globe size={18} /> Web app</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="top">
        {/* HERO */}
        <section className="hero" ref={heroRef}>
          <div className="hero-glow" aria-hidden="true" />
          <div className="orb o1" aria-hidden="true" />
          <div className="orb o2" aria-hidden="true" />

          <div className="wrap hero-center">
            <motion.a
              href="#whats-new"
              onClick={nav('#whats-new')}
              className="announce"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <i aria-hidden="true" />
              <span>New theme &amp; major update · See what&apos;s new</span>
              <ArrowRight size={14} aria-hidden />
            </motion.a>

            <Words as="h1" text="Never miss a premium due date again." accent={['premium', 'due', 'date']} />

            <motion.p
              className="lead center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
            >
              Track clients, premiums and sales targets. No server, no account. Due premiums, client records and WhatsApp follow-ups, all in one place on your own device.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              <Buttons align="center" />
            </motion.div>

            <motion.ul
              className="chips center-chips"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <li><WifiOff size={15} aria-hidden /> No internet needed</li>
              <li>BS &amp; AD dates</li>
              <li>PIN lock</li>
              <li>Open source</li>
            </motion.ul>

            {/* Layered Launch UI-style Showcase */}
            <motion.div
              className="hero-stage"
              style={{ y: stageY }}
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="stage-card stage-left" aria-hidden="true">
                <div className="sc-head">
                  <span>Due Tracker</span>
                  <span className="sc-pill warn">4 Due Today</span>
                </div>
                <div className="sc-row">
                  <div>
                    <strong>Sita Adhikari</strong>
                    <small>Policy #BS-1042 · Poush 15</small>
                  </div>
                  <span className="sc-amt">Rs. 18,500</span>
                </div>
                <div className="sc-row">
                  <div>
                    <strong>Ramesh Gurung</strong>
                    <small>Policy #BS-0891 · Overdue 2d</small>
                  </div>
                  <span className="sc-amt">Rs. 24,000</span>
                </div>
                <div className="sc-foot">
                  <span className="sc-btn"><MessageCircle size={13} /> WhatsApp</span>
                  <span className="sc-btn primary"><Check size={13} /> Mark paid</span>
                </div>
              </div>

              <div className="stage-center">
                <Phone src="/1.png" alt="BimaSaathi dashboard screen" eager />
              </div>

              <div className="stage-card stage-right" aria-hidden="true">
                <div className="sc-head">
                  <span>Monthly Target</span>
                  <span className="sc-pill ok">84%</span>
                </div>
                <div className="sc-big">Rs. 4,20,000</div>
                <div className="sc-sub">of Rs. 5,00,000 collection goal</div>
                <div className="sc-bar"><div style={{ width: '84%' }} /></div>
                <div className="sc-meta">
                  <span><Lock size={13} /> PIN Protected</span>
                  <span>BS 2083</span>
                </div>
              </div>

              <div className="stage-fade" aria-hidden="true" />
            </motion.div>
          </div>
        </section>

        {/* TRUST / CAPABILITY STRIP */}
        <section className="trust-strip">
          <div className="wrap">
            <p className="trust-label">Built for insurance agents in the field — zero cloud dependency</p>
            <div className="trust-items">
              {TRUST_ITEMS.map((item) => (
                <span key={item.label} className="trust-item">
                  <item.icon size={17} aria-hidden />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* BENTO FEATURES */}
        <section id="features" className="wrap section">
          <div className="sec-head center">
            <Reveal><p className="eyebrow">Features</p></Reveal>
            <Words text="Everything an agent checks every day" accent={['every', 'day']} className="center" />
            <Reveal delay={0.15}>
              <p className="sec-sub">Designed for speed on the road — check due premiums, calculate quotes, and back up your ledger in seconds.</p>
            </Reveal>
          </div>

          <div className="bento">
            {/* Row 1: 7 + 5 */}
            <Reveal className="bento-span-7">
              <div className="bento-card" onPointerMove={spotlight}>
                <div className="bento-copy">
                  <span className="bento-tag"><BellRing size={14} /> Dashboard &amp; Due Tracker</span>
                  <h3>See overdue, due-today &amp; upcoming premiums at a glance</h3>
                  <p>Filter by Overdue, This Week, Next 30 Days and Lapsed. Mark payments in one tap without digging through notebooks.</p>
                </div>
                <div className="bento-vis vis-dash">
                  <div className="mini-kpis">
                    <div className="kpi-box"><small>Overdue</small><b>3</b></div>
                    <div className="kpi-box accent"><small>Due Today</small><b>5</b></div>
                    <div className="kpi-box"><small>Next 30d</small><b>19</b></div>
                  </div>
                  <div className="mini-list">
                    <div className="mini-item">
                      <span><i className="dot orange" /> Hari Bahadur Thapa</span>
                      <span>Rs. 14,200</span>
                    </div>
                    <div className="mini-item">
                      <span><i className="dot blue" /> Mina Kumari Shrestha</span>
                      <span>Rs. 22,800</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="bento-span-5" delay={0.08}>
              <div className="bento-card" onPointerMove={spotlight}>
                <div className="bento-copy">
                  <span className="bento-tag"><MessageCircle size={14} /> WhatsApp Follow-ups</span>
                  <h3>Send reminders in one tap</h3>
                  <p>Pre-filled templates in English or Nepali with client name, policy number, and due amount.</p>
                </div>
                <div className="bento-vis vis-chat">
                  <div className="chat-bubble left">
                    Namaste Sita ji, your premium of Rs. 18,500 is due on Poush 15.
                  </div>
                  <div className="cursor-tag blue">Template</div>
                  <div className="chat-bubble right">
                    Thank you! Paid today ✓
                  </div>
                  <div className="cursor-tag white">Marked Paid</div>
                </div>
              </div>
            </Reveal>

            {/* Row 2: 5 + 7 */}
            <Reveal className="bento-span-5">
              <div className="bento-card" onPointerMove={spotlight}>
                <div className="bento-copy">
                  <span className="bento-tag"><Calculator size={14} /> Premium Calculator</span>
                  <h3>Instant quotes from your own rate tables</h3>
                  <p>Estimate premiums, maturity, surrender, loan value, and late fees offline during client meetings.</p>
                </div>
                <div className="bento-vis vis-calc">
                  <div className="calc-row"><span>Sum Assured</span><strong>Rs. 10,00,000</strong></div>
                  <div className="calc-row"><span>Policy Term</span><strong>15 Years</strong></div>
                  <div className="calc-row"><span>Est. Late Fee</span><strong>Rs. 340</strong></div>
                  <div className="calc-row highlight"><span>Annual Premium</span><strong>Rs. 68,450</strong></div>
                </div>
              </div>
            </Reveal>

            <Reveal className="bento-span-7" delay={0.08}>
              <div className="bento-card" onPointerMove={spotlight}>
                <div className="bento-copy">
                  <span className="bento-tag"><Target size={14} /> Targets &amp; Milestones</span>
                  <h3>Stay on top of monthly &amp; yearly goals</h3>
                  <p>Track policies sold, total premium collected, renewals, and commission progress across custom date ranges.</p>
                </div>
                <div className="bento-vis vis-orbit">
                  <div className="orbit-ring r1" />
                  <div className="orbit-ring r2" />
                  <div className="orbit-core"><Sparkles size={24} /></div>
                  <span className="orbit-node n1">Policies 18/20</span>
                  <span className="orbit-node n2">Renewals 92%</span>
                  <span className="orbit-node n3">Commission</span>
                </div>
              </div>
            </Reveal>

            {/* Row 3: 12 */}
            <Reveal className="bento-span-12">
              <div className="bento-card bento-wide" onPointerMove={spotlight}>
                <div className="bento-copy">
                  <span className="bento-tag"><Users size={14} /> Clients, Backup &amp; PIN Privacy</span>
                  <h3>Your entire client ledger, safely backed up on your device</h3>
                  <p>Add, edit, search and print acknowledgements. Keep auto-backup snapshots, export to Excel or JSON, and lock the app with a PIN.</p>
                  <div className="wide-pills">
                    <span><FileSpreadsheet size={15} /> Excel Export</span>
                    <span><ShieldCheck size={15} /> Auto-Backup Snapshots</span>
                    <span><Lock size={15} /> 4-Digit PIN Lock</span>
                  </div>
                </div>
                <div className="bento-vis vis-code">
                  <pre aria-label="Example local backup structure">{`{
  "storage": "local-device-only",
  "calendar": "BS + AD",
  "autoBackup": true,
  "pinLock": "enabled",
  "export": ["JSON", "Excel (.xlsx)"]
}`}</pre>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* COMPACT 8-ITEM CAPABILITIES GRID */}
        <section className="wrap section cap-section">
          <div className="sec-head center">
            <Words text="Everything you need. Nothing you don't." accent={['Nothing', 'you', "don't."]} className="center" />
          </div>
          <div className="cap-grid">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} delay={(i % 4) * 0.05}>
                <div className="cap-item">
                  <div className="cap-title"><c.icon size={18} aria-hidden /><h3>{c.title}</h3></div>
                  <p>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...EXTRAS, ...EXTRAS].map((x, i) => (
              <span key={i}><x.icon size={16} /> {x.label}</span>
            ))}
          </div>
        </div>

        {/* WHAT'S NEW */}
        <section id="whats-new" className="wrap section">
          <div className="sec-head center">
            <Reveal><p className="eyebrow">Release update</p></Reveal>
            <Words text="What's new?" accent={['new']} className="center" />
            <Reveal delay={0.15}>
              <p className="sec-sub">A refreshed Obsidian &amp; Jade look, smarter navigation, stronger PIN security, and more ways to review your clients.</p>
            </Reveal>
          </div>

          <div className="news-grid">
            {WHATS_NEW.map((group, gi) => (
              <Reveal
                key={group.id}
                className={group.span === 'wide' ? 'news-span-wide' : 'news-span-half'}
                delay={gi * 0.06}
              >
                <article className={`news-card tone-${group.tone}`} onPointerMove={spotlight}>
                  <div className="news-head">
                    <span className="news-icon" aria-hidden="true"><group.icon size={18} /></span>
                    <h3>{group.title}</h3>
                    <span className="news-count">{group.items.length}</span>
                  </div>
                  <ul className="news-list">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="news-check" aria-hidden="true"><Check size={14} /></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* STATS / WHY */}
        <section className="wrap why">
          <Words text="Agents have to remember who owes what, and when." accent={['who', 'owes', 'what,']} />
          <Reveal delay={0.15}>
            <p>BimaSaathi puts that in one place, and keeps the records on your device instead of someone else&apos;s server.</p>
          </Reveal>
          <Reveal className="stats" delay={0.1}>
            {STATS.map((s) => (
              <div key={s.label}>
                <b><Counter to={s.to} /></b>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="wrap section">
          <Reveal><p className="eyebrow">How it works</p></Reveal>
          <Words text="Three steps, no sign-up" accent={['no', 'sign-up']} />
          <ol className="steps" ref={stepsRef}>
            <div className="rail"><motion.div className="rail-fill" style={{ scaleY: line }} /></div>
            {STEPS.map((s) => (
              <li key={s.n}>
                <Reveal y={36}>
                  <div className="step">
                    <span className="num">{s.n}</span>
                    <div><h3>{s.title}</h3><p>{s.text}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* SCREENSHOTS */}
        <section id="screens" className="section shots-sec">
          <div className="wrap center">
            <Reveal><p className="eyebrow">Screenshots</p></Reveal>
            <Words text="See it in action" accent={['action']} className="center" />
          </div>
          <div className="shots">
            {SHOTS.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, scale: 0.92, y: 28 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '0px -10% 0px 0px' }}
                transition={{ duration: 0.65, delay: i * 0.06 }}
              >
                <Phone src={s} alt={`BimaSaathi screenshot ${i + 1}`} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="wrap section narrow">
          <div className="sec-head center">
            <Reveal><p className="eyebrow">FAQ</p></Reveal>
            <Words text="Questions & Answers" accent={['Answers']} className="center" />
          </div>
          <div className="faqs">{FAQ.map((f) => <Faq key={f.q} {...f} />)}</div>
        </section>

        {/* CTA WITH HORIZON GLOW */}
        <section id="download" className="cta">
          <div className="horizon-glow" aria-hidden="true" />
          <div className="wrap">
            <Words text="Start tracking with BimaSaathi" accent={['BimaSaathi']} className="center" />
            <Reveal delay={0.15}>
              <p className="lead center">
                On Android, open the latest release, download the .apk under Assets, and allow installation when asked. Or open it right now in your browser.
              </p>
              <Buttons align="center" />
            </Reveal>
          </div>
        </section>
      </main>

      {/* MULTI-COLUMN FOOTER */}
      <footer className="footer">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <a className="brand" href="#top" onClick={nav('#top')}>
                <img src="/logo.png" alt="" width={30} height={30} />
                <span>BimaSaathi</span>
              </a>
              <p>Offline-first premium tracker, client ledger, and target calculator built for insurance agents.</p>
              <p className="foot-note">No servers, no accounts — your records stay on your device.</p>
            </div>

            <div className="foot-col">
              <h4>Product</h4>
              <a href="#features" onClick={nav('#features')}>Features</a>
              <a href="#whats-new" onClick={nav('#whats-new')}>What&apos;s new</a>
              <a href="#how" onClick={nav('#how')}>How it works</a>
              <a href="#screens" onClick={nav('#screens')}>Screenshots</a>
              <a href="#faq" onClick={nav('#faq')}>FAQ</a>
            </div>

            <div className="foot-col">
              <h4>Download</h4>
              <a href={LINKS.apk} target="_blank" rel="noreferrer">Android APK <ArrowUpRight size={13} /></a>
              <a href={LINKS.web} target="_blank" rel="noreferrer">Web App <ArrowUpRight size={13} /></a>
              <a href={LINKS.releases} target="_blank" rel="noreferrer">Release Notes</a>
              <a href={LINKS.repo} target="_blank" rel="noreferrer">Source Code</a>
            </div>

            <div className="foot-col">
              <h4>Capabilities</h4>
              <a href="#features" onClick={nav('#features')}>Due Tracker</a>
              <a href="#features" onClick={nav('#features')}>Rate Calculator</a>
              <a href="#features" onClick={nav('#features')}>BS &amp; AD Dates</a>
              <a href="#features" onClick={nav('#features')}>JSON &amp; Excel Backup</a>
            </div>

            <div className="foot-col">
              <h4>Connect</h4>
              <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
              <a href={LINKS.x} target="_blank" rel="noreferrer">X (Twitter)</a>
              <a href={LINKS.email}>Email</a>
            </div>
          </div>

          <div className="foot-bottom">
            <p>© 2026 BimaSaathi · Built by Sulav. Open source on GitHub.</p>
            <div className="social">
              <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
              <a href={LINKS.x} target="_blank" rel="noreferrer" aria-label="X"><Twitter size={18} /></a>
              <a href={LINKS.email} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {bar && (
          <motion.div className="sticky-bar" initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
            <a className="btn btn-primary" href={LINKS.apk} target="_blank" rel="noreferrer"><Download size={18} aria-hidden /> Download APK</a>
            <a className="btn btn-ghost" href={LINKS.web} target="_blank" rel="noreferrer">Web app</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
