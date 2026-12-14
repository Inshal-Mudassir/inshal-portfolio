"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  UserRound,
  FolderGit2,
  Code2,
  Route,
  Mail,
  FileText,
  Sun,
  Moon,
  ArrowUpRight,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  Globe2,
  CheckCircle2,
  Send,
  Menu,
  X,
  Sparkles,
  Terminal,
  Layers3,
  Database,
} from "lucide-react";
import { projects, skillGroups, journey, socials } from "@/lib/data";
import { useTheme } from "@/components/theme-provider";

const sections = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "journey", label: "Journey", icon: Route },
  { id: "contact", label: "Contact", icon: Mail },
];
const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Heading({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Message could not be sent.");
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="app-shell">
      <aside className="left-rail">
        <a href="#home" className="brand" aria-label="Inshal Mudassir home">
          <span className="brand-mark">i</span>
          <span className="brand-name">
            inshal<span>.site</span>
          </span>
        </a>
        <nav className="rail-nav" aria-label="Portfolio navigation">
          {sections.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "rail-link active" : "rail-link"}
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <a
          className="rail-resume"
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <FileText size={17} /> View resume <ArrowUpRight size={14} />
        </a>
        <div className="rail-bottom">
          <button
            className="theme-button"
            onClick={toggle}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>
              {theme === "dark" ? "Light appearance" : "Dark appearance"}
            </span>
          </button>
          <div className="rail-user">
            <span className="avatar-small">IM</span>
            <span>
              <b>Inshal Mudassir</b>
              <small>Developer · Pakistan</small>
            </span>
            <span className="online-dot" />
          </div>
        </div>
      </aside>

      <header className="mobile-topbar">
        <a href="#home" className="brand">
          <span className="brand-mark">i</span>
          <span className="brand-name">
            inshal<span>.site</span>
          </span>
        </a>
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
        {mobileOpen && (
          <nav className="mobile-nav">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setMobileOpen(false)}
              >
                {s.label}
              </a>
            ))}
            <button onClick={toggle}>
              {theme === "dark" ? "Light theme" : "Dark theme"}
            </button>
          </nav>
        )}
      </header>

      <main className="main-column">
        <div className="main-topline">
          <span>{sections.find((s) => s.id === active)?.label || "Home"}</span>
          <button
            onClick={toggle}
            className="top-theme"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
        <section id="home" className="feed-section hero-section">
          <div className="hero-cover">
            <div className="cover-grid" />
          </div>
          <div className="hero-profile-row">
            <div className="avatar-large">
              IM<span>.</span>
            </div>
            <a
              className="outline-button"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="hero-intro">
            <div className="availability">
              <i /> Open to Opportunities
            </div>
            <h1>Hey, I’m Inshal Mudassir.</h1>
            <h2>Developer building modern digital experiences.</h2>
            <p>
              I’m passionate about building modern web applications, developer
              tools, and practical software solutions. I enjoy transforming
              ideas into functional, intuitive, and well-designed digital
              products.
            </p>
            <div className="profile-meta">
              <span>
                <MapPin size={15} /> Pakistan
              </span>
              <span>
                <Globe2 size={15} /> Open to remote collaboration
              </span>
            </div>
            <div className="social-row">
              {socials.map((s, i) => {
                const Icon = [Github, Linkedin, Instagram, Globe2][i];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                  >
                    <Icon size={17} />
                    <span>{s.label}</span>
                  </a>
                );
              })}
            </div>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="text-button" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="feed-section content-section">
          <Heading eyebrow="ABOUT" title="A little about me." />
          <p className="body-copy">
            I’m a developer who enjoys taking an idea from “what if?” to
            something people can actually use. I’m interested in the full
            picture: how a product feels, how its systems work, and how the
            details come together.
          </p>
          <p className="body-copy">
            My current focus is full-stack web development — building responsive
            interfaces, connecting backend services, and exploring better ways
            to create useful digital products. I like breaking down problems,
            learning by building, and keeping the experience clear for the
            person on the other side of the screen.
          </p>
          <div className="inline-highlights">
            <div>
              <Terminal />
              <b>Build with purpose</b>
              <span>
                Useful tools and applications that solve real problems.
              </span>
            </div>
            <div>
              <Layers3 />
              <b>Think end-to-end</b>
              <span>From interface and interaction to APIs and data.</span>
            </div>
            <div>
              <Sparkles />
              <b>Keep improving</b>
              <span>Curiosity, iteration, and hands-on learning.</span>
            </div>
          </div>
        </section>

        <section id="projects" className="feed-section content-section">
          <Heading
            eyebrow="SELECTED WORK"
            title="Projects I’ve built."
            note="A selection of work exploring developer tools, collaboration, and practical software."
          />
          <div className="project-feed">
            {projects.map((p, i) => (
              <motion.article
                key={p.number}
                className="project-entry"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={reveal}
              >
                <div className={`project-preview preview-${i + 1}`}>
                  <div className="preview-toolbar">
                    <span />
                    <span />
                    <span />
                    <small>{p.name}</small>
                  </div>
                  {i === 0 ? (
                    <div className="code-preview">
                      <span>01</span>
                      <code>
                        <b>const</b> idea = <em>&quot;build something useful&quot;</em>;
                        <br />
                        <b>await</b> devora.run(idea);
                        <br />
                        <i>{/* output: ready to create */}</i>
                      </code>
                      <div className="preview-terminal">
                        TERMINAL <strong>✓ Process finished</strong>
                      </div>
                    </div>
                  ) : i === 1 ? (
                    <div className="dashboard-preview">
                      <aside>
                        <b>
                          CAPSTONE<span>OS</span>
                        </b>
                        <small>WORKSPACE</small>
                        <label>Overview</label>
                        <label>Projects</label>
                        <label>Tasks</label>
                      </aside>
                      <div>
                        <small>STUDENT WORKSPACE</small>
                        <h3>Project overview</h3>
                        <div className="dash-stats">
                          <b>Projects</b>
                          <b>Milestones</b>
                          <b>Team</b>
                        </div>
                        <div className="dash-line" />
                      </div>
                    </div>
                  ) : (
                    <div className="result-preview">
                      <small>UNIVERSITY · RESULT PORTAL</small>
                      <h3>Academic Results</h3>
                      <p>Student examination record</p>
                      <div />
                      <div />
                      <div />
                      <b>RESULT RETRIEVED</b>
                    </div>
                  )}
                </div>
                <div className="project-details">
                  <div className="project-kicker">
                    <span>{p.number} / 03</span>
                    <span>{p.type}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <ul>
                    {p.details.map((d) => (
                      <li key={d}>
                        <CheckCircle2 size={15} />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="tech-list">
                    {p.stack.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="project-foot">
                    <span>Project details available on request</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="feed-section content-section">
          <Heading
            eyebrow="TECHNICAL TOOLKIT"
            title="Tools I work with."
            note="Technologies and tools to keep editable as experience grows."
          />
          <div className="skill-list">
            {skillGroups.map((g, i) => (
              <div className="skill-row" key={g.title}>
                <div>
                  <span>0{i + 1}</span>
                  <b>{g.title}</b>
                </div>
                <p>{g.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="journey" className="feed-section content-section">
          <Heading eyebrow="THE ROAD SO FAR" title="Learning by doing." />
          <div className="journey-list">
            {journey.map((item, i) => (
              <motion.div
                className="journey-entry"
                key={item.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={reveal}
              >
                <span className="journey-index">0{i + 1}</span>
                <div>
                  <small>{item.date}</small>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="education-block">
            <Database size={19} />
            <div>
              <b>Education & credentials</b>
              <p>
                University, degree details, certifications, and academic
                milestones will be added when verified information is available.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="feed-section content-section contact-section"
        >
          <Heading
            eyebrow="CONTACT"
            title="Let’s build something meaningful."
            note="Have an idea, an interesting project, or an opportunity? I’d love to hear from you."
          />
          <form className="contact-form" onSubmit={submit}>
            <label>
              Your name
              <input
                required
                minLength={2}
                maxLength={80}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Smith"
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                maxLength={160}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@company.com"
              />
            </label>
            <label>
              Subject
              <input
                required
                minLength={3}
                maxLength={120}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Project enquiry"
              />
            </label>
            <label>
              Message
              <textarea
                required
                minLength={10}
                maxLength={4000}
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me a little about your idea..."
              />
            </label>
            <input
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
            <button className="primary-button" disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : "Send message"}{" "}
              <Send size={15} />
            </button>
            {status === "success" && (
              <p className="success-message">
                <CheckCircle2 size={16} /> Message sent. Thanks for reaching
                out.
              </p>
            )}
            {status === "error" && <p className="error-message">{error}</p>}
            <small className="form-note">
              Your details are used only to respond to your message.
            </small>
          </form>
        </section>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Inshal Mudassir</span>
          <a href="#home">Back to top ↑</a>
          <span>Built with care.</span>
        </footer>
      </main>

      <aside className="right-rail">
        <div className="right-card profile-summary">
          <span className="eyebrow">PROFILE</span>
          <div className="summary-avatar">IM</div>
          <h3>Inshal Mudassir</h3>
          <p>Developer building modern digital experiences.</p>
          <div className="summary-line">
            <MapPin size={14} /> Pakistan
          </div>
          <div className="summary-status">
            <i /> Open to Opportunities
          </div>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="full-button"
          >
            Download resume <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="right-card">
          <span className="eyebrow">FOCUS AREAS</span>
          <div className="focus-item">
            <Code2 /> Full-stack development
          </div>
          <div className="focus-item">
            <Terminal /> Developer tools
          </div>
          <div className="focus-item">
            <Layers3 /> Product interfaces
          </div>
        </div>
        <div className="right-card">
          <span className="eyebrow">FEATURED PROJECTS</span>
          {projects.map((p) => (
            <a href="#projects" key={p.number} className="right-project">
              <small>{p.number}</small>
              <b>{p.name}</b>
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
        <div className="right-card right-social">
          <span className="eyebrow">AROUND THE WEB</span>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
        <p className="right-footer">
          Pakistan · Available for remote collaboration
        </p>
      </aside>
    </div>
  );
}
