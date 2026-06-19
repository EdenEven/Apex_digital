import { useState, useEffect, useRef } from "react";
import "./index.css";

// ── DESIGN TOKENS ──────────────────────────────────────────────────────────────
// Palette: deep navy command center + electric cobalt accent + warm bone white
// Typography: "Space Grotesk" (display, commanding) + "Inter" (body, precise)
// Signature: animated "signal pulse" hero — a dark command-center grid with a
//            live-scanning sweep line that collapses into the headline.
// Aesthetic risk: treating the agency like mission control, not a creative studio.
// ──────────────────────────────────────────────────────────────────────────────

const COLORS = {
  navy: "#0A0F1E",
  navyMid: "#111827",
  navyLight: "#1E293B",
  cobalt: "#2563EB",
  cobaltBright: "#3B82F6",
  cobaltGlow: "#60A5FA",
  bone: "#F8F7F4",
  boneLight: "#FFFFFF",
  muted: "#94A3B8",
  mutedLight: "#CBD5E1",
  success: "#10B981",
  amber: "#F59E0B",
};

const NAV_LINKS = ["Services", "Case Studies", "About", "Blog", "Contact"];

const SERVICES = [
  {
    icon: "⬡",
    title: "AI Campaign Intelligence",
    desc: "Machine-learning models that predict campaign performance before you spend a dollar — real-time bid optimization, creative scoring, and audience prediction at scale.",
    stat: "4.2× avg. ROAS lift",
  },
  {
    icon: "⟳",
    title: "Automation Workflows",
    desc: "End-to-end pipeline automation connecting your CRM, ad platforms, and analytics into a single coordinated system. Zero manual handoffs.",
    stat: "82% reduction in ops time",
  },
  {
    icon: "◈",
    title: "Conversion Engines",
    desc: "Multivariate landing page systems driven by behavioral data. Every element — headline, CTA, layout — is tested and optimized continuously.",
    stat: "3.7× avg. CVR improvement",
  },
  {
    icon: "◉",
    title: "Predictive Analytics",
    desc: "Custom dashboards and forecasting models that surface revenue opportunities 30–90 days out, built on your first-party data.",
    stat: "91% forecast accuracy",
  },
  {
    icon: "⬢",
    title: "Paid Media Command",
    desc: "Unified management across Google, Meta, LinkedIn, and programmatic — one intelligence layer controlling all channels simultaneously.",
    stat: "$180M+ managed annually",
  },
  {
    icon: "◇",
    title: "Brand Growth Systems",
    desc: "SEO architecture, content velocity programs, and authority-building strategies designed for compounding long-term returns.",
    stat: "218% avg. organic growth YoY",
  },
];

const CASE_STUDIES = [
  {
    client: "RetailCore",
    sector: "E-Commerce",
    challenge: "Fragmented ad spend across 6 platforms with no unified attribution.",
    result: "Deployed unified AI attribution layer. Reallocated $2.4M in spend.",
    metrics: ["+340% ROAS", "-61% CPA", "+$8.2M revenue in 6 months"],
    color: COLORS.cobalt,
  },
  {
    client: "NexaHealth",
    sector: "Healthcare SaaS",
    challenge: "High CAC and 23-day average sales cycle blocking growth targets.",
    result: "Built a behavioral scoring pipeline + automated nurture sequences.",
    metrics: ["+220% qualified leads", "-14 days sales cycle", "4.1× pipeline velocity"],
    color: "#7C3AED",
  },
  {
    client: "Apex Logistics",
    sector: "B2B / Enterprise",
    challenge: "Zero digital presence in a relationship-driven industry.",
    result: "Launched authority content program + LinkedIn demand gen engine.",
    metrics: ["0 → 1,400 MQLs/month", "34 enterprise deals closed", "+$6.8M ARR"],
    color: COLORS.success,
  },
];

const TESTIMONIALS = [
  {
    quote: "They didn't bring us a media plan. They brought us a system. Six months later our pipeline looks nothing like it did — in the best possible way.",
    name: "Sarah Chen",
    title: "CMO, RetailCore",
    avatar: "SC",
  },
  {
    quote: "The automation workflows alone saved my team 60 hours a week. But the real unlock was the AI forecasting — we finally know what's coming.",
    name: "Marcus Webb",
    title: "VP Growth, NexaHealth",
    avatar: "MW",
  },
  {
    quote: "We went from invisible online to the go-to voice in our sector in under a year. The content program they built is still running on its own momentum.",
    name: "Diana Okafor",
    title: "CEO, Apex Logistics",
    avatar: "DO",
  },
];

const BLOG_POSTS = [
  {
    tag: "AI Strategy",
    title: "Why First-Party Data Is the New Ad Platform",
    excerpt: "The deprecation of third-party cookies is forcing a reckoning. The brands that invested in first-party data infrastructure three years ago are now running 60% more efficient campaigns.",
    date: "Jun 10, 2026",
  },
  {
    tag: "Automation",
    title: "The Five Workflows That Free Your Marketing Team",
    excerpt: "Most automation projects fail in implementation, not in concept. Here's what we've learned from 80+ workflow builds — and what separates the ones that stick.",
    date: "May 28, 2026",
  },
  {
    tag: "Conversion",
    title: "Testing the Untestable: How to Run Valid CRO Experiments",
    excerpt: "Statistical significance is easy to fake and hard to achieve. A breakdown of the multivariate testing framework we run for every client, with real numbers.",
    date: "May 14, 2026",
  },
];

// ── COMPONENTS ─────────────────────────────────────────────────────────────────

function SignalGrid() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let frame;
    let sweep = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = "rgba(37,99,235,0.08)";
      ctx.lineWidth = 1;
      const gapX = 60, gapY = 60;
      for (let x = 0; x < W; x += gapX) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += gapY) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Sweep line
      const sx = (sweep % W);
      const grad = ctx.createLinearGradient(sx - 120, 0, sx, 0);
      grad.addColorStop(0, "rgba(37,99,235,0)");
      grad.addColorStop(1, "rgba(59,130,246,0.18)");
      ctx.fillStyle = grad;
      ctx.fillRect(sx - 120, 0, 120, H);

      ctx.strokeStyle = "rgba(96,165,250,0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, H); ctx.stroke();

      // Pulse nodes at intersections near sweep
      for (let x = 0; x < W; x += gapX) {
        for (let y = 0; y < H; y += gapY) {
          const dist = Math.abs(x - sx);
          if (dist < 80) {
            const opacity = (1 - dist / 80) * 0.7;
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(96,165,250,${opacity})`;
            ctx.fill();
          }
        }
      }

      sweep += 1.5;
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

function Nav({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const scrollHandler = () => setScrolled(window.scrollY > 40);
    const resizeHandler = () => setIsMobile(window.innerWidth < 820);
    window.addEventListener("scroll", scrollHandler);
    window.addEventListener("resize", resizeHandler);
    resizeHandler();
    return () => {
      window.removeEventListener("scroll", scrollHandler);
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    padding: "0 1.25rem",
    background: scrolled || mobileOpen ? "rgba(10,15,30,0.97)" : "transparent",
    backdropFilter: scrolled || mobileOpen ? "blur(12px)" : "none",
    borderBottom: scrolled || mobileOpen ? "1px solid rgba(37,99,235,0.15)" : "none",
    transition: "all 0.3s ease",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    height: "64px",
  };

  const handleLinkClick = (l) => {
    setActive(l);
    setMobileOpen(false);
  };

  return (
    <nav style={navStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ width: 28, height: 28, background: COLORS.cobalt, borderRadius: 6, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#fff", flexShrink: 0 }}>⬡</span>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: COLORS.bone, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>Apex<span style={{ color: COLORS.cobaltBright }}>Digital</span></span>
      </div>

      {isMobile ? (
        <>
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu"
            style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.bone, padding: "0.5rem", display: "flex", flexDirection: "column", gap: "5px", justifyContent: "center" }}>
            <span style={{ width: 22, height: 2, background: COLORS.bone, display: "block", transition: "transform 0.25s", transform: mobileOpen ? "translateY(3.5px) rotate(45deg)" : "none" }} />
            <span style={{ width: 22, height: 2, background: COLORS.bone, display: "block", transition: "transform 0.25s", transform: mobileOpen ? "translateY(-3.5px) rotate(-45deg)" : "none" }} />
          </button>

          {mobileOpen && (
            <div style={{ position: "fixed", top: 64, left: 0, right: 0, background: "rgba(10,15,30,0.98)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(37,99,235,0.15)", display: "flex", flexDirection: "column", padding: "1rem 1.25rem 1.5rem", gap: "0.25rem" }}>
              {NAV_LINKS.map(l => (
                <button key={l} onClick={() => handleLinkClick(l)}
                  style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 500, color: active === l ? COLORS.cobaltBright : COLORS.mutedLight, textAlign: "left", padding: "0.75rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  {l}
                </button>
              ))}
              <button onClick={() => handleLinkClick("Contact")}
                style={{ background: COLORS.cobalt, border: "none", color: "#fff", padding: "0.75rem 1.25rem", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.95rem", cursor: "pointer", marginTop: "0.75rem" }}>
                Get a Strategy Call
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => setActive(l)}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 500, color: active === l ? COLORS.cobaltBright : COLORS.muted, transition: "color 0.2s", padding: 0 }}>
              {l}
            </button>
          ))}
          <button style={{ background: COLORS.cobalt, border: "none", color: "#fff", padding: "0.5rem 1.25rem", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer" }}>
            Get a Strategy Call
          </button>
        </div>
      )}
    </nav>
  );
}

function Hero({ setActive }) {
  const [count, setCount] = useState({ roas: 0, cpa: 0, rev: 0 });
  useEffect(() => {
    const targets = { roas: 340, cpa: 61, rev: 8.2 };
    const dur = 2000, fps = 60, steps = dur / (1000 / fps);
    let step = 0;
    const iv = setInterval(() => {
      step++;
      const p = Math.min(step / steps, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount({ roas: Math.round(targets.roas * ease), cpa: Math.round(targets.cpa * ease), rev: +(targets.rev * ease).toFixed(1) });
      if (p >= 1) clearInterval(iv);
    }, 1000 / fps);
    return () => clearInterval(iv);
  }, []);

  return (
    <section style={{ position: "relative", minHeight: "100vh", background: COLORS.navy, display: "flex", alignItems: "center", overflow: "hidden" }}>
      <SignalGrid />
      {/* Radial glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 1100, margin: "0 auto", padding: "0 2rem", paddingTop: "8rem", paddingBottom: "5rem" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.3)", borderRadius: 100, padding: "0.35rem 1rem", marginBottom: "2rem" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.cobaltGlow, display: "inline-block", animation: "pulse 2s infinite" }} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: COLORS.cobaltGlow, fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>AI-Powered Growth Systems</span>
        </div>

        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, color: COLORS.bone, lineHeight: 1.08, letterSpacing: "-0.03em", margin: "0 0 1.5rem", maxWidth: 780 }}>
          Your marketing,<br />
          <span style={{ color: COLORS.cobaltBright }}>running on intelligence.</span>
        </h1>

        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.15rem", color: COLORS.muted, maxWidth: 560, lineHeight: 1.7, marginBottom: "2.5rem" }}>
          We design and deploy AI-powered marketing systems that compound — not campaigns that expire. Automation, prediction, and conversion engineered from the ground up.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "4rem" }}>
          <button onClick={() => setActive("Contact")} style={{ background: COLORS.cobalt, border: "none", color: "#fff", padding: "0.85rem 2rem", borderRadius: 10, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer", letterSpacing: "-0.01em" }}>
            Build My System →
          </button>
          <button onClick={() => setActive("Case Studies")} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: COLORS.bone, padding: "0.85rem 2rem", borderRadius: 10, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "1rem", cursor: "pointer" }}>
            See Case Studies
          </button>
        </div>

        {/* Live stat bar */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem", maxWidth: 640, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "2rem" }}>
          {[
            { label: "Avg. ROAS lift", value: `+${count.roas}%`, sub: "across paid channels" },
            { label: "CPA reduction", value: `-${count.cpa}%`, sub: "first 90 days avg." },
            { label: "Revenue added", value: `$${count.rev}M`, sub: "single client, 6 months" },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2rem", fontWeight: 800, color: COLORS.bone, letterSpacing: "-0.03em" }}>{s.value}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: COLORS.muted, marginTop: "0.2rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: "rgba(148,163,184,0.6)", marginTop: "0.1rem" }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" style={{ background: COLORS.navyMid, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: COLORS.cobaltBright, marginBottom: "1rem" }}>What We Build</p>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: COLORS.bone, letterSpacing: "-0.03em", margin: "0 0 1rem", maxWidth: 600 }}>Six systems. One mission.</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, maxWidth: 520, lineHeight: 1.7, marginBottom: "3.5rem" }}>
          Every engagement is scoped to the specific leverage points in your funnel — not a menu of services, but a coordinated system built for your growth ceiling.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5px", background: "rgba(37,99,235,0.12)", border: "1px solid rgba(37,99,235,0.12)", borderRadius: 16, overflow: "hidden" }}>
          {SERVICES.map((s, i) => (
            <div key={i} style={{ background: COLORS.navyMid, padding: "2rem", transition: "background 0.25s" }}
              onMouseEnter={e => e.currentTarget.style.background = COLORS.navyLight}
              onMouseLeave={e => e.currentTarget.style.background = COLORS.navyMid}>
              <div style={{ fontSize: "1.75rem", marginBottom: "1rem", color: COLORS.cobaltBright }}>{s.icon}</div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: COLORS.bone, margin: "0 0 0.75rem", letterSpacing: "-0.02em" }}>{s.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: COLORS.muted, lineHeight: 1.7, margin: "0 0 1.5rem" }}>{s.desc}</p>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.25)", borderRadius: 100, padding: "0.25rem 0.75rem" }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: COLORS.cobaltGlow }}>{s.stat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  const [active, setActive] = useState(0);
  const cs = CASE_STUDIES[active];
  return (
    <section id="case-studies" style={{ background: COLORS.navy, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: COLORS.cobaltBright, marginBottom: "1rem" }}>Results</p>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: COLORS.bone, letterSpacing: "-0.03em", margin: "0 0 3rem" }}>The work, with numbers.</h2>

        <div style={{ display: "flex", gap: "0.75rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
          {CASE_STUDIES.map((c, i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ background: active === i ? c.color : "rgba(255,255,255,0.05)", border: `1px solid ${active === i ? c.color : "rgba(255,255,255,0.1)"}`, color: active === i ? "#fff" : COLORS.muted, padding: "0.5rem 1.25rem", borderRadius: 8, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer", transition: "all 0.25s" }}>
              {c.client}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", background: COLORS.navyMid, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: "2.5rem", minHeight: 320 }}>
          <div>
            <div style={{ display: "inline-flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", background: `${cs.color}22`, color: cs.color, border: `1px solid ${cs.color}44`, borderRadius: 100, padding: "0.2rem 0.75rem", fontWeight: 600 }}>{cs.sector}</span>
            </div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.35rem", fontWeight: 700, color: COLORS.bone, margin: "0 0 1rem", letterSpacing: "-0.02em" }}>{cs.client}</h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: COLORS.muted, lineHeight: 1.7, marginBottom: "1.25rem" }}>
              <strong style={{ color: COLORS.mutedLight }}>Challenge:</strong> {cs.challenge}
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: COLORS.muted, lineHeight: 1.7 }}>
              <strong style={{ color: COLORS.mutedLight }}>What we did:</strong> {cs.result}
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.25rem" }}>
            {cs.metrics.map((m, i) => (
              <div key={i} style={{ padding: "1.25rem 1.5rem", background: `${cs.color}10`, border: `1px solid ${cs.color}30`, borderRadius: 12, borderLeft: `3px solid ${cs.color}` }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: COLORS.bone, letterSpacing: "-0.03em" }}>{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const pillars = [
    { n: "1", label: "Intelligence First", desc: "Every campaign decision is informed by a model, not a gut." },
    { n: "2", label: "System Thinking", desc: "We build infrastructure. Not one-off campaigns that disappear when the retainer ends." },
    { n: "3", label: "Transparent Results", desc: "Every client gets a live performance dashboard. No black boxes." },
    { n: "4", label: "Compound Returns", desc: "The systems we build keep working — and improving — after we've handed them off." },
  ];
  return (
    <section id="about" style={{ background: COLORS.navyMid, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        <div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: COLORS.cobaltBright, marginBottom: "1rem" }}>About</p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem,4vw,2.75rem)", fontWeight: 800, color: COLORS.bone, letterSpacing: "-0.03em", margin: "0 0 1.5rem" }}>We don't run ads.<br />We build machines.</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, lineHeight: 1.8, marginBottom: "1.25rem" }}>
            ApexDigital was founded on a single conviction: marketing should be an engineered system, not a creative gamble. We deploy AI infrastructure that makes your marketing measurable, repeatable, and compounding.
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, lineHeight: 1.8 }}>
            Our team spans machine learning, paid media, conversion architecture, and marketing operations — all working from the same data layer, toward the same number.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {pillars.map(p => (
            <div key={p.n} style={{ background: COLORS.navyLight, border: "1px solid rgba(37,99,235,0.12)", borderRadius: 14, padding: "1.5rem" }}>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: COLORS.cobalt, marginBottom: "0.75rem" }}>{p.n}</div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: COLORS.bone, marginBottom: "0.5rem" }}>{p.label}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.825rem", color: COLORS.muted, lineHeight: 1.6 }}>{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = TESTIMONIALS[idx];
  return (
    <section style={{ background: COLORS.navy, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: COLORS.cobaltBright, marginBottom: "3rem" }}>Client Voice</p>
        <blockquote style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.2rem,3vw,1.65rem)", fontWeight: 600, color: COLORS.bone, lineHeight: 1.5, letterSpacing: "-0.02em", margin: "0 0 2.5rem", fontStyle: "normal" }}>
          "{t.quote}"
        </blockquote>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "2.5rem" }}>
          <div style={{ width: 46, height: 46, borderRadius: "50%", background: COLORS.cobalt, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "#fff" }}>{t.avatar}</div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: COLORS.bone, fontSize: "0.95rem" }}>{t.name}</div>
            <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, fontSize: "0.825rem" }}>{t.title}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 28 : 8, height: 8, borderRadius: 4, background: i === idx ? COLORS.cobalt : "rgba(255,255,255,0.15)", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section id="blog" style={{ background: COLORS.navyMid, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: COLORS.cobaltBright, marginBottom: "0.75rem" }}>Intelligence Brief</p>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.75rem,3.5vw,2.5rem)", fontWeight: 800, color: COLORS.bone, letterSpacing: "-0.03em", margin: 0 }}>What we're thinking about.</h2>
          </div>
          <button style={{ background: "transparent", border: "1px solid rgba(37,99,235,0.3)", color: COLORS.cobaltBright, padding: "0.6rem 1.25rem", borderRadius: 8, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer" }}>
            All Posts →
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "1.5rem" }}>
          {BLOG_POSTS.map((p, i) => (
            <article key={i} style={{ background: COLORS.navyLight, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "2rem", cursor: "pointer", transition: "border-color 0.25s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(37,99,235,0.35)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", background: "rgba(37,99,235,0.15)", color: COLORS.cobaltGlow, border: "1px solid rgba(37,99,235,0.25)", borderRadius: 100, padding: "0.2rem 0.75rem", fontWeight: 600 }}>{p.tag}</span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: COLORS.muted }}>{p.date}</span>
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: COLORS.bone, margin: "0 0 0.75rem", lineHeight: 1.4, letterSpacing: "-0.02em" }}>{p.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: COLORS.muted, lineHeight: 1.7, margin: 0 }}>{p.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", goal: "", budget: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email) setSubmitted(true);
  };

  return (
    <section id="contact" style={{ background: COLORS.navy, padding: "6rem 2rem" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", color: COLORS.cobaltBright, marginBottom: "1rem", textAlign: "center" }}>Start Here</p>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: COLORS.bone, letterSpacing: "-0.03em", margin: "0 0 1rem", textAlign: "center" }}>Ready to build your system?</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, textAlign: "center", lineHeight: 1.7, marginBottom: "3rem" }}>
          Tell us where you are and what's not working. A strategist will reach out within one business day with a diagnosis, not a sales pitch.
        </p>

        {submitted ? (
          <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 16, padding: "3rem", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✓</div>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1.35rem", color: COLORS.bone, margin: "0 0 0.75rem" }}>You're in the queue.</h3>
            <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted }}>We'll be in touch within one business day. Check your inbox.</p>
          </div>
        ) : (
          <div style={{ background: COLORS.navyMid, border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "2.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[
              { key: "name", label: "Full Name", placeholder: "Jane Doe" },
              { key: "email", label: "Work Email", placeholder: "jane@company.com" },
              { key: "company", label: "Company", placeholder: "Acme Inc." },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: COLORS.mutedLight, fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>{f.label}</label>
                <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  placeholder={f.placeholder}
                  style={{ width: "100%", background: COLORS.navyLight, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "0.75rem 1rem", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: COLORS.bone, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
            <div>
              <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: COLORS.mutedLight, fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>Primary Growth Goal</label>
              <select value={form.goal} onChange={e => setForm({ ...form, goal: e.target.value })}
                style={{ width: "100%", background: COLORS.navyLight, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "0.75rem 1rem", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: form.goal ? COLORS.bone : COLORS.muted, outline: "none" }}>
                <option value="">Select one</option>
                <option>Lower CAC / CPA</option>
                <option>Scale paid media</option>
                <option>Build organic authority</option>
                <option>Automate marketing ops</option>
                <option>Full-funnel rebuild</option>
              </select>
            </div>
            <div>
              <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: COLORS.mutedLight, fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>Monthly Marketing Budget</label>
              <select value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}
                style={{ width: "100%", background: COLORS.navyLight, border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "0.75rem 1rem", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: form.budget ? COLORS.bone : COLORS.muted, outline: "none" }}>
                <option value="">Select range</option>
                <option>$5k – $20k</option>
                <option>$20k – $100k</option>
                <option>$100k – $500k</option>
                <option>$500k+</option>
              </select>
            </div>
            <button onClick={handleSubmit}
              style={{ background: COLORS.cobalt, border: "none", color: "#fff", padding: "0.95rem", borderRadius: 10, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer", marginTop: "0.5rem", letterSpacing: "-0.01em" }}>
              Request Strategy Call →
            </button>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: COLORS.muted, textAlign: "center", margin: 0 }}>No spam. No automated drip. A real person will respond.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Footer({ setActive }) {
  return (
    <footer style={{ background: COLORS.navyMid, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "3rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <span style={{ width: 24, height: 24, background: COLORS.cobalt, borderRadius: 5, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff" }}>⬡</span>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "1rem", color: COLORS.bone }}>Apex<span style={{ color: COLORS.cobaltBright }}>Digital</span></span>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: COLORS.muted, margin: 0 }}>AI-powered marketing systems. Global reach.</p>
        </div>
        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => setActive(l)}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", color: COLORS.muted, padding: 0 }}>{l}</button>
          ))}
        </div>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "rgba(148,163,184,0.4)", margin: 0 }}>© 2026 ApexDigital. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ── MAIN APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("Home");

  const sectionMap = {
    Home: null,
    Services: "services",
    "Case Studies": "case-studies",
    About: "about",
    Blog: "blog",
    Contact: "contact",
  };

  const handleNav = (section) => {
    setActive(section);
    const id = sectionMap[section];
    if (id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <Nav active={active} setActive={handleNav} />
      <Hero setActive={handleNav} />
      <Services />
      <CaseStudies />
      <About />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer setActive={handleNav} />
    </>
  );
}
