import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, OrbitControls, Sphere, MeshDistortMaterial, Line, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, ShieldCheck, Terminal,
  Radar, Code2, BrainCircuit, LockKeyhole, Network, Menu, X, ExternalLink,
  ChevronRight, Activity, Cpu, Fingerprint, Layers3, ScanSearch
} from 'lucide-react';

const projects = [
  { name: 'NexusVuln Scanner', type: 'Vulnerability Assessment', status: 'In progress / verify current release', desc: 'An authorization-gated web vulnerability assessment project. The existing project notes describe OWASP Top 10 coverage, ingestion of reconnaissance and fuzzing outputs, scope re-validation, optional active checks, and structured reports. Publish only capabilities that are implemented and documented in the repository.', tags: ['Python', 'Flask', 'OWASP Top 10', 'Recon'], icon: ScanSearch, link: 'https://github.com/Mansi422-dot/NexusVulnScanner' },
  { name: 'SecureForge', type: 'Application Security & DevSecOps', status: 'In development', desc: 'A centralized application-security platform combining scanning workflows and vulnerability management. Current architecture includes a React + Vite frontend, FastAPI backend, PostgreSQL and Redis, with SAST, SCA, container, secret and DAST integrations planned or under development.', tags: ['React', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'], icon: ShieldCheck, link: '' },
  { name: 'AI Knowledge Assistant (RAG)', type: 'AI + Knowledge Retrieval', status: 'Project', desc: 'A retrieval-augmented generation application that parses documents, creates embeddings, retrieves relevant context and generates grounded answers. Includes a FastAPI service and vector-search workflow.', tags: ['Python', 'FastAPI', 'Sentence Transformers', 'RAG'], icon: BrainCircuit, link: 'https://github.com/Mansi422-dot/ai-knowledge-assistant-rag' },
  { name: 'TaskFlow', type: 'Software Engineering', status: 'Project', desc: 'A Java Spring Boot task-management application with task organization and productivity features. The repository should be used as the source of truth for the current feature list.', tags: ['Java', 'Spring Boot', 'Maven', 'H2'], icon: Layers3, link: 'https://github.com/Mansi422-dot/TaskFlow' },
  { name: 'AnalystOne', type: 'SOC / Security Operations', status: 'In progress', desc: 'A security-operations learning project focused on SIEM concepts, log analysis, alert triage and hands-on SOC analyst workflows.', tags: ['SOC', 'SIEM', 'Splunk', 'Log Analysis'], icon: Radar, link: '' },
  { name: 'Automated Reconnaissance Framework', type: 'Security Automation', status: 'Workflow project', desc: 'A repeatable reconnaissance workflow integrating tools for subdomain discovery, port scanning, content discovery and vulnerability detection. Use only within explicitly authorized scope.', tags: ['Bash', 'Nmap', 'FFUF', 'Nuclei', 'httpx'], icon: Network, link: '' },
  { name: 'Phishing & Email Spoofing Detection', type: 'Email Security', status: 'Group project', desc: 'A Flask-based tool for inspecting email headers and checking SPF, DKIM and DMARC signals to help identify suspicious messages and potential email spoofing.', tags: ['Python', 'Flask', 'SPF', 'DKIM', 'DMARC'], icon: Mail, link: '' },
  { name: 'Blue Carbon Registry & MRV System', type: 'Blockchain / Group project', status: 'Group project', desc: 'A blockchain-based carbon-credit registry concept using smart contracts and a web frontend for monitoring, reporting, verification and carbon-credit transactions.', tags: ['Solidity', 'React', 'Web3', 'Smart Contracts'], icon: Layers3, link: '' },
];

const skills = [
  { group: 'Application & Offensive Security', items: ['OWASP Top 10', 'Web application security', 'API security', 'Vulnerability assessment', 'Bug bounty workflows', 'Reconnaissance', 'Burp Suite', 'Nessus', 'Acunetix'] },
  { group: 'Blue Team & Detection', items: ['SOC fundamentals', 'SIEM concepts', 'Splunk', 'Wazuh', 'Log analysis', 'Alert triage', 'Incident response fundamentals', 'Threat detection fundamentals'] },
  { group: 'Tools & Platforms', items: ['Linux', 'Nmap', 'Wireshark', 'Shodan', 'ffuf', 'Nuclei', 'Subfinder', 'httpx', 'Metasploit', 'Hydra'] },
  { group: 'Development & Automation', items: ['Python', 'Bash', 'C++', 'JavaScript', 'Java', 'FastAPI', 'React', 'REST APIs', 'Git', 'Docker'] },
  { group: 'AI & Data', items: ['RAG pipelines', 'Embeddings', 'Vector search', 'Sentence Transformers', 'LLM integration'] },
];

function OrbitalScene() {
  const group = useRef();
  const ring = useRef();
  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.10;
    if (ring.current) ring.current.rotation.z -= delta * 0.06;
  });
  const nodes = useMemo(() => Array.from({ length: 34 }, (_, i) => {
    const phi = Math.acos(-1 + (2 * i) / 34);
    const theta = Math.sqrt(34 * Math.PI) * phi;
    return [1.72 * Math.cos(theta) * Math.sin(phi), 1.72 * Math.sin(theta) * Math.sin(phi), 1.72 * Math.cos(phi)];
  }), []);
  return <group ref={group}>
    <Float speed={1.25} rotationIntensity={0.15} floatIntensity={0.22}>
      <Sphere args={[1.12, 64, 64]}>
        <MeshDistortMaterial color="#123d69" emissive="#0878c9" emissiveIntensity={0.42} roughness={0.28} metalness={0.7} distort={0.24} speed={1.5} transparent opacity={0.86} />
      </Sphere>
      <Sphere args={[1.18, 48, 48]}>
        <meshBasicMaterial color="#45caff" wireframe transparent opacity={0.12} />
      </Sphere>
      <group ref={ring}>
        <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[1.62, 0.009, 8, 180]} />
          <meshBasicMaterial color="#4ad7ff" transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0.3, 1.1]}>
          <torusGeometry args={[1.92, 0.006, 8, 180]} />
          <meshBasicMaterial color="#8a72ff" transparent opacity={0.65} />
        </mesh>
      </group>
      {nodes.map((p, i) => <mesh key={i} position={p}>
        <sphereGeometry args={[i % 5 === 0 ? 0.035 : 0.018, 12, 12]} />
        <meshBasicMaterial color={i % 4 === 0 ? '#a78bfa' : '#63dcff'} />
      </mesh>)}
    </Float>
    <Stars radius={70} depth={40} count={1600} factor={2.5} saturation={0.3} fade speed={0.45} />
    <ambientLight intensity={0.65} />
    <pointLight position={[4, 3, 5]} intensity={18} color="#2c9cff" />
    <pointLight position={[-4, -2, -4]} intensity={12} color="#8b5cf6" />
  </group>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function App() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const nav = ['home', 'about', 'projects', 'experience', 'skills', 'research', 'credentials', 'beyond', 'contact'];
  const go = (id) => {
    setActive(id); setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  React.useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { threshold: 0.35 });
    nav.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return <div className="app-shell">
    <div className="noise" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={e => { e.preventDefault(); go('home'); }}>
        <span className="brand-mark"><ShieldCheck size={18} /></span>
        <span>MANSI<span className="brand-dot">.</span>KARPE</span>
      </a>
      <nav className="desktop-nav">
        {nav.map(n => <button key={n} className={active === n ? 'nav-link active' : 'nav-link'} onClick={() => go(n)}>{n}</button>)}
      </nav>
      <a className="nav-cta" href="mailto:karpemansi4@gmail.com">Let's connect <ArrowUpRight size={14}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <AnimatePresence>
      {menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        {nav.map(n => <button key={n} onClick={() => go(n)}>{n}<ChevronRight size={16}/></button>)}
      </motion.div>}
    </AnimatePresence>

    <main>
      <section id="home" className="hero section">
        <div className="hero-copy">
          <div className="status-pill"><span className="pulse" /> CYBERSECURITY • SECURITY ENGINEERING</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Mansi <span>Karpe</span><i className="cursor">_</i></h1>
          <h2 className="hero-tagline">Building secure systems.<br/><span>Breaking assumptions.</span><br/>Engineering trust.</h2>
          <p className="hero-description">I explore the space where security engineering, vulnerability research and intelligent software meet — from authorized web and API security testing to SOC fundamentals, automation and AI-powered knowledge systems.</p>
          <div className="hero-actions">
            <button className="button-primary" onClick={() => go('projects')}>Explore my work <ArrowUpRight size={16}/></button>
            <a className="button-ghost" href="https://github.com/Mansi422-dot" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
          </div>
          <div className="hero-meta"><span><Activity size={14}/> BUILD • TEST • LEARN</span><span><LockKeyhole size={14}/> ETHICAL SECURITY</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-label label-top"><span className="tiny-dot"/> DIGITAL SECURITY ENVIRONMENT <b>INTERACTIVE MODEL</b></div>
          <div className="orb-wrap">
            <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} dpr={[1, 1.7]}>
              <OrbitalScene />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.28} minPolarAngle={Math.PI / 2.7} maxPolarAngle={Math.PI / 1.7}/>
            </Canvas>
            <div className="orbit-caption"><span>FIG 01 / DIGITAL DEFENSE</span><span>INTERACTIVE 3D MODEL</span></div>
          </div>
          <div className="floating-card card-a"><span className="card-icon"><Radar size={16}/></span><div><small>FOCUS AREA</small><strong>Attack Surface</strong></div><span className="card-signal"/></div>
          <div className="floating-card card-b"><span className="card-icon violet"><Fingerprint size={16}/></span><div><small>APPROACH</small><strong>Security by Design</strong></div></div>
          <div className="visual-coordinates">PUNE, INDIA <span> / PERSONAL LAB</span></div>
        </div>
        <button className="scroll-cue" onClick={() => go('about')}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
      </section>

      <section id="about" className="section content-section">
        <SectionHeading eyebrow="01 / THE OPERATOR" title="Curiosity, with a security mindset." text="A growing cybersecurity professional interested in understanding how systems work, where they fail, and how to make them stronger."/>
        <div className="about-grid">
          <div className="about-panel glass-panel">
            <div className="panel-top"><span>PROFILE.SYS</span><span className="panel-dots">● ● ●</span></div>
            <div className="profile-symbol"><div className="symbol-ring"><Fingerprint size={54}/></div><span className="symbol-cross cross-one"/> <span className="symbol-cross cross-two"/></div>
            <h3>Security-minded builder.</h3>
            <p>I combine hands-on security learning with software development. My work spans application security, reconnaissance automation, vulnerability assessment and AI-powered knowledge systems.</p>
            <div className="profile-tags"><span>Research-driven</span><span>Builder mindset</span><span>Always learning</span></div>
          </div>
          <div className="about-details">
            <div className="detail-row"><span className="detail-number">01</span><div><h3>Find the weak points</h3><p>Understand attack surfaces, investigate behavior and assess security issues within authorized scopes.</p></div></div>
            <div className="detail-row"><span className="detail-number">02</span><div><h3>Build useful tools</h3><p>Turn repeatable workflows into practical software, automation and developer-friendly security tooling.</p></div></div>
            <div className="detail-row"><span className="detail-number">03</span><div><h3>Keep learning</h3><p>Explore the overlap between secure engineering, AI systems and real-world application security.</p></div></div>
            <div className="education-strip"><div className="edu-icon"><Code2 size={19}/></div><div><small>EDUCATION</small><strong>B.Tech — Computer Science & IT (Cyber Security)</strong><span>Symbiosis Skills and Professional University · 2023–2027 · CGPA 8.89/10</span></div></div>
          </div>
        </div>
      </section>

      <section id="projects" className="section content-section projects-section">
        <SectionHeading eyebrow="02 / SELECTED BUILDS" title="Projects from the lab." text="A mix of security tooling, automation and software engineering. Select a project to inspect its current summary."/>
        <div className="project-grid">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return <motion.button key={p.name} className="project-card glass-panel" whileHover={{ y: -6 }} onClick={() => setSelected(p)}>
              <div className="project-card-head"><span className="project-icon"><Icon size={20}/></span><span className="project-index">0{i + 1} / 08</span></div>
              <div className="project-type">{p.type}</div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="tag-row">{p.tags.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div>
              <div className="project-card-foot"><span>{p.status}</span><span className="round-arrow"><ArrowUpRight size={16}/></span></div>
            </motion.button>;
          })}
        </div>
        <div className="project-note"><Terminal size={16}/><span>Project details, repository URLs and verified outcomes can be edited in <code>src/App.jsx</code>.</span></div>
      </section>

      <section id="experience" className="section content-section">
        <SectionHeading eyebrow="03 / EXPERIENCE" title="Learning through real teams and practical work." text="Roles and internships listed in the existing portfolio dashboard."/>
        <div className="experience-list">
          <article className="experience-card glass-panel"><div className="experience-date">JUN 2026 — AUG 2026</div><div><h3>SOC Analyst Intern</h3><h4>Junilant Technologies</h4><ul><li>Practiced SOC workflows including SIEM monitoring, log analysis and incident investigation through labs and exercises.</li><li>Worked through Splunk exercises involving SPL queries, alert investigation and event correlation.</li><li>Completed hands-on exercises covering threat detection, incident response and network security.</li></ul><div className="tag-row"><span>SIEM</span><span>Splunk</span><span>Wazuh</span><span>Log Analysis</span></div></div></article>
          <article className="experience-card glass-panel"><div className="experience-date">FEB 2025 — JUL 2025</div><div><h3>Security Research Intern</h3><h4>BloggersCon Vision</h4><ul><li>Conducted reconnaissance, fuzzing and vulnerability scanning for web applications.</li><li>Performed subdomain enumeration, endpoint discovery and security testing.</li><li>Developed automation scripts to streamline reconnaissance workflows.</li></ul><div className="tag-row"><span>Burp Suite</span><span>Nmap</span><span>FFUF</span><span>Nessus</span><span>Nuclei</span></div></div></article>
          <article className="experience-card glass-panel"><div className="experience-date">JUN 2024 — AUG 2024</div><div><h3>Web Development Intern</h3><h4>Plasmid</h4><ul><li>Developed applications using HTML, CSS and JavaScript.</li><li>Built a form-validation system and a JavaScript calculator.</li><li>Used GitHub and Netlify for version control and deployment.</li></ul><div className="tag-row"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>GitHub</span><span>Netlify</span></div></div></article>
        </div>
      </section>

      <section id="skills" className="section content-section">
        <SectionHeading eyebrow="04 / TECHNICAL ARSENAL" title="Tools are only as good as the thinking behind them." text="A snapshot of technologies and security topics I have worked with or studied. This is not a claim of expert-level proficiency."/>
        <div className="skills-layout">
          <div className="skills-orbit glass-panel">
            <div className="orbit-core"><ShieldCheck size={35}/><span>SECURITY<br/>MINDSET</span></div>
            <div className="orbit-ring ring-1"/><div className="orbit-ring ring-2"/><div className="orbit-ring ring-3"/>
            <span className="orbit-node n1"><Terminal size={15}/></span><span className="orbit-node n2"><Network size={15}/></span><span className="orbit-node n3"><BrainCircuit size={15}/></span><span className="orbit-node n4"><Code2 size={15}/></span>
            <div className="orbit-foot">LEARN / APPLY / IMPROVE</div>
          </div>
          <div className="skill-groups">
            {skills.map((s, i) => <div className="skill-group" key={s.group}><div className="skill-group-title"><span>0{i+1}</span><h3>{s.group}</h3></div><div className="skill-pills">{s.items.map(item => <span key={item}>{item}</span>)}</div></div>)}
          </div>
        </div>
      </section>

      <section id="research" className="section content-section research-section">
        <SectionHeading eyebrow="05 / SECURITY RESEARCH" title="Curious by nature. Responsible by practice." text="Security research is about disciplined investigation, clear evidence and responsible handling — not just running tools."/>
        <div className="research-grid">
          <div className="research-main glass-panel">
            <div className="research-icon"><ScanSearch size={25}/></div>
            <div className="eyebrow">RESEARCH INTERESTS</div>
            <h3>Understand the attack surface.<br/><span>Improve the defense.</span></h3>
            <p>Hands-on learning across web and API security, reconnaissance, vulnerability analysis and bug bounty workflows. Testing is performed only on systems where authorization is explicit.</p>
            <div className="research-tags"><span>Web Security</span><span>API Testing</span><span>Reconnaissance</span><span>Responsible Disclosure</span><span>OWASP</span></div>
          </div>
          <div className="research-side">
            <div className="research-stat glass-panel"><span className="stat-icon"><Radar size={18}/></span><strong>Recon</strong><p>Asset discovery and attack-surface mapping.</p></div>
            <div className="research-stat glass-panel"><span className="stat-icon"><LockKeyhole size={18}/></span><strong>Assessment</strong><p>Investigating security behavior and validating findings.</p></div>
            <div className="research-stat glass-panel"><span className="stat-icon"><ShieldCheck size={18}/></span><strong>Disclosure</strong><p>Respecting scope, evidence handling and responsible reporting.</p></div>
          </div>
        </div>
        <div className="ethics-banner"><ShieldCheck size={18}/><p><strong>Ethical boundary:</strong> All security testing described here is intended for owned systems, labs, or targets with explicit authorization. No unsupported vulnerability or impact claims are made.</p></div>
      </section>

      <section id="credentials" className="section content-section">
        <SectionHeading eyebrow="06 / CREDENTIALS" title="Education, certifications & recognition." text="Credentials and acknowledgements shown in the existing dashboard. Add verification links where available."/>
        <div className="credentials-grid">
          <div className="glass-panel credential-panel"><div className="eyebrow">EDUCATION</div><h3>Symbiosis Skills and Professional University</h3><p>B.Tech, Computer Science & IT — Cyber Security</p><strong>CGPA 8.89/10 · 2023–2027</strong><div className="credential-sub"><b>Narayana Jr. College</b><span>HSC · 96.5%</span></div><div className="credential-sub"><b>Sanskriti School (CBSE)</b><span>SSC · 98.4%</span></div></div>
          <div className="glass-panel credential-panel"><div className="eyebrow">CERTIFICATIONS</div><div className="credential-chips"><span>SOC L1 — TryHackMe</span><span>CyberSec101 — TryHackMe</span><span>PreSecurity — TryHackMe</span><span>Python Essentials 1 & 2 — Cisco Networking Academy</span><span>Google Cloud Computing Foundations</span><span>Network Security — Coursera</span><span>Foundations of Cybersecurity — Coursera</span><span>Managing Security Risks — Coursera</span><span>Cybersecurity Bootcamp — Udemy</span></div></div>
          <div className="glass-panel credential-panel"><div className="eyebrow">RESPONSIBLE DISCLOSURE / HALL OF FAME</div><div className="recognition-grid"><span>University of Strasbourg</span><span>Wageningen University (WUR)</span><span>CERT-In</span><span>SWITCH-CERT</span><span>Duke University</span><span>UC Berkeley</span></div><p className="fine-print">Recognition names are transcribed from the existing dashboard. Add public Hall of Fame or acknowledgement URLs before publication where possible.</p></div>
        </div>
      </section>

      <section id="beyond" className="section content-section beyond-section">
        <SectionHeading eyebrow="06A / BEYOND THE CODE" title="A little more than the terminal." text="Interests, leadership and languages beyond technical work."/>
        <div className="beyond-grid">
          <div className="glass-panel credential-panel"><div className="eyebrow">LEADERSHIP</div><div className="credential-chips"><span>Sports Captain — Sanskriti School</span><span>School Prefect</span><span>HICA Club Management & PR Team</span></div></div>
          <div className="glass-panel credential-panel"><div className="eyebrow">LANGUAGES</div><div className="credential-chips"><span>English</span><span>Marathi</span><span>Hindi</span><span>Telugu</span></div><div className="eyebrow hobby-heading">INTERESTS</div><div className="credential-chips"><span>Basketball</span><span>Dancing</span><span>Painting & Drawing</span><span>Badminton</span><span>Cooking</span><span>Travel</span></div></div>
        </div>
      </section>

      <section id="contact" className="section content-section contact-section">
        <div className="contact-card">
          <div className="contact-glow"/>
          <div className="eyebrow"><span className="eyebrow-line"/>07 / ESTABLISH CONNECTION</div>
          <h2>Have a challenge<br/>worth <span>solving?</span></h2>
          <p>I'm open to connecting with people working across cybersecurity, security engineering and applied AI.</p>
          <a className="button-primary contact-button" href="mailto:karpemansi4@gmail.com">Start a conversation <Mail size={16}/></a>
          <div className="contact-links">
            <a href="https://github.com/Mansi422-dot" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a>
            <a href="https://www.linkedin.com/in/mansi-karpe-8529b0284/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a>
            <a href="mailto:karpemansi4@gmail.com"><Mail size={17}/> Email <ArrowUpRight size={13}/></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark"><ShieldCheck size={16}/></span><span>MANSI<span className="brand-dot">.</span>KARPE</span></a><span>DESIGNED TO THINK SECURELY <b>© {new Date().getFullYear()}</b></span><button onClick={() => go('home')}>BACK TO TOP ↑</button></footer>

    <AnimatePresence>
      {selected && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
        <motion.div className="project-modal glass-panel" initial={{ y: 20, opacity: 0, scale: .98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 10, opacity: 0 }} onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X size={19}/></button>
          <div className="eyebrow">PROJECT DETAIL / {selected.type.toUpperCase()}</div>
          <h2>{selected.name}</h2><p>{selected.desc}</p>
          <div className="tag-row modal-tags">{selected.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="modal-status"><span className="pulse"/> {selected.status}</div>
          {selected.link ? <a className="button-primary" href={selected.link} target="_blank" rel="noreferrer">View repository <ExternalLink size={15}/></a> : <p className="modal-hint">Repository link and verified implementation details can be added in <code>src/App.jsx</code>.</p>}
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </div>;
}

export default App;
