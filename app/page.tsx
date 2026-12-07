'use client';

import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, Camera, Check, Code2, Database, FileText, Globe2, Layers3, Menu, MousePointer2, Palette, PenTool, Rocket, Sparkles, WandSparkles, X } from 'lucide-react';
import { motion } from 'framer-motion';

const professions = [
  { name: 'Developer', icon: Code2, className: 'blue' },
  { name: 'Data scientist', icon: Database, className: 'lime' },
  { name: 'Designer', icon: PenTool, className: 'peach' },
  { name: 'Freelancer', icon: Layers3, className: 'lavender' },
  { name: 'Student', icon: Atom, className: 'mint' },
  { name: 'Photographer', icon: Camera, className: 'pink' },
];

const features = [
  { icon: WandSparkles, title: 'Made for your field', body: 'Smart forms ask the right questions for the work you do.' },
  { icon: Palette, title: 'A style that feels yours', body: 'Make the details your own with thoughtful, flexible layouts.' },
  { icon: MousePointer2, title: 'See it as you build', body: 'Your portfolio takes shape live, right beside your edits.' },
  { icon: FileText, title: 'Your story, all together', body: 'Bring your résumé, best work, and projects into one place.' },
  { icon: Globe2, title: 'Looks good everywhere', body: 'A polished experience on any screen, large or small.' },
  { icon: Rocket, title: 'Out in the world', body: 'Publish in a click and share a link that opens doors.' },
];

function Wordmark({ light = false }: { light?: boolean }) {
  return <a className={`wordmark ${light ? 'wordmark-light' : ''}`} href="#top" aria-label="Portfolify home">portfolify<span>.</span></a>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="nav-shell"><nav className="nav container" aria-label="Main navigation"><Wordmark />
    <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <div className={`nav-links ${open ? 'nav-open' : ''}`}>
      <a href="#templates" onClick={close}>Templates</a><a href="#features" onClick={close}>Features</a><a href="#how" onClick={close}>How it works</a>
      <a className="login-link" href="#footer" onClick={close}>Login</a><a className="button button-dark nav-cta" href="#start" onClick={close}>Get started <ArrowUpRight size={15} /></a>
    </div>
  </nav></header>;
}

function Hero() {
  return <section className="hero" id="top"><div className="hero-glow glow-left"/><div className="hero-glow glow-right"/>
    <div className="hero-inner container">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: 'easeOut' }}>
        <div className="eyebrow"><span className="eyebrow-dot"/> YOUR NEXT CHAPTER STARTS HERE</div>
        <h1>Your work deserves<br/> <span>a better spotlight.</span></h1>
        <p className="hero-description">Create a stunning professional portfolio in minutes. No coding, no expensive developers. Just your story, beautifully presented.</p>
        <div className="hero-actions"><a className="button button-blue" href="#start">Build your portfolio <ArrowRight size={17}/></a><a className="button button-outline" href="#templates">Explore templates <ArrowDown size={15}/></a></div>
        <div className="trust"><span><Check size={14}/> Free to start</span><i/><span>No coding required</span><i/><span>Publish in minutes</span></div>
      </motion.div>
      <motion.div className="hero-art" initial={{ opacity: 0, y: 35, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .8, delay: .12, ease: 'easeOut' }}>
        <div className="float-note note-top"><span className="note-icon lime-icon"><Sparkles size={16}/></span><span><b>Looking sharp</b><small>Your portfolio is taking shape</small></span><span className="note-check"><Check size={13}/></span></div>
        <div className="browser-card"><div className="browser-bar"><div className="browser-dots"><i/><i/><i/></div><div className="browser-url"><span className="url-lock">●</span> alexmorgan.portfolify.site</div><div className="browser-action"><ArrowUpRight size={13}/></div></div>
          <div className="portfolio-preview"><aside className="preview-side"><div className="avatar-art"><div className="avatar-face"><i/></div></div><span className="side-line long"/><span className="side-line"/><div className="side-social"><span>in</span><span>↗</span></div></aside>
            <div className="preview-main"><div className="preview-top"><span>PORTFOLIO&nbsp; / &nbsp;2025</span><span className="availability"><i/> AVAILABLE FOR WORK</span></div><div className="preview-intro"><span className="mini-overline">DESIGNER &amp; CREATIVE THINKER</span><h3>Alex Morgan<span>.</span></h3><p>Designing thoughtful digital experiences for people and the planet.</p><a href="#templates">Explore my work <ArrowUpRight size={11}/></a></div><div className="work-row"><div className="work-thumb work-one"><div className="thumb-sun"/><span>01 / BRAND IDENTITY</span></div><div className="work-thumb work-two"><div className="thumb-cards"><i/><i/><i/></div><span>02 / DIGITAL PRODUCT</span></div></div></div>
          </div></div>
        <div className="float-note note-bottom"><span className="avatar-stack"><i>A</i><i>M</i><i>J</i></span><span><b>You’re in good company</b><small>12,000+ portfolios published</small></span></div>
      </motion.div>
      <a href="#professions" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={13}/></a>
    </div>
  </section>;
}

function Professions() {
  return <section className="profession-section section-pad" id="professions"><div className="container profession-layout"><div className="section-heading left-heading"><div className="eyebrow"><span className="eyebrow-dot"/> MADE FOR YOUR KIND OF WORK</div><h2>One platform.<br/><span>Every profession.</span></h2><p>Whether you build, design, analyze or create, there’s a place here for the work you’re proud of.</p><a className="text-link" href="#start">Find your starting point <ArrowRight size={16}/></a></div>
      <div className="profession-grid">{professions.map(({ name, icon: Icon, className }, i) => <motion.a key={name} className="profession-card" href="#templates" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}><span className={`profession-icon ${className}`}><Icon size={19}/></span><span className="profession-name">{name}</span><ArrowUpRight className="profession-arrow" size={16}/></motion.a>)}</div>
    </div></section>;
}

function TemplateArt({ type }: { type: string }) {
  if (type === 'dark') return <div className="template-art art-dark"><div className="mock-nav"><span>KM.</span><i/><i/><i/></div><div className="dark-hero"><small>CREATIVE DEVELOPER</small><b>Building<br/>digital<br/><em>things.</em></b><span>SCROLL TO EXPLORE ↓</span><div className="dark-orb"/></div><div className="dark-bottom"><span>SELECTED WORK</span><span>01 — 03</span></div></div>;
  if (type === 'light') return <div className="template-art art-light"><div className="light-nav"><b>Olivia Chen</b><span>ABOUT &nbsp;&nbsp; WORK &nbsp;&nbsp; CONTACT</span></div><div className="light-hero"><small>PRODUCT DESIGNER · SAN FRANCISCO</small><h4>Designing for<br/>the <i>in-between.</i></h4><p>I make the complex feel simple,<br/>and the everyday feel delightful.</p></div><div className="light-image"><div className="light-shape shape-a"/><div className="light-shape shape-b"/><span>01 &nbsp; FIELD NOTES</span></div></div>;
  return <div className="template-art art-studio"><div className="studio-nav"><b>STUDIO<br/>SUNDAY<span>®</span></b><span>INDEPENDENT CREATIVE STUDIO</span><i>MENU +</i></div><div className="studio-title">GOOD<br/><i>THINGS</i><span>ARE MADE<br/>TOGETHER.</span></div><div className="studio-image"><span>PLAY REEL ↗</span><div className="studio-flower">✳</div></div><div className="studio-foot">BRANDING · DIGITAL · DIRECTION <span>NYC / EVERYWHERE</span></div></div>;
}

const templates = [
  { type: 'dark', name: 'The Developer', subtitle: 'Modern Dark', fit: 'For developers & makers', tag: 'MOST LOVED' },
  { type: 'light', name: 'The Minimalist', subtitle: 'Quietly Confident', fit: 'For designers & strategists', tag: '' },
  { type: 'studio', name: 'The Creative', subtitle: 'Creative Studio', fit: 'For freelancers & artists', tag: 'NEW' },
];

function Templates() {
  return <section className="templates-section section-pad" id="templates"><div className="container"><div className="section-top"><div><div className="eyebrow"><span className="eyebrow-dot"/> A GOOD FIRST IMPRESSION, ON REPEAT</div><h2>Find a style that<br/><span>feels like you.</span></h2></div><div className="section-aside"><p>Professionally designed templates, ready to make your first impression count.</p><a className="text-link" href="#start">Explore all templates <ArrowRight size={16}/></a></div></div>
      <div className="template-grid">{templates.map((t, i) => <motion.article className="template-card" key={t.type} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><div className="template-preview"><TemplateArt type={t.type}/>{t.tag && <span className="template-tag">{t.tag}</span>}<a href="#start" className="preview-button">Preview template <ArrowUpRight size={14}/></a></div><div className="template-meta"><div><span>{t.fit}</span><h3>{t.name}</h3></div><span className="template-arrow"><ArrowUpRight size={18}/></span></div></motion.article>)}</div>
    </div></section>;
}

function HowItWorks() {
  const steps = [{n:'01', title:'Choose your profession', body:'We’ll tailor the experience to the work you do.'},{n:'02',title:'Pick your starting point',body:'Find a template that already feels a little like you.'},{n:'03',title:'Make it yours',body:'Add your story, projects and all the good stuff.'},{n:'04',title:'Put it out there',body:'Publish your site and share your work with the world.'}];
  return <section className="how-section section-pad" id="how"><div className="container"><div className="section-heading centered-heading"><div className="eyebrow"><span className="eyebrow-dot"/> SIMPLE BY DESIGN</div><h2>From blank page<br/>to <span>personal brand.</span></h2><p>A few small steps between you and a portfolio that feels unmistakably yours.</p></div><div className="steps-grid">{steps.map((s,i)=><motion.div className="step" key={s.n} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}><div className="step-line"><span>{s.n}</span>{i < steps.length-1 && <i/>}</div><h3>{s.title}</h3><p>{s.body}</p></motion.div>)}</div></div></section>;
}

function Features() {
  return <section className="features-section section-pad" id="features"><div className="container"><div className="section-top"><div><div className="eyebrow"><span className="eyebrow-dot"/> THOUGHTFULLY BUILT, ALL IN ONE PLACE</div><h2>Everything you need<br/><span>to stand out.</span></h2></div><p className="feature-intro">Less time wrestling with a website. More time doing the work that makes it worth visiting.</p></div><div className="features-grid">{features.map(({icon: Icon,title,body},i)=><motion.article className="feature-card" key={title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%3)*.07}}><span className={`feature-icon fi-${i}`}><Icon size={20}/></span><h3>{title}</h3><p>{body}</p><span className="feature-index">0{i+1}</span></motion.article>)}</div></div></section>;
}

function CTA() {
  return <section className="cta-wrap section-pad" id="start"><div className="container"><div className="cta-card"><div className="cta-orb orb-one"/><div className="cta-orb orb-two"/><div className="cta-content"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> YOUR STORY IS WORTH SHARING</div><h2>Your next opportunity<br/>starts <span>right here.</span></h2><p>Stop waiting for the perfect website. Build it today.</p><a href="mailto:hello@portfolify.site?subject=Let%20me%20build%20my%20portfolio" className="button button-lime">Create your free portfolio <ArrowRight size={17}/></a><span className="cta-note">Free forever to get started&nbsp; · &nbsp;No card required</span></div><div className="cta-sticker"><Sparkles size={15}/><span>Make it<br/>yours.</span></div></div></div></section>;
}

function Footer() {
  return <footer className="footer" id="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Wordmark light/><p>Good work deserves to be seen.<br/>Make a little space for yours.</p><a className="social-link" href="https://github.com" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></div><div className="footer-links"><div><b>Explore</b><a href="#templates">Templates</a><a href="#features">Features</a><a href="#how">How it works</a></div><div><b>Portfolify</b><a href="#professions">About</a><a href="mailto:hello@portfolify.site">Contact</a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a></div><div><b>Get started</b><a href="#start">Build your portfolio</a><a href="#templates">Browse templates</a><a href="#start">Create an account</a></div></div></div><div className="footer-bottom"><span>© 2025 Portfolify. Made for the work you love.</span><div><a href="#footer">Privacy</a><a href="#footer">Terms</a><a href="#top">Back to top ↑</a></div></div></div></footer>;
}

export default function Home() {
  return <><Nav/><main><Hero/><Professions/><Templates/><HowItWorks/><Features/><CTA/></main><Footer/></>;
}
