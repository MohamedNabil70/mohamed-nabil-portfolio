import { useState, useEffect, useRef } from "react";

// ── Typewriter hook ──────────────────────────────────────────────
function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay = deleting ? speed / 2 : speed;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx((w) => (w + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return text;
}

// ── Intersection observer hook ───────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── Animated section wrapper ─────────────────────────────────────
function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ── Data ─────────────────────────────────────────────────────────
const ROLES = [
  "Mechatronics Engineer",
  "Digital Twin Trainee",
  "Embedded Systems Dev",
  "Robotics Enthusiast",
];

const SKILLS = [
  { cat: "Languages", items: ["C", "Embedded C", "Python", "MATLAB", "MISRA C"] },
  { cat: "Embedded", items: ["STM32", "ATmega32", "RTOS", "UART/SPI/I²C", "CAN/LIN"] },
  { cat: "AI / CV", items: ["Machine Learning", "Deep Learning", "Computer Vision", "LLMs", "NumPy / Pandas"] },
  { cat: "Digital Twin", items: ["Azure Digital Twin", "AWS IoT TwinMaker", "MQTT", "OPC UA", "Edge Computing"] },
  { cat: "Tools", items: ["Git / GitHub", "STM32CubeIDE", "Keil µVision", "Proteus", "VS Code", "PyCharm"] },
];

const EXPERIENCE = [
  {
    role: "Digital Twin Trainee",
    company: "NTI HireReady",
    period: "Apr 2026 – Present",
    bullets: [
      "Applied Digital Twin architecture, IoT ecosystems, and AI/ML fundamentals across manufacturing, healthcare & smart cities.",
      "Built AI-powered Digital Twin models using cloud platforms with anomaly detection, predictive maintenance & RL.",
      "Leveraged MQTT, OPC UA, edge computing & cybersecurity best practices.",
    ],
    tags: ["Azure DT", "AWS TwinMaker", "MQTT", "OPC UA"],
  },
  {
    role: "Mentorship Program",
    company: "Valeo Egypt",
    period: "Nov 2023 – Jul 2024",
    bullets: [
      "Mentored by a senior Valeo engineer over 8 months, deepening technical & leadership skills.",
      "Attended the Valeo GP Bootcamp — Design Thinking, Business Model, Pitching, AUTOSAR, ADAS, CyberSec & AI.",
    ],
    tags: ["AUTOSAR", "ADAS", "Embedded C", "STM32"],
  },
  {
    role: "Embedded Software Intern",
    company: "ITIDA & Semins",
    period: "Dec 2023",
    bullets: [
      "Reviewed embedded systems fundamentals and practical applications.",
      "Participated in hands-on hardware/software workshops using Tiva C & Code Composer Studio.",
    ],
    tags: ["Tiva C", "Embedded C", "CCS"],
  },
];

const PROJECTS = [
  {
    title: "ADAS Vehicle Safety System",
    desc: "Graduation project sponsored by Valeo & ASRT. Programmed 5+ ECU-controlled subsystems on STM32/ATmega32. Secured 4th place among 500+ teams at Valeo TechTalent Demo Day.",
    tags: ["STM32", "ADAS", "RTOS", "Embedded C"],
    highlight: true,
  },
  {
    title: "Media Interactive Robot",
    desc: "Freelance project for Onpassive. Controlled 3 servo motors, eye motion mechanism, assembly, wiring & battery design.",
    tags: ["Servo Control", "Robotics", "Embedded"],
    highlight: false,
  },
  {
    title: "Interactive Robot",
    desc: "Collaboration with PROMECH Group. 6 mobile-app features, 100 kg load capacity, sensor/actuator integration.",
    tags: ["Mobile App", "Robotics", "IoT"],
    highlight: false,
  },
  {
    title: "Glove For Deaf",
    desc: "5 flex sensors on AVR ATmega32A for real-time gesture recognition, translating sign language to text.",
    tags: ["ATmega32", "Sensors", "Gesture"],
    highlight: false,
  },
  {
    title: "Pressure Detection System",
    desc: "STM32F103 real-time pressure monitor with alarm triggered above 20 bar threshold.",
    tags: ["STM32", "Safety", "Embedded"],
    highlight: false,
  },
  {
    title: "Robotic Arm & Firefighter Car",
    desc: "Mini projects: automated robotic arm control and firefighter vehicle with sensor integration.",
    tags: ["Robotics", "Automation", "C"],
    highlight: false,
  },
];

// ── Hamburger icon ────────────────────────────────────────────────
function Hamburger({ open, onClick }) {
  const bar = (rotation, translateY) => ({
    display: "block",
    width: "22px",
    height: "2px",
    background: "#e8e0d0",
    borderRadius: "2px",
    transition: "transform 0.35s ease, opacity 0.35s ease",
    transform: rotation,
    opacity: translateY === "hidden" ? 0 : 1,
  });

  return (
    <button
      onClick={onClick}
      aria-label="Toggle menu"
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "6px",
        display: "flex",
        flexDirection: "column",
        gap: "5px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span style={bar(
        open ? "rotate(45deg) translate(5px, 5px)" : "none",
        undefined
      )} />
      <span style={bar("none", open ? "hidden" : undefined)} />
      <span style={bar(
        open ? "rotate(-45deg) translate(5px, -5px)" : "none",
        undefined
      )} />
    </button>
  );
}

// ── Nav ──────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => {
      setIsMobile(window.innerWidth < 640);
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const links = ["About", "Experience", "Projects", "Skills", "Contact"];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 2rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled || menuOpen ? "rgba(10,10,12,0.95)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
          borderBottom: scrolled || menuOpen ? "1px solid rgba(255,255,255,0.06)" : "none",
          transition: "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
        }}
      >
        {/* Logo */}
        <span style={{ fontFamily: "'Space Mono', monospace", color: "#e8e0d0", fontSize: "0.9rem", letterSpacing: "0.08em" }}>
          MN<span style={{ color: "#c8a96e" }}>.</span>
        </span>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "2rem" }}>
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.75rem",
                  color: "rgba(232,224,208,0.55)",
                  textDecoration: "none",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#c8a96e")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(232,224,208,0.55)")}
              >
                {l}
              </a>
            ))}
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <Hamburger open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
        )}
      </nav>

      {/* Mobile drawer */}
      {isMobile && (
        <div
          style={{
            position: "fixed",
            top: "64px",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99,
            background: "rgba(10,10,12,0.97)",
            backdropFilter: "blur(16px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            transform: menuOpen ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.4s cubic-bezier(0.77,0,0.175,1)",
            pointerEvents: menuOpen ? "all" : "none",
          }}
        >
          {links.map((l, i) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={closeMenu}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2rem",
                color: "rgba(232,224,208,0.7)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                padding: "0.6rem 1rem",
                transition: "color 0.2s ease, transform 0.2s ease",
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                transitionDelay: menuOpen ? `${i * 0.06}s` : "0s",
                opacity: menuOpen ? 1 : 0,
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "#c8a96e";
                e.target.style.transform = "translateX(6px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "rgba(232,224,208,0.7)";
                e.target.style.transform = "translateX(0)";
              }}
            >
              {l}
            </a>
          ))}

          {/* Social links at bottom of drawer */}
          <div style={{ position: "absolute", bottom: "3rem", display: "flex", gap: "1.5rem" }}>
            {[
              { label: "Email", href: "mailto:m.nabil.damasy@gmail.com" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-nabil70/" },
              { label: "GitHub", href: "https://github.com/MohamedNabil70" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(200,169,110,0.6)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#c8a96e")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(200,169,110,0.6)")}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// ── Hero ─────────────────────────────────────────────────────────
function Hero() {
  const typeText = useTypewriter(ROLES);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 clamp(1.5rem, 8vw, 10rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(200,169,110,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Glow blob */}
      <div style={{
        position: "absolute", right: "10%", top: "20%",
        width: "380px", height: "380px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(200,169,110,0.12) 0%, transparent 70%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "800px", position: "relative" }}>
        <p style={{
          fontFamily: "'Space Mono', monospace",
          color: "#c8a96e",
          fontSize: "0.8rem",
          letterSpacing: "0.2em",
          marginBottom: "1.2rem",
          textTransform: "uppercase",
          animation: "fadeSlideUp 0.8s ease both",
        }}>
          Hello, I'm
        </p>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          color: "#e8e0d0",
          lineHeight: 1.05,
          margin: "0 0 0.4rem",
          animation: "fadeSlideUp 0.8s ease 0.1s both",
        }}>
          Mohamed Nabil
        </h1>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
          color: "#c8a96e",
          minHeight: "2rem",
          marginBottom: "1.6rem",
          animation: "fadeSlideUp 0.8s ease 0.2s both",
        }}>
          {typeText}
          <span style={{ borderRight: "2px solid #c8a96e", animation: "blink 1s step-end infinite", marginLeft: "2px" }}>&nbsp;</span>
        </div>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "1rem",
          color: "rgba(232,224,208,0.65)",
          lineHeight: 1.8,
          maxWidth: "540px",
          marginBottom: "2.4rem",
          animation: "fadeSlideUp 0.8s ease 0.3s both",
        }}>
          Mechatronics & Robotics graduate (GPA 3.91 · Honors · 4th in class) from Zagazig University.
          Building at the intersection of Embedded Systems, Digital Twin, and AI-powered engineering.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "fadeSlideUp 0.8s ease 0.4s both" }}>
          <a href="#projects" style={btnStyle("solid")}>View Projects</a>
          <a href="#contact" style={btnStyle("outline")}>Get in Touch</a>
        </div>

        {/* Stats row */}
        <div style={{
          display: "flex", gap: "3rem", marginTop: "4rem",
          animation: "fadeSlideUp 0.8s ease 0.5s both",
        }}>
          {[["3.91", "GPA"], ["4th", "in Class"], ["500+", "Teams Beaten"], ["5+", "Years Coding"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", color: "#c8a96e" }}>{n}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "rgba(232,224,208,0.45)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function btnStyle(type) {
  const base = {
    fontFamily: "'Space Mono', monospace",
    fontSize: "0.75rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    padding: "0.75rem 1.8rem",
    textDecoration: "none",
    borderRadius: "2px",
    transition: "all 0.25s ease",
    cursor: "pointer",
    display: "inline-block",
  };
  if (type === "solid") return { ...base, background: "#c8a96e", color: "#0a0a0c" };
  return { ...base, background: "transparent", color: "#c8a96e", border: "1px solid #c8a96e" };
}

// ── Experience ───────────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" style={sectionStyle()}>
      <FadeIn>
        <SectionLabel>Experience</SectionLabel>
        <h2 style={headingStyle()}>Where I've Worked</h2>
      </FadeIn>
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "3rem" }}>
        {EXPERIENCE.map((e, i) => (
          <FadeIn key={e.role} delay={i * 0.1}>
            <div style={cardStyle()} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", color: "#e8e0d0" }}>{e.role}</div>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "#c8a96e", marginTop: "0.2rem" }}>{e.company}</div>
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "rgba(232,224,208,0.4)", letterSpacing: "0.06em" }}>{e.period}</div>
              </div>
              <ul style={{ margin: "0 0 1.2rem", paddingLeft: "1.2rem" }}>
                {e.bullets.map((b) => (
                  <li key={b} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(232,224,208,0.65)", lineHeight: 1.75, marginBottom: "0.4rem" }}>{b}</li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {e.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ── Projects ─────────────────────────────────────────────────────
function Projects() {
  return (
    <section id="projects" style={sectionStyle()}>
      <FadeIn>
        <SectionLabel>Projects</SectionLabel>
        <h2 style={headingStyle()}>What I've Built</h2>
      </FadeIn>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1.5rem",
        marginTop: "3rem",
      }}>
        {PROJECTS.map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.07}>
            <div
              style={{
                ...cardStyle(),
                borderColor: p.highlight ? "rgba(200,169,110,0.35)" : "rgba(255,255,255,0.07)",
                position: "relative",
                height: "100%",
              }}
              onMouseEnter={hoverIn}
              onMouseLeave={hoverOut}
            >
              {p.highlight && (
                <div style={{
                  position: "absolute", top: "-1px", left: "1.5rem",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase",
                  background: "#c8a96e", color: "#0a0a0c",
                  padding: "2px 8px", borderRadius: "0 0 4px 4px",
                }}>
                  Featured
                </div>
              )}
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#e8e0d0", marginBottom: "0.75rem", marginTop: p.highlight ? "0.5rem" : 0 }}>
                {p.title}
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "rgba(232,224,208,0.6)", lineHeight: 1.75, marginBottom: "1.2rem", flex: 1 }}>
                {p.desc}
              </p>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ── Skills ───────────────────────────────────────────────────────
function Skills() {
  return (
    <section id="skills" style={sectionStyle()}>
      <FadeIn>
        <SectionLabel>Skills</SectionLabel>
        <h2 style={headingStyle()}>Tech Stack</h2>
      </FadeIn>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "1.5rem",
        marginTop: "3rem",
      }}>
        {SKILLS.map((s, i) => (
          <FadeIn key={s.cat} delay={i * 0.08}>
            <div style={cardStyle()} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.7rem", letterSpacing: "0.15em",
                textTransform: "uppercase", color: "#c8a96e",
                marginBottom: "1rem", paddingBottom: "0.75rem",
                borderBottom: "1px solid rgba(200,169,110,0.2)",
              }}>
                {s.cat}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {s.items.map((item) => (
                  <div key={item} style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.9rem",
                    color: "rgba(232,224,208,0.75)",
                    display: "flex", alignItems: "center", gap: "0.5rem",
                  }}>
                    <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#c8a96e", flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ── Education ────────────────────────────────────────────────────
function Education() {
  return (
    <section style={sectionStyle()}>
      <FadeIn>
        <SectionLabel>Education</SectionLabel>
        <h2 style={headingStyle()}>Academic Background</h2>
      </FadeIn>
      <FadeIn delay={0.1}>
        <div style={{ ...cardStyle(), marginTop: "3rem", borderColor: "rgba(200,169,110,0.25)" }} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "#e8e0d0" }}>Zagazig University</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "rgba(232,224,208,0.65)", marginTop: "0.3rem" }}>B.Sc. Mechatronics and Robotics Engineering</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "rgba(232,224,208,0.4)" }}>2019 – 2024</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.85rem", color: "#c8a96e", marginTop: "0.3rem" }}>GPA 3.91 · Honors · 4th in Class</div>
            </div>
          </div>
          <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#c8a96e", marginBottom: "0.75rem" }}>Graduation Project</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(232,224,208,0.65)", lineHeight: 1.75, margin: 0 }}>
              <strong style={{ color: "#e8e0d0" }}>ADAS-Based Vehicle Safety System</strong> — Sponsored by Valeo & ASRT. Programmed STM32 & ATmega32 ECUs, integrating 5+ subsystems. Secured <strong style={{ color: "#c8a96e" }}>4th place among 500+ teams</strong> at Valeo TechTalent Demo Day.
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" style={{ ...sectionStyle(), textAlign: "center" }}>
      <FadeIn>
        <SectionLabel>Contact</SectionLabel>
        <h2 style={{ ...headingStyle(), textAlign: "center" }}>Let's Connect</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "rgba(232,224,208,0.55)", maxWidth: "480px", margin: "1rem auto 2.5rem", lineHeight: 1.8 }}>
          Open to engineering roles, collaborations, and interesting projects. Drop a message.
        </p>
      </FadeIn>
      <FadeIn delay={0.1}>
        <div style={{ display: "flex", justifyContent: "center", gap: "1.2rem", flexWrap: "wrap" }}>
          <a href="mailto:m.nabil.damasy@gmail.com" style={btnStyle("solid")}>Email Me</a>
          <a href="https://www.linkedin.com/in/mohamed-nabil70/" target="_blank" rel="noreferrer" style={btnStyle("outline")}>LinkedIn</a>
          <a href="https://github.com/MohamedNabil70" target="_blank" rel="noreferrer" style={btnStyle("outline")}>GitHub</a>
        </div>
      </FadeIn>
      <FadeIn delay={0.2}>
        <div style={{
          marginTop: "4rem",
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.7rem",
          color: "rgba(232,224,208,0.25)",
          letterSpacing: "0.1em",
        }}>
          m.nabil.damasy@gmail.com · +201008497092 · Cairo, Egypt
        </div>
      </FadeIn>
    </section>
  );
}

// ── Shared helpers ────────────────────────────────────────────────
function sectionStyle() {
  return {
    padding: "6rem clamp(1.5rem, 8vw, 10rem)",
    position: "relative",
  };
}

function headingStyle() {
  return {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(2rem, 4vw, 2.8rem)",
    color: "#e8e0d0",
    margin: "0.4rem 0 0",
  };
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily: "'Space Mono', monospace",
      fontSize: "0.7rem",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "#c8a96e",
    }}>
      {children}
    </div>
  );
}

function cardStyle() {
  return {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "6px",
    padding: "1.75rem",
    transition: "border-color 0.3s ease, background 0.3s ease, transform 0.3s ease",
    display: "flex",
    flexDirection: "column",
  };
}

function Tag({ children }) {
  return (
    <span style={{
      fontFamily: "'Space Mono', monospace",
      fontSize: "0.65rem",
      letterSpacing: "0.08em",
      color: "#c8a96e",
      background: "rgba(200,169,110,0.1)",
      border: "1px solid rgba(200,169,110,0.2)",
      padding: "2px 8px",
      borderRadius: "2px",
    }}>
      {children}
    </span>
  );
}

function hoverIn(e) {
  e.currentTarget.style.borderColor = "rgba(200,169,110,0.3)";
  e.currentTarget.style.background = "rgba(255,255,255,0.055)";
  e.currentTarget.style.transform = "translateY(-2px)";
}
function hoverOut(e) {
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
  e.currentTarget.style.transform = "translateY(0)";
}

// ── Root ─────────────────────────────────────────────────────────
export default function Portfolio() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #0a0a0c; }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0c; }
        ::-webkit-scrollbar-thumb { background: #c8a96e44; border-radius: 2px; }
      `}</style>

      <div style={{ background: "#0a0a0c", color: "#e8e0d0", minHeight: "100vh" }}>
        <Nav />
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />

        {/* Footer */}
        <div style={{
          textAlign: "center",
          padding: "2rem",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.65rem",
          color: "rgba(232,224,208,0.2)",
          letterSpacing: "0.1em",
        }}>
          © 2025 Mohamed Nabil · Built with React
        </div>
      </div>
    </>
  );
}
