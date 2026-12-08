import { useEffect, useState, type ReactNode } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Boxes, Braces, CalendarDays, Code2, Database, Factory, GraduationCap, Layers3, Link2, Mail, Menu, Phone, X } from 'lucide-react';
import PlantArt from './PlantArt';
import Dashboard from './Dashboards';
import { activities, contact, experience, projects, skills } from './portfolio';

const nav = [['Work','work'],['About','about'],['Experience','experience'],['Skills','skills']];
const projectIcons = [Layers3, CalendarDays, Factory, Boxes];
const projectUrl = (slug:string) => `/projects/${slug}`;

function Header({home}: {home:boolean}) {
  const [menu,setMenu] = useState(false);
  const [active,setActive] = useState(window.location.hash.slice(1) || 'work');
  const href = (target:string) => `${home?'':'/'}#${target}`;
  useEffect(() => {
    const update = () => setActive(window.location.hash.slice(1) || 'work');
    window.addEventListener('hashchange',update);
    return () => window.removeEventListener('hashchange',update);
  },[]);
  return <header className="site-header" onKeyDown={e=>{if(e.key==='Escape'&&menu){setMenu(false);document.getElementById('menu-toggle')?.focus();}}}>
    <div className="frame header-row">
      <a href={home?'#top':'/'} className="wordmark" aria-label="Jyoti Rani home"><span className="mark"><Code2 size={19}/></span> Jyoti Rani<span className="wordmark-dot">.</span></a>
      <nav className={`main-nav ${menu?'nav-open':''}`} id="main-navigation" aria-label="Main navigation">
        {nav.map(([title,target]) => <a key={target} href={href(target)} onClick={()=>setMenu(false)} className={active===target?'nav-active':''} aria-current={active===target?'location':undefined}>{title}</a>)}
        <a className="mobile-contact" href={href('contact')} onClick={()=>setMenu(false)}>Contact <ArrowUpRight size={15}/></a>
      </nav>
      <a className="header-contact button button-outline" href={href('contact')}>Get in touch <ArrowUpRight size={16}/></a>
      <button id="menu-toggle" className="menu-toggle" type="button" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} aria-controls="main-navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </div>
  </header>;
}

function SectionTitle({index,label,title,description,id}: {index:string;label:string;title:string;description?:string;id?:string}) {
  return <div className="section-heading">
    <div><div className="eyebrow mono"><span>{index}</span><i/>{label}</div><h2 id={id}>{title}</h2></div>
    {description && <p>{description}</p>}
  </div>;
}

function Tags({items}: {items:string[]}) {
  return <ul className="tags" aria-label="Technologies">{items.map(t=><li key={t}>{t}</li>)}</ul>;
}

function ProjectCard({index}: {index:number}) {
  const p=projects[index];
  const Icon=projectIcons[index];
  return <motion.article whileHover={{y:-4}} className={`project-card ${index===0?'project-featured':''} project-${index}`}>
    <div className="project-content">
      <div className="card-type"><span className="project-icon"><Icon size={18}/></span><span className="mono">{p.category}</span><span className="card-index mono">0{index+1}</span></div>
      <h3><a className="card-link" href={projectUrl(p.slug)}>{p.title}<ArrowUpRight size={22}/></a></h3>
      <p>{p.intro}</p>
      {p.metrics && <div className="card-metrics">{p.metrics.map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div>}
      <Tags items={p.stack}/>
      <span className="case-link">View case study <ArrowRight size={16}/></span>
    </div>
    <div className="project-preview"><Dashboard index={index} compact/></div>
  </motion.article>;
}

function Home() {
  const skillIcons=[Code2,Database,Braces];
  return <main id="main">
    <section className="hero frame" id="top" aria-labelledby="hero-title">
      <motion.div className="hero-copy" initial={{y:12}} animate={{y:0}} transition={{duration:.55}}>
        <div className="identity mono"><span/> HI, I’M JYOTI RANI</div>
        <h1 id="hero-title">Building Digital<br className="desktop-break"/> Solutions for <span>Real-World Industrial Challenges.</span></h1>
        <p className="hero-roles"><span>Full-Stack Developer</span><b/> <span>Python Developer</span><b/> <span>Industrial Automation</span></p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">View Projects <ArrowDown size={17}/></a>
          <a className="button button-outline" href="#about">About Me</a>
          <a className="button button-text" href="#contact">Contact <ArrowUpRight size={16}/></a>
        </div>
      </motion.div>
      <PlantArt/>
    </section>

    <section className="section work-section" id="work"><div className="frame">
      <SectionTitle index="01" label="PROJECT PORTFOLIO" title="Selected work." description="From production planning to plant-wide reporting, software built around the realities of industrial operations."/>
      <div className="projects-grid">{projects.map((p,i)=><ProjectCard key={p.slug} index={i}/>)}</div>
    </div></section>

    <section className="section" id="about"><div className="frame">
      <SectionTitle index="02" label="ABOUT ME" title="Software for the shop floor."/>
      <div className="about-grid">
        <div className="about-copy"><p>I’m Jyoti Rani, a Computer Science Engineering graduate working across Python, full-stack development and industrial digitalization.</p><p>I turn manual manufacturing workflows into centralized, data-driven applications. My work connects production planning, material tracking and operational reporting so teams can review and act on the same information.</p></div>
        <div className="info-card"><GraduationCap size={25}/><div className="mono eyebrow">EDUCATION</div><h3>B.Tech, Computer Science Engineering</h3><p>O.P. Jindal University, Raigarh, Chhattisgarh</p><p className="education-meta">2020 <span/> 72%</p></div>
      </div>
    </div></section>

    <section className="section" id="experience"><div className="frame">
      <SectionTitle index="03" label="EXPERIENCE" title="On-the-ground experience."/>
      <ol className="timeline">{experience.map((job,i)=><li key={job.company}><span className="timeline-num mono">0{i+1}</span><div><h3>{job.company}</h3><p className="job-role">{job.role}</p><p>{job.text}</p></div><time className="job-date">{job.dates}</time></li>)}</ol>
    </div></section>

    <section className="section" id="skills"><div className="frame">
      <SectionTitle index="04" label="TECHNICAL SKILLS" title="Tools of the trade."/>
      <div className="skills-grid">{skills.map(({area,items},i)=>{const Icon=skillIcons[i]; return <div key={area} className="info-card"><Icon size={24}/><h3>{area}</h3><Tags items={items}/></div>;})}</div>
      <div className="beyond"><h3>Workshops & leadership</h3><ul>{activities.map(x=><li key={x}>{x}</li>)}</ul></div>
    </div></section>
  </main>;
}

function ProjectPage({index}: {index:number}) {
  const p=projects[index];
  const next=projects[(index+1)%projects.length];
  return <main id="main" className="frame detail">
    <a className="back-link" href="/#work"><ArrowLeft size={17}/> All projects</a>
    <div className="detail-hero"><div className="eyebrow mono"><span>0{index+1} / 04</span><i/>{p.category}</div><h1>{p.title}</h1><p>{p.intro}</p><Tags items={p.stack}/></div>
    {p.metrics && <div className="detail-metrics">{p.metrics.map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div>}
    <section className="detail-demo" aria-labelledby="demo-title"><SectionTitle id="demo-title" index="01" label={p.system} title="Explore the interface." description="Interactive mockup with illustrative data. It is not connected to a live plant system."/><Dashboard index={index}/></section>
    <section className="detail-story" aria-labelledby="overview-title"><div className="eyebrow mono"><span>02</span><i/> CASE STUDY</div><h2 id="overview-title">Project overview.</h2><p>{p.overview}</p><div className="feature-grid">{p.features.map(([title,text],i)=><article className="info-card" key={title}><span className="eyebrow mono">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><h3 className="tech-heading">Tech stack</h3><Tags items={p.stack}/></section>
    <a className="next-project" href={projectUrl(next.slug)}><div><div className="eyebrow mono">NEXT CASE STUDY</div><h2>{next.title}</h2></div><ArrowUpRight/></a>
  </main>;
}

function ContactLink({href,children}: {href:string;children:ReactNode}) {
  return <a className="contact-link" href={href}>{children}<ArrowUpRight size={17}/></a>;
}

function Contact() {
  return <section className="section contact-section" id="contact" aria-label="Contact"><div className="frame">
    <div className="contact-panel">
      <div><div className="eyebrow mono"><span>05</span><i/> CONTACT</div><h2>Let’s get in touch.</h2><p>Have a project or a role in mind? I’d like to hear from you.</p></div>
      <div className="contact-links">
        <ContactLink href={`mailto:${contact.email}`}><Mail size={19}/><span>{contact.email}</span></ContactLink>
        <ContactLink href={`tel:${contact.phone.replace(/-/g,'')}`}><Phone size={19}/><span>{contact.phone}</span></ContactLink>
        {contact.linkedin && <ContactLink href={contact.linkedin}><Link2 size={19}/><span>LinkedIn</span></ContactLink>}
      </div>
    </div>
  </div></section>;
}

export default function App() {
  const path=window.location.pathname.replace(/\/+$/,'') || '/';
  const index=projects.findIndex(p=>projectUrl(p.slug)===path);
  const home=path==='/';
  useEffect(()=>{
    const title=index>=0?`${projects[index].title} | Jyoti Rani`:home?'Jyoti Rani — Full-Stack & Python Developer':'Page not found | Jyoti Rani';
    const description=index>=0?projects[index].intro:'Jyoti Rani’s developer portfolio. Python, full-stack development and industrial digitalization for real-world manufacturing workflows.';
    document.title=title;
    for(const [key,value] of [['name:description',description],['property:og:title',title],['property:og:description',description]]) {
      const [attribute,name]=key.split(':');
      const meta=document.querySelector(`meta[${attribute}="${name}"]`);
      meta?.setAttribute('content',value);
    }
    const target=window.location.hash.slice(1);
    if(target) requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({behavior:'instant'}));
  },[home,index]);
  return <MotionConfig reducedMotion="user">
    <a href="#main" className="skip-link">Skip to content</a>
    <Header home={home}/>
    {home?<Home/>:index>=0?<ProjectPage index={index}/>:<main id="main" className="frame detail"><div className="detail-hero"><div className="eyebrow mono">404</div><h1>Page not found.</h1><a className="back-link" href="/#work"><ArrowLeft size={17}/> Back to projects</a></div></main>}
    <Contact/>
    <footer><div className="frame footer-row"><a href="/" className="wordmark"><span className="mark"><Code2 size={17}/></span> Jyoti Rani<span className="wordmark-dot">.</span></a><p>© {new Date().getFullYear()} Jyoti Rani</p><a className="back-link" href={home?'#top':'#main'}>Back to top <ArrowUpRight size={16}/></a></div></footer>
  </MotionConfig>;
}
