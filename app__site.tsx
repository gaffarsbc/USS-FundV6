"use client";

/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element, react-hooks/set-state-in-effect */

import { CSSProperties, FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const ORG = "United Social Services Inc. (USS)";

const LINKS = {
  zeffy: "https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-21399",
  paypal: "https://www.paypal.com/donate/?hosted_button_id=3EVXXHN5HZB5Y",
  cashApp: "https://cash.app/$USS2018",
  venmo: "https://account.venmo.com/u/USS2018",
  walmart: "https://www.walmart.com/registry/ER/05072049-74e4-448f-8d29-c29007f32997",
  amazon: "https://www.amazon.com/hz/wishlist/ls/3QJ4EE115EZS/ref=hz_ls_biz_ex",
  facebook: "https://www.facebook.com/unitedsocialservicesinc",
  instagram: "https://www.instagram.com/uss_tx/",
  linkedin: "https://linkedin.com/company/united-social-services-inc-uss",
  founderEmail: "lwallace@usstx.org",
  infoEmail: "Info@UssTx.Org",
  phoneDisplay: "(210) 245-8780",
  phoneHref: "tel:2102458780",
  addressLineOne: "3918 Clark Ave, PO Box #23265",
  addressLineTwo: "San Antonio, Texas 78223",
  maps: "https://www.google.com/maps/search/?api=1&query=3918%20Clark%20Ave%20San%20Antonio%20Texas%2078223",
};

// Every mission photograph is assigned to exactly one visual slot site-wide.
const MEDIA = {
  homeHeroFamily: "/images/african-american-family.jpg",
  homeHeroLearning: "/images/family-learning.jpg",
  homeHeroFather: "/images/father-children.jpg",
  homeNeedDistribution: "/images/volunteer-distribution.jpg",
  homeNeedCare: "/images/volunteer-wheelchair.jpg",
  homeNeedBox: "/images/charity-box.jpg",
  homeCampaign: "/images/campus-vision.jpg",
  aboutHeroTeam: "/images/community-team.jpg",
  aboutHeroHome: "/images/family-home.jpg",
  aboutStoryHelp: "/images/senior-home-help.jpg",
  aboutStoryWriting: "/images/senior-writing.jpg",
  aboutStoryCare: "/images/senior-care.jpg",
  founder: "/images/lee-wallace.jpg",
  workHeroClassroom: "/images/classroom-students.jpg",
  workHeroTraining: "/images/training.jpg",
  pathwaysHeroHousing: "/images/modern-apartments.jpg",
  pathwaysHeroSupport: "/images/wheelchair-support.jpg",
  bridgeHeroTeacher: "/images/teacher-classroom.jpg",
  bridgeHeroTechnology: "/images/technology-support.jpg",
  campusHeroExterior: "/images/modern-campus.jpg",
  campusHeroHousing: "/images/modern-housing.jpg",
  impactHeroSupport: "/images/support-elder.jpg",
  impactHeroMobility: "/images/mobility-scooter.jpg",
  impactStewardship: "/images/partner-meeting.jpg",
  giveHeroMeeting: "/images/business-meeting.jpg",
  giveHeroTransport: "/images/accessible-transport.jpg",
  donateHeroFood: "/images/food-support.jpg",
  donateHeroSorting: "/images/donation-sorting.jpg",
  majorHeroDiscussion: "/images/team-discussion.jpg",
  majorHeroTable: "/images/team-table.jpg",
  partnerHeroTeam: "/images/team-smiling.jpg",
  partnerHeroAdvisor: "/images/advisor-couple.jpg",
  storiesHeroCommunity: "/images/veteran-community.jpg",
  storiesHeroVeteran: "/images/veteran-flag.jpg",
  contactHeroOutreach: "/images/outreach.jpg",
  contactHeroTechnology: "/images/tech-classroom.jpg",
} as const;

type Slide = { src: string; alt: string; position?: string };
type Card = { title: string; copy: string; href?: string; kicker?: string; external?: boolean };

const NAV = [
  ["About", "/about"], ["Our Work", "/our-work"], ["The Campus", "/campus"],
  ["Impact", "/impact"], ["Ways to Give", "/ways-to-give"], ["Partner", "/partner"],
  ["Stories", "/stories"], ["Contact", "/contact"],
] as const;

const bridgeAreas = [
  ["Education & life skills", "Practical learning that builds confidence, capability and everyday independence."],
  ["Workforce & career development", "Job readiness, career exploration and connections to opportunity."],
  ["Food & basic needs", "Connections to food, household essentials and practical assistance."],
  ["Transportation & mobility", "Mobility support that helps people reach work, learning, care and services."],
  ["Care coordination & navigation", "One-to-one guidance and warm connections across complex systems."],
  ["Wellness & supportive services", "Whole-person support that values health, dignity and connection."],
  ["Community connections", "Outreach, events, referrals and trusted local relationships."],
  ["Personal development & empowerment", "Support for confidence, self-direction and meaningful growth."],
];

const populations = [
  ["Youth & Young Adults", "Housing, education, workforce development and supportive services."],
  ["Families", "Housing stability, food and basic needs, navigation and family-centered support."],
  ["Veterans & Military Families", "Housing stability, transportation, employment and supportive services."],
  ["Seniors", "Housing pathways, mobility, wellness connections and practical support."],
  ["People with Disabilities", "Accessible housing pathways, transportation, navigation and community connection."],
  ["Underserved Neighbors", "Responsive services for people and communities facing barriers to stability."],
];

const donorMotivations = [
  ["Serve People Today", "Your gift helps provide practical support today.", "/donate?fund=serve-today"],
  ["Build for Tomorrow", `Help build the infrastructure ${ORG} needs to expand housing, services and opportunity.`, "/donate?fund=campus"],
  [`Strengthen ${ORG}`, "Invest in the people, technology, systems and infrastructure that make sustainable impact possible.", "/donate?fund=strengthen"],
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "0px 0px -9%", threshold: 0.08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>{children}</div>;
}

function RotatingMedia({ slides, className = "", label, eager = false }: { slides: Slide[]; className?: string; label?: string; eager?: boolean }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % slides.length), 4200);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  useEffect(() => {
    if (slides.length < 2) return;
    const preload = window.setTimeout(() => {
      const image = new Image();
      image.decoding = "async";
      image.src = slides[(active + 1) % slides.length].src;
    }, 850);
    return () => window.clearTimeout(preload);
  }, [active, slides]);
  const move = (step: number) => setActive(value => (value + step + slides.length) % slides.length);
  const slide = slides[active];
  return <div className={`rotating-media ${className}`}>
    <div className="rotating-stage">
      <img key={`${slide.src}-${active}`} className="is-active" src={slide.src} alt={slide.alt} loading={eager && active === 0 ? "eager" : "lazy"} fetchPriority={eager && active === 0 ? "high" : "auto"} decoding="async" style={{ objectPosition: slide.position || "center" }} />
    </div>
    {slides.length > 1 && <><div className="carousel-progress" aria-hidden="true"><span key={active} /></div><div className="carousel-arrows" aria-label="Image carousel controls"><button type="button" aria-label="Show previous image" onClick={() => move(-1)}>←</button><button type="button" aria-label="Show next image" onClick={() => move(1)}>→</button></div><div className="carousel-dots" aria-label="Choose image">{slides.map((item, index) => <button key={item.src} type="button" className={index === active ? "active" : ""} aria-label={`Show image ${index + 1} of ${slides.length}`} aria-pressed={index === active} onClick={() => setActive(index)} />)}</div></>}
    {label && <span className="photo-label">{label}</span>}
  </div>;
}

function Logo() {
  return <a className="logo" href="/" aria-label={`${ORG} home`}><img className="logo-mark" src="/uss-logo.svg" alt="" /><span className="logo-copy"><strong>{ORG}</strong><small>Serve today. Build tomorrow.</small></span></a>;
}

function Button({ href, children, variant = "gold", external }: { href: string; children: ReactNode; variant?: "gold" | "ghost" | "teal"; external?: boolean }) {
  const opensNew = external ?? /^https?:\/\//.test(href);
  return <a className={`button button-${variant}`} href={href} target={opensNew ? "_blank" : undefined} rel={opensNew ? "noreferrer" : undefined}><span>{children}</span><Arrow /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => { const update = () => setScrolled(window.scrollY > 24); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  useEffect(() => setOpen(false), [pathname]);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><div className="header-inner"><Logo /><nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Primary navigation">{NAV.map(([label, href]) => <a key={href} className={pathname === href ? "active" : ""} href={href}>{label}</a>)}</nav><a className="header-donate" href="/donate"><span>Donate now</span> <Arrow /></a><button className="menu-toggle" type="button" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}><span /><span /><span /></button></div></header>;
}

function ExternalLink({ href, children, className = "", ariaLabel }: { href: string; children: ReactNode; className?: string; ariaLabel?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel}>{children}</a>;
}

function Footer() {
  return <footer className="footer"><div className="footer-top wrap"><div className="footer-brand"><Logo /><p>Expanding hope, housing and support—so people can move from immediate need toward lasting stability.</p><p className="location">Serving within multiple communities in San Antonio and other cities.</p></div><div><h3>Explore</h3><a href="/about">About</a><a href="/our-work">Our Work</a><a href="/campus">The Campus</a><a href="/impact">Impact</a><a href="/stories">Stories</a></div><div><h3>Take action</h3><a href="/donate">Donate</a><a href="/ways-to-give">Ways to Give</a><a href="/major-gifts">Major Gifts</a><a href="/partner">Partner</a><a href="/contact">Contact</a></div><div className="footer-contact"><h3>Contact & follow</h3><ExternalLink href={LINKS.maps}>{LINKS.addressLineOne}<br />{LINKS.addressLineTwo}</ExternalLink><a href={LINKS.phoneHref}>{LINKS.phoneDisplay}</a><a href={`mailto:${LINKS.infoEmail}`}>{LINKS.infoEmail}</a><div className="socials" aria-label={`${ORG} social channels`}><ExternalLink href={LINKS.facebook} className="social-link" ariaLabel="Follow on Facebook">f</ExternalLink><ExternalLink href={LINKS.instagram} className="social-link" ariaLabel="Follow on Instagram">ig</ExternalLink><ExternalLink href={LINKS.linkedin} className="social-link" ariaLabel="Connect on LinkedIn">in</ExternalLink></div><ExternalLink className="photo-credit" href="https://www.pexels.com">Representative photography from Pexels</ExternalLink></div></div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} {ORG}</span><span><a href="/privacy">Privacy</a><a href="/terms">Terms</a></span></div></footer>;
}

function Hero({ eyebrow, title, body, slides, primary, secondary, conceptual = false, compact = false }: { eyebrow: string; title: ReactNode; body: string; slides?: Slide[]; primary: [string, string]; secondary?: [string, string]; conceptual?: boolean; compact?: boolean }) {
  return <section className={`hero ${compact ? "hero-compact" : ""} ${slides ? "hero-has-media" : "hero-no-media"}`}>
    {slides && <RotatingMedia slides={slides} className="hero-media" eager label={conceptual ? "Conceptual vision · representative photography" : "Representative community photography"} />}
    <div className="hero-overlay" /><div className="hero-grain" />
    <div className="wrap hero-content"><div className="hero-sequence"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="hero-copy">{body}</p><div className="hero-actions"><Button href={primary[1]}>{primary[0]}</Button>{secondary && <Button href={secondary[1]} variant="ghost">{secondary[0]}</Button>}</div></div></div>
  </section>;
}

function Section({ children, tone = "white", id, className = "" }: { children: ReactNode; tone?: "white" | "mist" | "navy" | "teal"; id?: string; className?: string }) { return <section id={id} className={`section section-${tone} ${className}`}><div className="wrap">{children}</div></section>; }
function SectionHead({ eyebrow, title, copy, center = false }: { eyebrow?: string; title: ReactNode; copy?: string; center?: boolean }) { return <Reveal className={`section-head ${center ? "center" : ""}`}>{eyebrow && <p className="eyebrow dark">{eyebrow}</p>}<h2>{title}</h2>{copy && <p>{copy}</p>}</Reveal>; }
function PhotoSplit({ slides, eyebrow, title, children, reverse = false, label, portrait = false }: { slides: Slide[]; eyebrow?: string; title: ReactNode; children: ReactNode; reverse?: boolean; label?: string; portrait?: boolean }) { return <div className={`photo-split ${reverse ? "reverse" : ""} ${portrait ? "portrait-split" : ""}`}><Reveal className="photo-frame"><RotatingMedia slides={slides} label={label} /></Reveal><Reveal className="split-copy" delay={100}>{eyebrow && <p className="eyebrow dark">{eyebrow}</p>}<h2>{title}</h2>{children}</Reveal></div>; }

function CardGrid({ items, columns = 3 }: { items: Card[]; columns?: 2 | 3 | 4 }) {
  return <div className={`card-grid cols-${columns}`}>{items.map((item, i) => <Reveal key={item.title} delay={(i % 4) * 70}>{item.href ? <a className="feature-card" href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined}><div className="card-index">{String(i + 1).padStart(2, "0")}</div><div className="card-body">{item.kicker && <p className="card-kicker">{item.kicker}</p>}<h3>{item.title}</h3><p>{item.copy}</p><span className="text-link">Explore <Arrow /></span></div></a> : <article className="feature-card"><div className="card-index">{String(i + 1).padStart(2, "0")}</div><div className="card-body">{item.kicker && <p className="card-kicker">{item.kicker}</p>}<h3>{item.title}</h3><p>{item.copy}</p></div></article>}</Reveal>)}</div>;
}

function Pathway({ labels }: { labels: string[] }) { return <Reveal className="pathway">{labels.map((label, i) => <div className="path-node" key={label}><span>{String(i + 1).padStart(2, "0")}</span><strong>{label}</strong></div>)}</Reveal>; }
function Callout({ title, children, action }: { title: string; children: ReactNode; action?: [string, string] }) { return <Reveal className="callout"><div><p className="eyebrow">{ORG}</p><h3>{title}</h3><div>{children}</div></div>{action && <Button href={action[1]}>{action[0]}</Button>}</Reveal>; }
function FinalCta() { return <section className="final-cta"><div className="cta-orbit cta-orbit-one" /><div className="cta-orbit cta-orbit-two" /><Reveal className="wrap"><p className="eyebrow">Help us build the pathways</p><h2>Serve people today.<br />Build for tomorrow.</h2><p>Together, we can create communities where people have not only a place to turn—but a pathway forward.</p><div className="hero-actions"><Button href="/donate">Donate</Button><Button href="/campus" variant="ghost">Support the campus</Button><Button href="/partner" variant="teal">Become a partner</Button></div></Reveal></section>; }
function DonorArchitecture() { return <Section tone="mist"><SectionHead eyebrow="The invitation" title="Three ways to move the mission forward." copy="Choose the kind of impact that aligns with what matters most to you." center /><CardGrid items={donorMotivations.map(([title, copy, href]) => ({ title, copy, href }))} /></Section>; }

function CampaignSection() {
  return <section className="campaign-band"><img src={MEDIA.homeCampaign} alt="Conceptual community housing and services campus" loading="lazy" /><div className="campaign-overlay" /><div className="campaign-glow" /><div className="wrap campaign-content"><Reveal><p className="eyebrow">Build for tomorrow · capital campaign</p><div className="campaign-number"><span>$4,000,000</span></div><h2>Campus Campaign</h2></Reveal><div className="campaign-facts"><Reveal delay={100}><span>Our goal</span><strong>$4 million</strong></Reveal><Reveal delay={180}><span>Purpose</span><strong>Acquire and develop the initial {ORG} Community Housing &amp; Services Campus</strong></Reveal><Reveal delay={260}><span>Status</span><strong>Campaign launching—seeking lead investors, foundations, corporations and major donors</strong></Reveal></div><Reveal delay={320} className="hero-actions"><Button href="/campus">Explore the campus</Button><Button href="/donate?fund=campus" variant="ghost">Support the campaign</Button></Reveal></div></section>;
}

function HomePage() {
  return <>
    <Hero eyebrow={`${ORG} · Serving multiple communities`} title={<>Safe. Supported.<br /><em>Stable.</em></>} body="Help build the systems, housing and services communities need to create lasting stability. Serve people today. Build for tomorrow." slides={[{ src: MEDIA.homeHeroFamily, alt: "African American family spending time together at home", position: "center 38%" }, { src: MEDIA.homeHeroLearning, alt: "Family learning together at home" }, { src: MEDIA.homeHeroFather, alt: "Father sharing a joyful moment with his children" }]} primary={["Donate now", "/donate"]} secondary={["Explore the $4M campaign", "/campus"]} />
    <Section id="need"><PhotoSplit slides={[{ src: MEDIA.homeNeedDistribution, alt: "Volunteers preparing practical support" }, { src: MEDIA.homeNeedCare, alt: "Volunteer supporting a community member" }, { src: MEDIA.homeNeedBox, alt: "Hands preparing a box of donated essentials" }]} eyebrow="The need" title="Interconnected barriers need connected pathways."><p>People experiencing housing instability or other barriers to stability rarely face just one challenge. Housing, transportation, employment, education, food access, health and well-being, and supportive services are often interconnected.</p><p>{ORG} brings these pieces together—meeting people where they are and helping them move forward.</p><a className="text-link" href="/our-work">Explore the response <Arrow /></a></PhotoSplit></Section>
    <Section tone="mist" id="response"><SectionHead eyebrow={`The ${ORG} response`} title={<>Safe. Supported. <span className="teal-text">Stable.</span></>} copy={`At ${ORG}, lasting change begins with meeting people where they are—and helping them move forward.`} center /><CardGrid items={[{ title: "Safe", copy: "Immediate protection and compassionate care." }, { title: "Supported", copy: "Essential services and personalized guidance." }, { title: "Stable", copy: "Long-term housing, independence, and opportunity." }]} /></Section>
    <Section tone="navy" id="model"><SectionHead eyebrow="The model" title="Pathways to Home + Bridge to Stability." copy="Housing solutions and essential services work together around the realities people face." /><CardGrid columns={2} items={[{ title: "Pathways to Home", copy: "A continuum of housing solutions designed to meet different stages of need—from immediate shelter and rapid rehousing to transitional and permanent supportive housing.", href: "/our-work/pathways-to-home" }, { title: "Bridge to Stability", copy: "Education, workforce development, food, transportation, care coordination, wellness and community support that help people move forward.", href: "/our-work/bridge-to-stability" }]} /></Section>
    <Section tone="mist" id="who-we-serve"><SectionHead eyebrow="Who we serve" title="Dignity, access and opportunity across generations." copy={`${ORG} is building responsive pathways for people and families with different starting points and different needs.`} /><CardGrid columns={3} items={populations.map(([title, copy]) => ({ title, copy }))} /></Section>
    <Section><SectionHead eyebrow={`Why give to ${ORG}?`} title="Integrated. Community-centered. Built for scale." copy={`${ORG} brings housing, essential services, education, workforce development, transportation, technology, community support and enterprise under one organizational framework.`} center /><Reveal className="framework-grid">{["Housing", "Essential Services", "Education", "Workforce Development", "Transportation", "Technology", "Community Support", "Enterprise"].map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, "0")}</span><strong>{item}</strong></div>)}</Reveal><p className="center-copy">People need more than a service. They need pathways. This connected model is designed to serve people now, strengthen the organization and build sustainable capacity for the future.</p></Section>
    <CampaignSection />
    <DonorArchitecture />
    <Section><SectionHead eyebrow="One person. One family. One community at a time." title="People need more than a service. They need pathways." center /><Pathway labels={["Meet people where they are", "Address immediate needs", "Build stability", "Create opportunity", "Strengthen communities"]} /><div className="center-action"><Button href="/our-work" variant="teal">See our approach</Button></div></Section>
    <FinalCta />
  </>;
}

function AboutPage() {
  return <>
    <Hero compact eyebrow={`About ${ORG}`} title="From One Home to a Community Vision." body={`${ORG} was founded in 2018 and has grown through direct community service toward a permanent campus and a connected, scalable model.`} slides={[{ src: MEDIA.aboutHeroTeam, alt: "Community team gathered together" }, { src: MEDIA.aboutHeroHome, alt: "Family together in a welcoming home" }]} primary={["Support the mission", "/donate"]} secondary={["Explore our work", "/our-work"]} />
    <Section><PhotoSplit slides={[{ src: MEDIA.aboutStoryHelp, alt: "Community support provided at home" }, { src: MEDIA.aboutStoryWriting, alt: "An older adult building confidence through learning" }, { src: MEDIA.aboutStoryCare, alt: "Compassionate support for an older adult" }]} eyebrow="Our story" title="A commitment to people. A vision for stronger communities."><p>{ORG} began in 2018 with a simple conviction: lasting change starts by meeting people where they are and helping them move forward.</p><p>As the organization served communities directly, it saw how housing, food, transportation, employment, education, technology, wellness and supportive services intersect. That experience shaped a bigger vision—one connected system where those pathways can meet.</p></PhotoSplit></Section>
    <Section tone="navy"><div className="statement-grid"><Reveal><p className="eyebrow">Our Mission · Empowering Communities</p><h2>Helping people stabilize, rebuild and thrive.</h2><p>{ORG} provides housing, essential services, and direct support to individuals and families facing homelessness or poverty, helping people of all ages stabilize, rebuild, and thrive.</p></Reveal><Reveal delay={120}><p className="eyebrow">Our Vision · Strategic Roadmap</p><h2>Dignity, hope and access for every person.</h2><p>A world where every person has access to safe housing, vital community resources, and the empowering support needed to live with dignity and hope.</p></Reveal></div></Section>
    <Section tone="mist"><SectionHead eyebrow="Strategic roadmap" title="From local service to scalable community impact." center /><Pathway labels={["Local Impact", "Community Infrastructure", "Regional Expansion", "National Impact"]} /></Section>
    <Section><SectionHead eyebrow="Our history" title="Service shaped the model. The model shapes what comes next." /><div className="timeline"><Reveal><article><span>2018</span><h3>{ORG} begins</h3><p>The organization is founded with a commitment to direct service, dignity and community.</p></article></Reveal><Reveal delay={80}><article><span>Today</span><h3>Growing through service</h3><p>Community assistance, outreach, partnerships and program development continue to shape the model.</p></article></Reveal><Reveal delay={160}><article><span>Next</span><h3>A permanent campus</h3><p>The $4 million campaign seeks to acquire and develop the initial Community Housing &amp; Services Campus.</p></article></Reveal><Reveal delay={240}><article><span>Future</span><h3>A scalable framework</h3><p>The long-term vision is an integrated, community-centered model that can grow across communities.</p></article></Reveal></div></Section>
    <Section tone="mist"><SectionHead eyebrow="Core values" title="How United Social Services Inc. (USS) leads and serves." /><CardGrid columns={4} items={[{ title: "Accountability", copy: "We act with responsibility, transparency, and stewardship in every decision and action." }, { title: "Excellence", copy: "We pursue the highest standards of quality, innovation, and continuous improvement in serving our communities." }, { title: "Integrity", copy: "We lead with honesty, ethics, and trust, ensuring our actions reflect our mission and values." }, { title: "Community Empowerment", copy: "We strengthen individuals, families, and communities by fostering collaboration, opportunity, and self-sufficiency." }]} /></Section>
    <Section><PhotoSplit portrait slides={[{ src: MEDIA.founder, alt: "Mr. Lee C. Wallace, Founder of United Social Services Inc. (USS)", position: "center 18%" }]} eyebrow="Founder" title="Leadership grounded in service." label="Mr. Lee C. Wallace · Founder"><p>Mr. Lee C. Wallace founded {ORG} in 2018. His leadership connects direct community service with a long-term vision for housing, essential services, opportunity and stronger community infrastructure.</p><div className="founder-signature"><strong>Mr. Lee C. Wallace</strong><span>Founder, {ORG}</span><a href={`mailto:${LINKS.founderEmail}`}>{LINKS.founderEmail}</a></div></PhotoSplit></Section>
    <FinalCta />
  </>;
}

function OurWorkPage() {
  return <>
    <Hero compact eyebrow={`The ${ORG} response`} title="Safe. Supported. Stable." body="Housing and essential services belong in one connected pathway—because the barriers people face are interconnected." slides={[{ src: MEDIA.workHeroClassroom, alt: "Students learning together in a classroom" }, { src: MEDIA.workHeroTraining, alt: "Community education and skills training" }]} primary={["Explore Pathways to Home", "/our-work/pathways-to-home"]} secondary={["Explore Bridge to Stability", "/our-work/bridge-to-stability"]} />
    <Section><SectionHead eyebrow="Our approach" title="Meet people where they are—and help them move forward." copy={`${ORG} is working to create an integrated system where pathways to housing, support and opportunity can connect.`} /><Pathway labels={["Meet people where they are", "Address immediate needs", "Build stability", "Create opportunity", "Strengthen communities"]} /><div className="approach-details">{["We recognize that every individual and family enters the journey from a different starting point.", "We help connect people with practical resources, housing opportunities, and essential support.", "We focus on the services and connections that can help people strengthen their foundation.", "We support pathways toward education, employment, independence, and personal growth.", "When individuals and families become more stable, communities become stronger."].map((copy, i) => <Reveal key={copy} delay={(i % 3) * 70}><article><span>{String(i + 1).padStart(2, "0")}</span><p>{copy}</p></article></Reveal>)}</div></Section>
    <Section tone="navy"><SectionHead eyebrow="Two connected pathways" title="Housing that meets people where they are. Support that helps people move forward." /><CardGrid columns={2} items={[{ title: "Pathways to Home", copy: "A continuum of housing solutions designed for different stages of need—from immediate shelter and rapid rehousing to transitional and permanent supportive housing.", href: "/our-work/pathways-to-home" }, { title: "Bridge to Stability", copy: "Essential services and community-based support that strengthen stability, increase opportunity and build greater independence.", href: "/our-work/bridge-to-stability" }]} /></Section>
    <Section tone="mist"><SectionHead eyebrow="The motto" title="The United Social Services Inc. (USS) 3’s." center /><CardGrid items={[{ title: "Safe", copy: "Immediate protection and compassionate care." }, { title: "Supported", copy: "Essential services and personalized guidance." }, { title: "Stable", copy: "Long-term housing, independence, and opportunity." }]} /></Section>
    <FinalCta />
  </>;
}

function PathwaysPage() {
  return <>
    <Hero compact eyebrow="Pathways to Home" title="Housing that meets people where they are." body={`${ORG} is developing a continuum of housing solutions designed to respond to different levels and stages of need.`} slides={[{ src: MEDIA.pathwaysHeroHousing, alt: "Modern housing designed around community" }, { src: MEDIA.pathwaysHeroSupport, alt: "Supportive assistance for a wheelchair user" }]} primary={["Support housing pathways", "/donate?fund=serve-today"]} secondary={["Explore the campus", "/campus"]} />
    <Section><SectionHead eyebrow="A continuum of housing" title="From immediate need toward a safe, stable place to call home." copy="The goal is not simply to provide a place to stay. It is to create pathways toward stability, independence and opportunity." /><CardGrid columns={3} items={[{ title: "Immediate Shelter", copy: "A safe response when protection and stability cannot wait." }, { title: "Rapid Rehousing", copy: "Focused support toward a faster return to stable housing." }, { title: "Transitional Housing", copy: "Time-limited housing with services that support the next step." }, { title: "Supportive Housing", copy: "Housing connected with ongoing services for people facing complex barriers." }, { title: "Permanent Supportive Housing", copy: "Longer-term housing paired with supportive services and community connection." }, { title: "Housing Navigation", copy: "Practical guidance, coordination and connections across housing systems." }]} /></Section>
    <Section tone="navy"><Callout title="Housing is the foundation—not the whole journey." action={["See Bridge to Stability", "/our-work/bridge-to-stability"]}><p>Education, employment, transportation, food access, wellness and personalized guidance can help turn a housing opportunity into lasting stability.</p></Callout></Section>
    <FinalCta />
  </>;
}

function BridgePage() {
  return <>
    <Hero compact eyebrow="Bridge to Stability" title="Support that helps people move forward." body="Housing alone cannot address every barrier. Essential services and community-based support can strengthen stability, increase opportunity and help build greater independence." slides={[{ src: MEDIA.bridgeHeroTeacher, alt: "Teacher guiding a community classroom" }, { src: MEDIA.bridgeHeroTechnology, alt: "Technology support opening access to opportunity" }]} primary={["Support essential services", "/donate?fund=serve-today"]} secondary={["Explore housing pathways", "/our-work/pathways-to-home"]} />
    <Section><SectionHead eyebrow="Essential services" title="One connected bridge. Many practical supports." /><CardGrid columns={4} items={bridgeAreas.map(([title, copy]) => ({ title, copy }))} /></Section>
    <Section tone="mist"><SectionHead eyebrow="Why connection matters" title="Needs change over time. Pathways should connect." copy="A person may need emergency assistance today, housing tomorrow, employment support next month, and continued community connection as they build a more stable future." center /><div className="center-action"><Button href="/donate" variant="teal">Help build the pathways</Button></div></Section>
    <FinalCta />
  </>;
}

function CampusPage() {
  return <>
    <Hero compact conceptual eyebrow="$4,000,000 Campus Campaign" title="Build the infrastructure to expand the model." body={`Help ${ORG} acquire and develop the initial Community Housing & Services Campus—a permanent platform for housing, support, learning, workforce and community connection.`} slides={[{ src: MEDIA.campusHeroExterior, alt: "Conceptual modern community campus" }, { src: MEDIA.campusHeroHousing, alt: "Conceptual community-centered housing" }]} primary={["Support the campaign", "/donate?fund=campus"]} secondary={["Discuss a major gift", "/major-gifts"]} />
    <Section><Reveal className="campaign-summary"><div><p className="eyebrow dark">Campaign objective</p><strong>$4M</strong><span>Initial campus goal</span></div><div><h2>A permanent home for connected pathways.</h2><p>The campaign is launching and seeking lead investors, foundations, corporations and major donors. Funding will support the acquisition and development of the initial {ORG} Community Housing &amp; Services Campus.</p></div></Reveal></Section>
    <Section tone="navy"><SectionHead eyebrow="Campus ecosystem" title="Housing + services + opportunity in one community-centered setting." center /><div className="priority-grid">{["Housing", "Essential Services", "Education", "Workforce", "Transportation", "Technology", "Community Support", "Enterprise"].map((item, i) => <Reveal key={item} delay={(i % 4) * 60}><div><span>{String(i + 1).padStart(2, "0")}</span>{item}</div></Reveal>)}</div></Section>
    <Section tone="mist"><SectionHead eyebrow="Campaign status" title="Launching with clear purpose." center /><CardGrid items={[{ title: "Our Goal", copy: "$4 million." }, { title: "Our Purpose", copy: `Acquire and develop the initial ${ORG} Community Housing & Services Campus.` }, { title: "Our Invitation", copy: "Lead investors, foundations, corporations and major donors are invited to help build the infrastructure." }]} /></Section>
    <DonorArchitecture />
    <FinalCta />
  </>;
}

function ImpactPage() {
  return <>
    <Hero compact eyebrow={`Impact at ${ORG}`} title="Proof in service. Discipline in what comes next." body="United Social Services Inc. (USS) has grown through direct community service since 2018. The next chapter pairs measurable outcomes with a permanent campus and scalable model." slides={[{ src: MEDIA.impactHeroSupport, alt: "Practical support for an older adult" }, { src: MEDIA.impactHeroMobility, alt: "A community member gaining mobility and independence" }]} primary={["Support the work", "/donate"]} secondary={["Read our story", "/about"]} />
    <Section><SectionHead eyebrow="What we can responsibly say" title="A record of service. A commitment to stronger measurement." copy="This site does not invent participant counts or outcomes. As programs and the campus grow, United Social Services Inc. (USS) intends to publish clear, verified indicators of reach, housing progress, service connection and organizational capacity." /><CardGrid columns={4} items={[{ title: "2018", copy: "The year United Social Services Inc. (USS) began serving." }, { title: "Direct Service", copy: "Community needs and relationships have shaped the model." }, { title: "Connected Model", copy: "Housing and essential services are designed to work together." }, { title: "$4M Vision", copy: "The initial campus campaign creates a clear infrastructure goal." }]} /></Section>
    <Section tone="mist"><PhotoSplit reverse slides={[{ src: MEDIA.impactStewardship, alt: "Team meeting focused on stewardship and planning" }]} eyebrow="Transparency & stewardship" title="Responsible resources. Clear intent."><p>{ORG} centers responsible operations, governance and respect for formally accepted donor restrictions. Online financial gifts are completed through clearly labeled third-party payment providers.</p><Button href="/ways-to-give" variant="teal">Ways to give</Button></PhotoSplit></Section>
    <FinalCta />
  </>;
}

function WaysToGivePage() {
  return <>
    <Hero compact eyebrow={`Ways to support ${ORG}`} title="Give money, needed items, expertise or partnership." body="Choose the path that fits you. Every confirmed external giving and registry link is clearly labeled and opens in a new tab." slides={[{ src: MEDIA.giveHeroMeeting, alt: "Business leaders discussing community investment" }, { src: MEDIA.giveHeroTransport, alt: "Accessible transportation supporting independence" }]} primary={["Donate", "/donate"]} secondary={["Contact us", "/contact"]} />
    <Section><SectionHead eyebrow="Financial giving" title="Four secure ways to give online." copy={`Visit the ${ORG} donation page to understand the fundraising priorities, then choose your preferred provider.`} /><CardGrid columns={4} items={[{ title: "Zeffy", copy: "Complete a direct online donation through the confirmed Zeffy form.", href: LINKS.zeffy, external: true }, { title: "PayPal", copy: `Donate through the confirmed ${ORG} PayPal page.`, href: LINKS.paypal, external: true }, { title: "Cash App", copy: "Give directly through the confirmed $USS2018 Cash App destination.", href: LINKS.cashApp, external: true }, { title: "Venmo", copy: "Give through the confirmed @USS2018 Venmo destination.", href: LINKS.venmo, external: true }]} /></Section>
    <Section tone="mist"><SectionHead eyebrow="In-kind support" title="Give needed items through a confirmed registry." copy="Registry purchases open directly with the selected retailer." /><CardGrid columns={2} items={[{ title: "Walmart Registry", copy: "View material and in-kind needs on the confirmed Walmart registry.", href: LINKS.walmart, external: true }, { title: "Amazon Wish List", copy: "View needed items on the confirmed Amazon wish list.", href: LINKS.amazon, external: true }]} /></Section>
    <Section><SectionHead eyebrow="Other ways to help" title="Bring resources, expertise or shared purpose." /><CardGrid columns={3} items={[{ title: "Corporate Support", copy: "Philanthropy, sponsorship, matching gifts, employee giving and strategic partnership.", href: "/partner" }, { title: "Property, Vehicles & Equipment", copy: "Potential in-kind assets are considered through a direct conversation and responsible review.", href: "/contact?topic=in-kind" }, { title: "Professional Services", copy: "Legal, financial, construction, technology, communications and advisory expertise.", href: "/partner" }]} /></Section>
    <Section tone="navy"><Callout title="In-kind and asset gifts require review." action={["Start a conversation", "/contact"]}><p>{ORG} does not imply automatic acceptance, appraisal or tax treatment. Please contact the organization before transferring property, vehicles, equipment or professional services.</p></Callout></Section>
    <FinalCta />
  </>;
}

function DonatePage() {
  const [fund, setFund] = useState("most-needed");
  useEffect(() => setFund(new URLSearchParams(window.location.search).get("fund") || "most-needed"), []);
  const labels: Record<string, string> = { "serve-today": "Serve People Today", campus: "Build for Tomorrow · $4M Campus", strengthen: `Strengthen ${ORG}`, "most-needed": "Where Most Needed" };
  return <>
    <Hero compact eyebrow={`Donate to ${ORG}`} title="Give with clarity. Build with purpose." body="Choose the fundraising purpose that moves you, then complete your gift through a confirmed online provider." slides={[{ src: MEDIA.donateHeroFood, alt: "Food and essentials prepared for community support" }, { src: MEDIA.donateHeroSorting, alt: "Volunteers organizing donated essentials" }]} primary={["Choose a giving method", "#give"]} secondary={["Explore the $4M campaign", "/campus"]} />
    <Section id="give"><SectionHead eyebrow="Your selected purpose" title={labels[fund] || labels["most-needed"]} copy={`The payment provider may not carry this website selection automatically. If a designation field is available, enter your chosen purpose there; otherwise contact ${ORG} before making a restricted gift.`} /><div className="giving-methods"><Reveal><article className="giving-feature"><p className="eyebrow">Featured online option</p><h2>Donate with Zeffy</h2><p>Open the confirmed {ORG} Zeffy donation form in a secure new tab.</p><Button href={LINKS.zeffy} variant="teal">Donate with Zeffy</Button></article></Reveal><Reveal delay={100} className="giving-secondary"><ExternalLink href={LINKS.paypal}><span>PayPal</span><strong>Donate with PayPal <Arrow /></strong></ExternalLink><ExternalLink href={LINKS.cashApp}><span>Cash App</span><strong>Give with Cash App <Arrow /></strong></ExternalLink><ExternalLink href={LINKS.venmo}><span>Venmo</span><strong>Give with Venmo <Arrow /></strong></ExternalLink></Reveal></div></Section>
    <DonorArchitecture />
    <Section><div className="donate-layout"><div><SectionHead eyebrow="Give needed items" title="Support through a registry." copy="In-kind purchases can be made through the confirmed Amazon and Walmart destinations." /><div className="registry-buttons"><Button href={LINKS.walmart} variant="teal">View Walmart Registry</Button><Button href={LINKS.amazon} variant="teal">View Amazon Wish List</Button></div></div><aside className="trust-panel"><p className="eyebrow">Trust & stewardship</p><h3>Your intent matters.</h3><ul><li>{ORG} is a tax-exempt 501(c)(3) nonprofit corporation.</li><li>Donor restrictions are honored only when formally accepted.</li><li>Online gifts are processed by the selected third-party provider.</li><li>Consult your tax advisor regarding deductibility.</li></ul><div className="trust-links"><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></aside></div></Section>
  </>;
}

function MajorGiftsPage() {
  return <>
    <Hero compact eyebrow="Major gifts & campaign leadership" title="Accelerate what is possible." body={`Lead donors can help ${ORG} advance the $4 million campus campaign, housing, transportation, technology, services and organizational capacity.`} slides={[{ src: MEDIA.majorHeroDiscussion, alt: "Leaders planning a high-impact community investment" }, { src: MEDIA.majorHeroTable, alt: "Collaborative team meeting around a shared vision" }]} primary={["Discuss a major gift", "/contact?topic=major-gift"]} secondary={["See the campus", "/campus"]} />
    <Section><SectionHead eyebrow="Priority areas" title="Create a mission-aligned conversation." /><CardGrid columns={3} items={["Campus", "Housing", "Transportation", "Technology", "Services", "Organizational Capacity"].map(title => ({ title, copy: `Explore a tailored gift conversation around verified ${ORG} priorities and appropriate donor restrictions.`, href: "/contact?topic=major-gift" }))} /></Section>
    <Section tone="navy"><Callout title="A thoughtful major-gift conversation." action={["Start the conversation", "/contact?topic=major-gift"]}><p>Discuss alignment, timing and appropriate donor intent directly with Mr. Lee C. Wallace, Founder of {ORG}, at <a href={`mailto:${LINKS.founderEmail}`}>{LINKS.founderEmail}</a> or <a href={LINKS.phoneHref}>{LINKS.phoneDisplay}</a>.</p></Callout></Section>
    <FinalCta />
  </>;
}

function SimpleInquiryForm({ partner = false }: { partner?: boolean }) {
  const [done, setDone] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `${partner ? "Partnership" : "Website"} inquiry: ${String(form.get("topic") || "General")}`;
    const body = [`Name: ${String(form.get("name") || "")}`, `Email: ${String(form.get("email") || "")}`, `Organization: ${String(form.get("organization") || "Not provided")}`, `Topic: ${String(form.get("topic") || "General")}`, "", String(form.get("message") || "")].join("\n");
    setDone(true);
    window.location.href = `mailto:${LINKS.founderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const topics = partner ? ["Corporate giving", "Sponsorship", "Matching or employee giving", "Property, vehicle or equipment", "Professional services", "Strategic or institutional partnership"] : ["General", "Donation", "Major gift", "Partnership", "Volunteer", "Property", "Vehicle", "Equipment"];
  return <form className="inquiry-form" onSubmit={submit}><div className="form-row"><label className="field"><span>Name</span><input required name="name" autoComplete="name" /></label><label className="field"><span>Email</span><input required name="email" type="email" autoComplete="email" /></label></div><div className="form-row"><label className="field"><span>Organization <small>(optional)</small></span><input name="organization" autoComplete="organization" /></label><label className="field"><span>{partner ? "Partnership type" : "Topic"}</span><select name="topic" defaultValue={topics[0]}>{topics.map(topic => <option key={topic}>{topic}</option>)}</select></label></div><label className="field"><span>Message</span><textarea name="message" required rows={5} /></label><button className="submit-button" type="submit">{partner ? "Email partnership inquiry" : "Email inquiry"} <Arrow /></button>{done && <p className="form-status" role="status">Your email application has been opened with the inquiry addressed to <a href={`mailto:${LINKS.founderEmail}`}>{LINKS.founderEmail}</a>.</p>}<p className="form-helper">Submitting opens your email application. If it does not open, email <a href={`mailto:${LINKS.founderEmail}`}>{LINKS.founderEmail}</a> directly.</p></form>;
}

function PartnerPage() {
  return <>
    <Hero compact eyebrow={`Partner with ${ORG}`} title="Build more when we build together." body="Businesses, foundations, community organizations, faith-based groups and professionals can help expand housing, employment, education, transportation, services and referrals." slides={[{ src: MEDIA.partnerHeroTeam, alt: "A professional team collaborating together" }, { src: MEDIA.partnerHeroAdvisor, alt: "Advisors discussing a community partnership" }]} primary={["Start a partnership inquiry", "#inquiry"]} secondary={["Explore the campus", "/campus"]} />
    <Section><SectionHead eyebrow="Partnership types" title="Bring resources, expertise or shared purpose." /><CardGrid columns={3} items={["Corporate Giving", "Sponsorships", "Matching & Employee Giving", "Property, Vehicles & Equipment", "Professional Services", "Strategic & Institutional Partnership"].map(title => ({ title, copy: `Shape a responsible, clearly defined partnership around verified ${ORG} priorities.` }))} /></Section>
    <Section tone="navy"><SectionHead eyebrow="What partnership can support" title="Today’s services and tomorrow’s capacity." center /><div className="chip-list large inverse">{["Current Services", "$4M Campus", "Technology", "Transportation", "Workforce", "Outreach", "Organizational Capacity"].map(item => <span key={item}>{item}</span>)}</div></Section>
    <Section id="inquiry"><div className="form-shell"><div><p className="eyebrow dark">Partner inquiry</p><h2>Start a conversation.</h2><p>Your inquiry will be addressed to Mr. Lee C. Wallace, Founder of {ORG}.</p><div className="contact-note"><strong>{LINKS.founderEmail}</strong><span>{LINKS.phoneDisplay}</span></div></div><SimpleInquiryForm partner /></div></Section>
    <FinalCta />
  </>;
}

function StoriesPage() {
  return <>
    <Hero compact eyebrow={`Stories from ${ORG}`} title="Behind the mission. Beyond the moment." body="Explore the history, model, campus vision and service ideas shaping the next chapter." slides={[{ src: MEDIA.storiesHeroCommunity, alt: "Veterans and community members gathered in connection" }, { src: MEDIA.storiesHeroVeteran, alt: "A veteran standing with the United States flag" }]} primary={["Explore stories", "#stories"]} secondary={["Support the work", "/donate"]} />
    <Section id="stories"><SectionHead eyebrow="The story of the work" title="Proof, vision and pathways." copy="This editorial hub links to verified organizational information rather than invented participant testimonials or unverified results." /><CardGrid columns={3} items={[{ kicker: "Our history", title: "From One Home to a Community Vision", copy: "How service since 2018 shaped a permanent-campus and scalable-model vision.", href: "/about" }, { kicker: "The model", title: "How connected support becomes a stronger pathway", copy: "Why housing, transportation, learning and practical guidance belong in the same conversation.", href: "/our-work" }, { kicker: "Campus vision", title: "What a community campus can make possible", copy: "A practical, phased place for housing, services, learning, workforce and connection.", href: "/campus" }, { kicker: "Partnership", title: "Building capacity through shared purpose", copy: "How responsible partnerships can strengthen services today and infrastructure tomorrow.", href: "/partner" }, { kicker: "Service spotlight", title: "Mobility is part of stability", copy: "Transportation can connect people to work, learning, care and daily essentials.", href: "/our-work/bridge-to-stability" }, { kicker: "Service spotlight", title: "Technology as a bridge to opportunity", copy: "Digital access and guidance can support learning, employment and connection.", href: "/our-work/bridge-to-stability" }]} /></Section>
    <FinalCta />
  </>;
}

function ContactPage() {
  return <>
    <Hero compact eyebrow={`Contact ${ORG}`} title="Let’s connect around the next right step." body="Route a donation, major-gift, partnership, volunteer or in-kind question to the right conversation." slides={[{ src: MEDIA.contactHeroOutreach, alt: "Community outreach and direct support" }, { src: MEDIA.contactHeroTechnology, alt: "A technology learning session for community members" }]} primary={["Send an inquiry", "#contact-form"]} secondary={["Ways to give", "/ways-to-give"]} />
    <Section><div className="contact-grid"><article><p className="eyebrow dark">Address</p><h3>Mailing & contact</h3><ExternalLink href={LINKS.maps}>{LINKS.addressLineOne}<br />{LINKS.addressLineTwo}</ExternalLink></article><article><p className="eyebrow dark">Phone</p><h3>Call {ORG}</h3><a href={LINKS.phoneHref}>{LINKS.phoneDisplay}</a></article><article><p className="eyebrow dark">General email</p><h3>Organizational contact</h3><a href={`mailto:${LINKS.infoEmail}`}>{LINKS.infoEmail}</a></article><article><p className="eyebrow dark">Website inquiries</p><h3>Mr. Lee C. Wallace · Founder</h3><a href={`mailto:${LINKS.founderEmail}`}>{LINKS.founderEmail}</a></article></div></Section>
    <Section tone="mist" id="contact-form"><div className="form-shell"><div><p className="eyebrow dark">Send an inquiry</p><h2>We’d like to hear from you.</h2><p>{ORG} serves within multiple communities in San Antonio and other cities.</p><div className="contact-note"><strong>{LINKS.phoneDisplay}</strong><span>{LINKS.addressLineOne}<br />{LINKS.addressLineTwo}</span></div></div><SimpleInquiryForm /></div></Section>
  </>;
}

function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const privacy = type === "privacy";
  return <>
    <Hero compact eyebrow={privacy ? "Privacy policy" : "Terms of use"} title={privacy ? "Privacy, explained clearly." : "Clear terms build trust."} body={`${ORG} provides this information so website visitors can understand how this site, inquiries and third-party giving links work.`} primary={["Contact us", "/contact"]} secondary={["Home", "/"]} />
    <Section><article className="legal-copy"><p className="eyebrow dark">Effective August 18, 2026</p><h2>{privacy ? `Privacy Policy for ${ORG}` : `Terms of Use for ${ORG}`}</h2>{privacy ? <>
      <p>{ORG} respects the privacy of website visitors, donors, partners and community members. This policy describes the information involved when you use this website.</p>
      <h3>Information you choose to provide</h3><p>Contact and partnership forms on this website prepare an email in your own email application. Information you enter may include your name, email address, organization, inquiry topic and message. The website does not automatically submit or store that message; you choose whether to send it through your email provider.</p>
      <h3>Donations and registries</h3><p>Financial gifts and registry purchases are completed on third-party websites including Zeffy, PayPal, Cash App, Venmo, Walmart and Amazon. Those providers process information under their own privacy policies and terms. {ORG} does not receive your payment-card information through this website.</p>
      <h3>How information may be used</h3><p>Information sent directly to {ORG} may be used to respond to inquiries, communicate about giving or partnerships, maintain appropriate organizational records and protect the organization and website.</p>
      <h3>Your choices and questions</h3><p>You may choose not to send an inquiry or follow an external link. For privacy questions, email <a href={`mailto:${LINKS.infoEmail}`}>{LINKS.infoEmail}</a> or call <a href={LINKS.phoneHref}>{LINKS.phoneDisplay}</a>.</p>
    </> : <>
      <p>By using this website, you agree to use it lawfully and understand the following terms.</p>
      <h3>Information and availability</h3><p>This website describes the mission, current direction and future plans of {ORG}. Program, property, campaign and service information may change as funding, approvals, partnerships and organizational capacity develop. Website content does not guarantee eligibility, availability, outcomes or timelines.</p>
      <h3>Donations and external services</h3><p>Donations and registry purchases are completed through third-party providers. Their terms, fees, security practices and privacy policies apply when you leave this website. Donor restrictions are effective only when formally accepted by {ORG}. Consult your own advisor regarding legal or tax matters.</p>
      <h3>Acceptable use</h3><p>Do not interfere with the website, attempt unauthorized access, submit unlawful material or misuse the name, logo, content or contact information of {ORG}.</p>
      <h3>Content and trademarks</h3><p>Unless otherwise noted, organizational text, branding and the attached {ORG} logo may not be reproduced for commercial use without permission. Licensed photography remains subject to its source terms.</p>
      <h3>Questions</h3><p>For questions about these terms, email <a href={`mailto:${LINKS.infoEmail}`}>{LINKS.infoEmail}</a> or write to {LINKS.addressLineOne}, {LINKS.addressLineTwo}.</p>
    </>}</article></Section>
  </>;
}

function NotFoundPage() { return <Hero compact eyebrow="Page not found" title="That pathway isn’t here—yet." body={`Return home or explore the work ${ORG} is building for today and tomorrow.`} primary={["Return home", "/"]} secondary={["Explore our work", "/our-work"]} />; }

function RouteContent({ path }: { path: string }) {
  const pages: Record<string, ReactNode> = { "/": <HomePage />, "/about": <AboutPage />, "/our-work": <OurWorkPage />, "/our-work/pathways-to-home": <PathwaysPage />, "/our-work/bridge-to-stability": <BridgePage />, "/campus": <CampusPage />, "/impact": <ImpactPage />, "/ways-to-give": <WaysToGivePage />, "/donate": <DonatePage />, "/major-gifts": <MajorGiftsPage />, "/partner": <PartnerPage />, "/stories": <StoriesPage />, "/contact": <ContactPage />, "/privacy": <LegalPage type="privacy" />, "/terms": <LegalPage type="terms" /> };
  return pages[path] ?? <NotFoundPage />;
}

export default function Site() {
  const pathname = usePathname();
  const path = useMemo(() => (pathname || "/").replace(/\/$/, "") || "/", [pathname]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [path]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content"><RouteContent path={path} /></main><Footer /></>;
}
