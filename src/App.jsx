import React, { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Moon, Sun, Download, Code2, Database, Server, Workflow, BrainCircuit, Wrench,
  Menu, X, ExternalLink, FileText, CheckCircle2
} from "lucide-react";

const profile = {
  name: "Aayush Kumar Bhatnagar",
  role: "Associate Software Developer",
  location: "Lucknow, India",
  email: "aayushbhatnagar5131@gmail.com",
  linkedin: "https://www.linkedin.com/in/aayush-bhatnagar-2406b21b9/",
  github: "", // Add your GitHub profile URL to show the link
};

const asset = (file) => `${import.meta.env.BASE_URL}${file}`;

const skills = [
  { group: "Languages", icon: Code2, items: ["C#", "SQL (T-SQL)", "Python", "JavaScript", "HTML", "CSS"] },
  { group: "Backend", icon: Server, items: ["ASP.NET MVC", ".NET Core", "Entity Framework", "ADO.NET"] },
  { group: "Database", icon: Database, items: ["SQL Server", "Database Design", "Stored Procedures", "Query Optimisation"] },
  { group: "APIs & Integration", icon: Workflow, items: ["RESTful APIs", "Web API", "JSON", "Third-Party APIs"] },
  { group: "AI & Machine Learning", icon: BrainCircuit, items: ["Machine Learning", "RAG", "Model Tuning", "AI Chatbots", "NumPy", "Pandas", "Matplotlib", "TensorFlow"] },
  { group: "Tools", icon: Wrench, items: ["Git", "Visual Studio", "Postman", "SSMS", "Jupyter Notebook", "Conda", "Scilab"] },
];

const projects = [
  {
    number: "01",
    type: "Government technology",
    title: "Own Source Revenue Management System",
    description: "A centralised government portal to monitor tax and non-tax revenue and Common Service Center (CSC) performance across Gram Panchayats in Uttar Pradesh.",
    tags: ["ASP.NET MVC", "C#", "SQL Server"],
    details: ["Backend logic and server-side validation for revenue reporting", "REST APIs integrated with CSCs to track transactions and revenue", "Stored procedures and query optimisation for financial data"],
  },
  {
    number: "02",
    type: "OSRMS module · Payments",
    title: "Automated Bank Reconciliation",
    description: "Modules that match bank statements against the internal revenue ledger, supported by bank API integrations.",
    tags: [".NET", "Bank APIs", "SQL Server"],
    details: ["Transaction tracking", "Payment reconciliation", "Monitoring of electronic fund transfers"],
  },
  {
    number: "03",
    type: "OSRMS module · AI",
    title: "Revenue Insights Chatbot",
    description: "An AI chatbot that analyses revenue growth and provides data-driven insights on Gram Panchayat performance.",
    tags: ["Python", "RAG", "Machine Learning"],
    details: ["Revenue growth analysis", "Trend identification", "Insights into Gram Panchayat revenue performance"],
  },
];

const experience = [
  {
    role: "Associate Software Developer",
    company: "Megasoft Information Systems Pvt. Ltd., Lucknow",
    period: "May 2024 – Present",
    points: [
      "Develop and maintain ASP.NET and C# backend logic for the Own Source Revenue Management System (OSRMS).",
      "Integrate bank APIs for transaction tracking, payment reconciliation and electronic fund transfer monitoring.",
      "Implement an AI chatbot using Python, RAG and Machine Learning to analyse revenue growth trends.",
      "Develop and integrate REST APIs with Common Service Centers to monitor transaction counts and revenue metrics.",
      "Build SQL Server objects and stored procedures, and optimise queries to maintain data integrity.",
      "Refactor legacy code to improve API performance and strengthen server-side validation.",
      "Coordinate weekly technical sprint meetings and present progress to stakeholders.",
    ],
  },
];

const education = [
  { title: "B.Tech in Computer Science", place: "Shri Ramswaroop Memorial University, Lucknow", period: "2020 – 2024", points: ["CGPA: 7.01 / 10"] },
  { title: "Certifications", place: "Udemy", points: ["Complete SQL Bootcamp", "C# ASP.NET and .NET Core Specialization", "Complete A.I. and Machine Learning, Data Science Bootcamp"] },
];

function Entry({ marker, title, place, period, points }) {
  return (
    <article className="experience-item">
      <div className="timeline-marker">{marker}</div>
      <div className="experience-main">
        <div className="experience-top">
          <div><h3>{title}</h3><p className="company">{place}</p></div>
          {period && <span className="period">{period}</span>}
        </div>
        <ul>{points.map((point) => <li key={point}><CheckCircle2 size={16} /><span>{point}</span></li>)}</ul>
      </div>
    </article>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hasPhoto, setHasPhoto] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navItems = ["home", "about", "skills", "experience", "projects", "contact"];
  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A</span><span>AB<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map((item) => <a key={item} className={active === item ? "nav-link active" : "nav-link"} href={`#${item}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <div className="top-actions">
          <button className="icon-btn theme-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="icon-btn menu-btn" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</div>
            <h1>Building backend<br /><span className="gradient-text">systems</span><br />that work.</h1>
            <p className="hero-intro">I'm <strong>{profile.name}</strong>, a .NET developer with 2+ years of experience in SQL Server, REST API integration and AI-powered revenue analysis.</p>
            <div className="hero-buttons">
              <a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="btn btn-secondary" href="#contact">Get in touch <ArrowRight size={16} /></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15} /> {profile.location}</span><span className="meta-separator" /> <span>.NET · SQL Server · Python</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="portrait-frame">
              <div className="portrait-top"><span>PROFILE / 001</span><span className="portrait-cross">✳</span></div>
              <div className="portrait-placeholder">
                {hasPhoto
                  ? <img src={asset("Content/ab_photo.png")} alt={profile.name} onError={() => setHasPhoto(false)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  : <div className="avatar-circle">AB</div>}
              </div>
              <div className="portrait-bottom"><span>{profile.role.toUpperCase()}</span><span>INDIA · {new Date().getFullYear()}</span></div>
            </div>
            <div className="floating-card code-card"><span className="code-dot" /> <span>Clean code. Real impact.</span></div>
            <div className="floating-card stack-card"><Code2 size={16} /><span>C# + SQL Server</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading"><span className="section-kicker">01 / ABOUT</span><h2>Engineering with<br /><span className="muted-heading">purpose and precision.</span></h2></div>
          <div className="about-grid">
            <div className="about-copy">
              <p className="lead">I build and maintain software that tracks public revenue.</p>
              <p>At Megasoft, I work on OSRMS, a government platform that monitors tax and non-tax revenue for Gram Panchayats across Uttar Pradesh.</p>
              <p>My work covers .NET backend development, SQL Server, bank API integration and a Python chatbot that uses Retrieval-Augmented Generation to analyse revenue trends.</p>
              <a className="text-link" href="#experience">Explore my experience <ArrowUpRight size={16} /></a>
            </div>
            <div className="about-stats">
              <div className="stat-card"><span className="stat-number">2+</span><span className="stat-label">Years of experience</span></div>
              <div className="stat-card"><span className="stat-number">.NET</span><span className="stat-label">Backend focus</span></div>
              <div className="stat-card stat-wide"><span className="stat-number">Build · Integrate · Improve</span><span className="stat-label">My approach to software engineering</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><span className="section-kicker">02 / TOOLKIT</span><h2>Technologies I<br /><span className="muted-heading">work with.</span></h2></div>
          <div className="skills-grid">
            {skills.map(({ group, icon: Icon, items }, i) => <article className="skill-card" key={group}><div className="skill-card-head"><span className="skill-icon"><Icon size={20} /></span><span className="skill-index">0{i + 1}</span></div><h3>{group}</h3><div className="skill-tags">{items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <div className="section-heading"><span className="section-kicker">03 / EXPERIENCE</span><h2>Experience and<br /><span className="muted-heading">education.</span></h2></div>
          <div className="timeline">
            {experience.map((job, i) => <Entry key={job.role} marker={i + 1} title={job.role} place={job.company} period={job.period} points={job.points} />)}
            {education.map((item, i) => <Entry key={item.title} marker={experience.length + i + 1} {...item} />)}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="projects-heading"><div className="section-heading"><span className="section-kicker">04 / SELECTED WORK</span><h2>Projects built<br /><span className="muted-heading">to solve problems.</span></h2></div><p className="projects-note">The OSRMS platform and two of the modules within it.</p></div>
          <div className="projects-grid">
            {projects.map((project) => <article className="project-card" key={project.number}>
              <div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span></div>
              <h3>{project.title}</h3><p className="project-description">{project.description}</p>
              <ul className="project-details">{project.details.map((d) => <li key={d}>{d}</li>)}</ul>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>)}
          </div>
          <p className="confidential-note"><span>NOTE</span> Project details are summarized because production systems and government data may be confidential.</p>
        </section>

        <section className="section-wrap resume-section" id="resume">
          <div className="resume-panel"><div className="resume-icon"><FileText size={25} /></div><div className="resume-copy"><span className="section-kicker">05 / RESUME</span><h2>Let's put my experience<br />on paper.</h2><p>Download my résumé for a concise overview of my experience, skills and projects.</p></div><a className="btn btn-primary" href={asset("Content/Aayush_Bhatnagar_CV.pdf")} download><Download size={17} /> Download résumé</a></div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="section-heading"><span className="section-kicker">06 / CONTACT</span><h2>Have a project or<br /><span className="muted-heading">opportunity in mind?</span></h2></div>
          <div className="contact-grid">
            <div className="contact-copy"><p className="lead">I'm open to connecting with engineering teams and discussing software development opportunities.</p><a className="contact-email" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a><div className="social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a>{profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a>}</div></div>
            <form className="contact-form" onSubmit={handleSubmit}><label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" /></label><label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label>Message<textarea required rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about your enquiry..." /></label><button className="btn btn-primary form-submit" type="submit">Send message <ArrowUpRight size={17} /></button><span className="form-note">This opens your email application with the message pre-filled.</span></form>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A</span><span>AB<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} {profile.name}. Built with care.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
