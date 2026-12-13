'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ArrowRight, X, Menu } from 'lucide-react';

type ProjectImage = { src: string; alt: string; label: string };
type Project = {
  number: string;
  name: string;
  type: string;
  status: string;
  description: string;
  year: string;
  visual: string;
  tags: string[];
  images?: ProjectImage[];
  liveUrl?: string;
  repoUrl?: string;
};
const projects: Project[] = [
  {
    number: '01',
    name: 'NaazSports',
    type: 'E-commerce / Web Development',
    status: 'Completed',
    description: 'An ecommerce experience for a sports-focused retail brand, bringing product discovery and shopping into one responsive storefront.',
    year: '2026',
    visual: 'naaz',
    tags: ['Next.js', 'UI Development', 'E-commerce'],
    images: [
      { src: '/work/naazsports-homepage.jpg', alt: 'NaazSports storefront hero section', label: '01 / STOREFRONT HERO' },
      { src: '/work/naazsports-catalog.jpg', alt: 'NaazSports product catalog and jersey grid', label: '02 / PRODUCT CATALOG' },
    ],
  },
  {
    number: '02',
    name: 'NFC Nexus',
    type: 'Digital Health / Clinical Workspace',
    status: 'Completed',
    description: 'A clinical workspace and diagnostic portal built with Next.js, TypeScript, Recharts, and Appwrite — streamlining clinic overviews, patient records, and QR/IEP radiology scan retrieval.',
    year: '2026',
    visual: 'nfc',
    tags: ['Next.js', 'TypeScript', 'Healthcare UI'],
    images: [
      { src: '/work/nfc-nexus-overview.jpg', alt: 'NFC Nexus clinical workspace overview dashboard', label: '01 / CLINICAL OVERVIEW' },
      { src: '/work/nfc-nexus-scan.png', alt: 'NFC Nexus clinical PACS and diagnostic imaging scan portal', label: '02 / DIAGNOSTIC SCAN' },
    ],
    liveUrl: 'https://nexus-two-mu-19.vercel.app',
    repoUrl: 'https://github.com/sabari12nath/Nexus',
  },
  {
    number: '03',
    name: 'Zalont',
    type: 'Creative Studio / Web',
    status: 'In progress',
    description: 'A creative studio identity and digital presence exploring design, development and AI-integrated creative workflows.',
    year: '2026',
    visual: 'zalont',
    tags: ['Creative Direction', 'Web Design', 'Frontend'],
    images: [
      { src: '/work/zalont-hero.jpg', alt: 'Zalont creative-tech studio hero screen', label: '01 / HERO INTERFACE' },
      { src: '/work/zalont-about.jpg', alt: 'Zalont about section and core values', label: '02 / ABOUT & VALUES' },
    ],
    liveUrl: 'https://zalont-eight.vercel.app',
    repoUrl: 'https://github.com/sabari12nath/zalont',
  },
  {
    number: '04',
    name: 'Brandknew',
    type: 'Editorial Platform / Full-Stack',
    status: 'Completed',
    description: '"Stories Worth Sharing" — a modern publishing and content platform built with Next.js, Node.js, Neon Postgres, and PDF extraction tooling.',
    year: '2026',
    visual: 'brandknew',
    tags: ['Next.js', 'Neon Postgres', 'Full-Stack'],
    images: [
      { src: '/work/brandknew-hero.jpg', alt: 'Brandknew editorial homepage hero screen', label: '01 / HERO' },
      { src: '/work/brandknew-explore.jpg', alt: 'Brandknew explore articles feed and curated cards', label: '02 / EXPLORE' },
      { src: '/work/brandknew-about.jpg', alt: 'Brandknew our story about page', label: '03 / OUR STORY' },
    ],
    liveUrl: 'https://brandknew.vercel.app',
    repoUrl: 'https://github.com/sabari12nath/brandknew',
  },
  {
    number: '05',
    name: 'QR Guard AI',
    type: 'AI Security / Full-Stack',
    status: 'Completed',
    description: 'An intelligent QR scam and phishing detection platform pairing a Next.js frontend with a PyTorch + Flask neural scoring engine and heuristic URL risk analyzer.',
    year: '2026',
    visual: 'qrguard',
    tags: ['PyTorch', 'Flask', 'Next.js'],
    repoUrl: 'https://github.com/sabari12nath/QR-phishing-detection-backend',
  },
  {
    number: '06',
    name: 'AegisCode',
    type: 'AI Engineering / Multi-Agent',
    status: 'Completed',
    description: 'A secure, adaptive multi-agent software engineering framework in Python built around agile LLM orchestration, security guardrails, and automated evaluation.',
    year: '2026',
    visual: 'aegis',
    tags: ['Python', 'Multi-Agent LLM', 'AI Systems'],
    repoUrl: 'https://github.com/sabari12nath/Agile-LLM-Multii-Agent-System',
  },
  {
    number: '07',
    name: 'News Categorizer AI',
    type: 'AI / Multimedia Web App',
    status: 'Completed',
    description: 'A full-stack multimedia news categorization and summarization app powered by Gemini AI — analyzing PDFs, video, audio, and text across 8 topics and 12+ languages.',
    year: '2026',
    visual: 'news',
    tags: ['Next.js', 'Gemini AI', 'TypeScript'],
    images: [
      { src: '/work/news-classify.png', alt: 'NewsClassify AI-powered news intelligence hero interface', label: '01 / HERO INTERFACE' },
    ],
    liveUrl: 'https://news-classifier-nine.vercel.app',
    repoUrl: 'https://github.com/sabari12nath/news_classifier',
  },
];

const marqueeItems = ['DESIGN WITH INTENT', 'BUILD WITH CURIOSITY', 'MAKE IT USEFUL', 'STAY EXPERIMENTAL'];

function ProjectArtwork({ project }: { project: Project }) {
  return <div className={`project-art art-${project.visual}`}>
    <div className="art-top"><span>SELECTED WORK / {project.number}</span><span>{project.year}</span></div>
    {project.visual === 'nfc' && <><div className="nfc-orbit orbit-one"/><div className="nfc-orbit orbit-two"/><div className="nfc-core">NFC<br/><b>NEXUS</b></div><div className="nfc-caption">TAP INTO<br/>POSSIBILITY ↗</div></>}
    {project.visual === 'brandknew' && <><div className="bk-kicker">EDITION / 2026</div><div className="bk-title">BRAND<br/><span>KNEW.</span></div><div className="bk-sub">STORIES WORTH SHARING.</div></>}
    {project.visual === 'qrguard' && <><div className="qr-frame"><span className="qr-c tl"/><span className="qr-c tr"/><span className="qr-c bl"/><span className="qr-c br"/><div className="qr-scan-line"/><b>QR GUARD<br/><i>AI</i></b></div><div className="qr-label">NEURAL PHISHING<br/>RISK ENGINE</div></>}
    {project.visual === 'aegis' && <><div className="aegis-nodes"><span>PLAN</span><b>→</b><span>BUILD</span><b>→</b><span>VERIFY</span></div><div className="aegis-word">AEGIS<br/><span>CODE.</span></div><div className="aegis-label">SECURE MULTI-AGENT<br/>FRAMEWORK</div></>}
    {project.visual === 'news' && <><div className="news-chips"><span>TECH</span><span>WORLD</span><span>SCIENCE</span><span>POLICY</span></div><div className="news-word">NEWS<br/><i>CLASSIFIER</i></div><div className="news-label">MULTIMEDIA GEMINI AI · 12+ LANGUAGES</div></>}
    <div className="art-index">S / {project.number}</div>
  </div>;
}

function ProjectGallery({
  project,
  activeIndex,
  onSelectIndex,
  onOpen,
  inModal = false,
}: {
  project: Project;
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onOpen?: () => void;
  inModal?: boolean;
}) {
  if (!project.images?.length) {
    const artwork = <ProjectArtwork project={project} />;
    return onOpen ? (
      <button type="button" className="project-shot-trigger" onClick={onOpen} aria-label={`Open ${project.name} project details`}>
        {artwork}
      </button>
    ) : (
      artwork
    );
  }

  const current = project.images[activeIndex] ?? project.images[0];
  const frame = (
    <div className={inModal ? 'project-shot-frame is-modal' : 'project-shot-frame'}>
      <img src={current.src} alt={current.alt} className={inModal ? 'project-shot-img is-modal' : 'project-shot-img'} />
      <div className="shot-overlay-top">
        <span>SELECTED WORK / {project.number}</span>
        <span>{project.year}</span>
      </div>
      <div className="shot-overlay-bottom">
        <span>{current.label}</span>
        <span>S / {project.number}</span>
      </div>
    </div>
  );

  return (
    <div className="project-gallery">
      {onOpen ? (
        <button type="button" className="project-shot-trigger" onClick={onOpen} aria-label={`Open ${project.name} project details`}>
          {frame}
        </button>
      ) : (
        frame
      )}
      {project.images.length > 1 && (
        <div
          className={project.images.length >= 3 ? 'project-thumbs cols-3' : 'project-thumbs'}
          role="group"
          aria-label={`${project.name} screenshots`}
        >
          {project.images.map((image, idx) => (
            <button
              key={image.src}
              type="button"
              className={idx === activeIndex ? 'project-thumb is-active' : 'project-thumb'}
              onClick={() => onSelectIndex(idx)}
              aria-label={`View ${image.label} for ${project.name}`}
              aria-pressed={idx === activeIndex}
            >
              <img src={image.src} alt={image.alt} />
              <span>{image.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState<Project | null>(null);
  const [selectedShots, setSelectedShots] = useState<Record<string, number>>({});
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const getShotIndex = (number: string) => selectedShots[number] ?? 0;
  const setShotIndex = (number: string, idx: number) =>
    setSelectedShots((prev) => ({ ...prev, [number]: idx }));
  return <main>
    <nav className="nav-shell">
      <a className="brand" href="#home" aria-label="Sabarinath PS home">S<span>®</span></a>
      <div className="nav-links"><a href="#about">ABOUT</a><a href="#work">WORK</a><a href="#visuals">VISUALS</a><a href="#contact">CONTACT</a></div>
      <a className="availability" href="mailto:hello@sabarinath.design"><span/> OPEN TO OPPORTUNITIES</a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </nav>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-nav" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}}><a onClick={closeMenu} href="#about">ABOUT</a><a onClick={closeMenu} href="#work">WORK</a><a onClick={closeMenu} href="#visuals">VISUALS</a><a onClick={closeMenu} href="#contact">CONTACT</a></motion.div>}</AnimatePresence>

    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true"><div className="hero-tile tile-a"><span>INTERFACE / 001</span><b>MAKE<br/>IT<br/><i>MATTER.</i></b></div><div className="hero-tile tile-b"><span>FORM STUDY / 002</span><div className="chrome-shape"/></div><div className="hero-tile tile-c"><span>OBJECT / 003</span><div className="wire-sphere"/></div><div className="hero-tile tile-d"><span>TYPE EXPERIMENT / 004</span><b>IDEAS<br/>INTO<br/>IMPACT<span>↗</span></b></div></div>
      <div className="hero-shade"/>
      <div className="hero-content"><div className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT CREATIVE / DEVELOPER <span>KERALA, INDIA</span></div><h1>SABARINATH<br/><span>PS<span className="hero-period">.</span></span></h1><div className="hero-foot"><p>Design-minded developer crafting<br/>digital experiences with intent.</p><a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDownRight/></a><span className="hero-index">PORTFOLIO — 2026<br/>SCROLL TO EXPLORE ↓</span></div></div>
      <div className="hero-side-note">WEB / UI·UX / DIGITAL / VISUAL</div>
    </section>

    <div className="marquee" aria-label="Design with intent, build with curiosity"><div className="marquee-track">{[...marqueeItems,...marqueeItems,...marqueeItems].map((item,i)=><span key={i}>{item}<b>✳</b></span>)}</div></div>

    <section className="intro section-pad" id="about"><div className="section-kicker"><span>01 / THE PERSON</span><span>A LITTLE CONTEXT</span></div><div className="intro-layout"><div className="intro-main"><h2>I LIKE MAKING<br/>COMPLEX THINGS<br/><em>FEEL SIMPLE.</em></h2><div className="intro-copy"><p className="intro-lead">I’m Sabarinath — a creative developer and UI/UX designer interested in the space where thoughtful design meets useful technology.</p><p>I move between interfaces, visual systems and frontend code, turning early ideas into digital experiences people can actually use. I care about the details, the feeling of a product and the thinking behind every interaction.</p><div className="skill-list"><span>UI / UX</span><span>FRONTEND</span><span>VISUAL DESIGN</span><span>PRODUCT THINKING</span></div></div></div><div className="intro-portrait-wrap"><div className="intro-portrait"><img src="/profile.jpg" alt="Sabarinath PS portrait"/><div className="portrait-overlay-top"><span>PORTRAIT / 001</span><span>KERALA, IN</span></div><div className="portrait-overlay-bottom"><span>SABARINATH PS</span><span>S®</span></div></div></div></div></section>

    <section className="work section-pad" id="work"><div className="section-kicker"><span>02 / SELECTED WORK</span><span>REAL PROJECTS, REAL PROCESS</span></div><div className="work-heading"><h2>MADE TO<br/><em>WORK.</em></h2><p>A selection of digital products and experiences I’ve helped shape. Each project is a different problem, process and possibility.</p></div>
      <div className="project-list">{projects.map((project,i)=><motion.div key={project.number} className="project-row" initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay:i*.06}}><div className="project-visual"><ProjectGallery project={project} activeIndex={getShotIndex(project.number)} onSelectIndex={(idx)=>setShotIndex(project.number,idx)} onOpen={()=>setActive(project)}/></div><button type="button" className="project-info project-info-btn" onClick={()=>setActive(project)}><div className="project-meta"><span>{project.number} / {project.type}</span><span className={project.status==='In progress'?'status-live':''}>{project.status.toUpperCase()}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></button><button type="button" className="project-arrow" onClick={()=>setActive(project)} aria-label={`Open ${project.name} details`}><ArrowUpRight/></button></motion.div>)}</div>
    </section>

    <section className="visuals section-pad" id="visuals"><div className="section-kicker"><span>03 / VISUAL EXPERIMENTS</span><span>GRAPHIC DESIGN & ARTWORK</span></div><div className="visuals-head"><h2>THE VISUAL<br/><em>PLAYGROUND.</em></h2><p>Posters, graphic explorations, identity work and other visual experiments belong here. This gallery is ready for your original artwork — no invented client work or stock designs.</p></div><div className="visual-drop"><div className="drop-mark">✳</div><div><span>YOUR WORK, IN MOTION</span><h3>AN ARCHIVE<br/>OF VISUAL IDEAS.</h3><p>Add your exported designs to <code>public/work/</code> and connect them to the gallery data in <code>components/VisualGallery.tsx</code>.</p></div><span className="drop-count">GALLERY<br/>READY TO FILL ↗</span></div><div className="visual-note">THE BEST PORTFOLIO IS AN HONEST ONE. ONLY YOUR ACTUAL WORK GOES HERE.</div></section>

    <section className="approach section-pad"><div className="section-kicker"><span>04 / HOW I THINK</span><span>THE APPROACH</span></div><h2>CURIOUS BY<br/><em>DEFAULT.</em></h2><div className="approach-grid"><div><span>01</span><h3>Understand</h3><p>Start with the people, the problem and the reason something needs to exist.</p></div><div><span>02</span><h3>Explore</h3><p>Try directions, question assumptions and find the clearest way forward.</p></div><div><span>03</span><h3>Build</h3><p>Bring the idea to life through considered design and purposeful frontend work.</p></div><div><span>04</span><h3>Refine</h3><p>Polish the small things that make an experience feel complete.</p></div></div></section>

    <section className="contact section-pad" id="contact"><div className="section-kicker"><span>05 / START A CONVERSATION</span><span>HAVE A GOOD ONE IN MIND?</span></div><p className="contact-pre">GOOD IDEAS GET BETTER WHEN THEY’RE SHARED.</p><a className="contact-title" href="mailto:hello@sabarinath.design">LET’S MAKE<br/><em>IT HAPPEN.</em><ArrowUpRight/></a><div className="contact-bottom"><span>AVAILABLE FOR COLLABORATIONS<br/>AND INTERESTING OPPORTUNITIES.</span><a href="mailto:hello@sabarinath.design">HELLO@SABARINATH.DESIGN ↗</a></div></section>
    <footer><a className="footer-brand" href="#home">S<span>®</span></a><span>DESIGNED & BUILT WITH INTENT.</span><span>© 2026 SABARINATH PS</span><a href="#home">BACK TO TOP ↑</a></footer>

    <AnimatePresence>{active && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}><motion.div className="project-modal" initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} exit={{y:20,opacity:0}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActive(null)} aria-label="Close project details"><X/></button><div className="modal-art"><ProjectGallery project={active} activeIndex={getShotIndex(active.number)} onSelectIndex={(idx)=>setShotIndex(active.number,idx)} inModal/></div><div className="modal-copy"><span>{active.number} / {active.type} / {active.status}</span><h2>{active.name}</h2><p>{active.description}</p><div className="project-tags">{active.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{(active.liveUrl||active.repoUrl)&&<div className="modal-links">{active.liveUrl&&<a href={active.liveUrl} target="_blank" rel="noopener noreferrer" className="modal-link-primary">LIVE SITE <ArrowUpRight size={13}/></a>}{active.repoUrl&&<a href={active.repoUrl} target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight size={13}/></a>}</div>}</div></motion.div></motion.div>}</AnimatePresence>
  </main>;
}
