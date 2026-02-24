import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const features = [
  {
    icon: "📅",
    title: "Automated Schedules",
    desc: "AjoFlow automatically generates payout schedules so everyone knows when it's their turn — no more guessing.",
  },
  {
    icon: "💳",
    title: "Payment Tracking",
    desc: "Every contribution is logged in real time. Members can see exactly who has paid and who hasn't.",
  },
  {
    icon: "📊",
    title: "Transparent Payouts",
    desc: "Full payout history visible to all group members. No disputes, no confusion — just trust.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Create a Group",
    desc: "Set up your Ajo group, define the contribution amount and cycle.",
  },
  {
    step: "02",
    title: "Add Members",
    desc: "Invite friends, family, or colleagues to join your group.",
  },
  {
    step: "03",
    title: "Track & Collect",
    desc: "Members log payments, and AjoFlow handles the schedule automatically.",
  },
];

export default function LandingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--dark-bg)" }}>
      {/* Navbar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 2rem",
          background: "rgba(10, 15, 10, 0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(34, 197, 94, 0.1)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <img
            src={logo}
            alt="AjoFlow Logo"
            style={{ width: 36, height: 36, objectFit: "contain" }}
          />
          <span
            style={{
              fontWeight: 800,
              fontSize: "1.2rem",
              color: "#f0faf0",
              letterSpacing: "-0.02em",
            }}
          >
            Ajo<span style={{ color: "#22c55e" }}>Flow</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button
              className="btn-secondary"
              style={{ padding: "0.55rem 1.25rem", fontSize: "0.875rem" }}
            >
              Log In
            </button>
          </Link>
          <Link to="/register" style={{ textDecoration: "none" }}>
            <button
              className="btn-primary"
              style={{ padding: "0.55rem 1.25rem", fontSize: "0.875rem" }}
            >
              Get Started
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "4rem 1.5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow orbs */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="animate-fade-up"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "rgba(34,197,94,0.1)",
            border: "1px solid rgba(34,197,94,0.25)",
            borderRadius: "2rem",
            padding: "0.4rem 1rem",
            marginBottom: "2rem",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "#4ade80",
          }}
        >
          <span>✦</span> Built for Ajo & Esusu groups
        </div>

        <h1
          className="animate-fade-up-delay-1"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: "1.5rem",
            maxWidth: 820,
          }}
        >
          <span style={{ color: "#f0faf0" }}>Your Contribution Group,</span>
          <br />
          <span className="gradient-text">Finally Organised.</span>
        </h1>

        <p
          className="animate-fade-up-delay-2"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            color: "var(--text-muted)",
            maxWidth: 560,
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          AjoFlow replaces notebooks and WhatsApp chaos with automated
          schedules, real-time payment tracking, and transparent payout records.
        </p>

        <div
          className="animate-fade-up-delay-3"
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Link to="/register" style={{ textDecoration: "none" }}>
            <button
              className="btn-primary"
              style={{ fontSize: "1rem", padding: "0.85rem 2rem" }}
            >
              Start for Free →
            </button>
          </Link>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button
              className="btn-secondary"
              style={{ fontSize: "1rem", padding: "0.85rem 2rem" }}
            >
              Sign In
            </button>
          </Link>
        </div>

        {/* Stats row */}
        <div
          className="animate-fade-up-delay-3"
          style={{
            display: "flex",
            gap: "3rem",
            marginTop: "5rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {[
            { value: "100%", label: "Transparent" },
            { value: "Zero", label: "Confusion" },
            { value: "24/7", label: "Access" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: "2rem", fontWeight: 800, color: "#22c55e" }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  marginTop: "0.25rem",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        style={{
          padding: "6rem 2rem",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p
            style={{
              color: "#22c55e",
              fontWeight: 600,
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "0.75rem",
            }}
          >
            Why AjoFlow
          </p>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              fontWeight: 800,
              color: "#f0faf0",
              letterSpacing: "-0.02em",
            }}
          >
            Everything your group needs
          </h2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="glass-card"
              style={{
                padding: "2rem",
                transition: "transform 0.25s ease, border-color 0.25s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-6px)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(34,197,94,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(34,197,94,0.15)";
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  marginBottom: "1.25rem",
                  width: 52,
                  height: 52,
                  background: "rgba(34,197,94,0.1)",
                  borderRadius: "0.75rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {f.icon}
              </div>
              <h3
                style={{
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "#f0faf0",
                  marginBottom: "0.75rem",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  lineHeight: 1.7,
                  fontSize: "0.925rem",
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        style={{
          padding: "6rem 2rem",
          background: "rgba(17, 24, 17, 0.6)",
          borderTop: "1px solid rgba(34,197,94,0.08)",
          borderBottom: "1px solid rgba(34,197,94,0.08)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p
              style={{
                color: "#22c55e",
                fontWeight: 600,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "0.75rem",
              }}
            >
              How It Works
            </p>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
                fontWeight: 800,
                color: "#f0faf0",
                letterSpacing: "-0.02em",
              }}
            >
              Simple. Transparent. Stress-free.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "2rem",
            }}
          >
            {howItWorks.map((item) => (
              <div
                key={item.step}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    color: "#22c55e",
                    fontFamily: "monospace",
                    marginBottom: "1rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  {item.step}
                </div>
                <div
                  style={{
                    width: 40,
                    height: 2,
                    background: "linear-gradient(90deg, #22c55e, transparent)",
                    marginBottom: "1rem",
                  }}
                />
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#f0faf0",
                    marginBottom: "0.5rem",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    lineHeight: 1.7,
                    fontSize: "0.925rem",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "7rem 2rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 900,
            color: "#f0faf0",
            letterSpacing: "-0.03em",
            marginBottom: "1.25rem",
          }}
        >
          Ready to run a smoother Ajo?
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1.1rem",
            marginBottom: "2.5rem",
          }}
        >
          Join for free. No credit card needed.
        </p>
        <Link to="/register" style={{ textDecoration: "none" }}>
          <button
            className="btn-primary"
            style={{ fontSize: "1.05rem", padding: "0.95rem 2.5rem" }}
          >
            Create Your Group →
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid rgba(34,197,94,0.1)",
          padding: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <img
            src={logo}
            alt="AjoFlow"
            style={{ width: 24, height: 24, objectFit: "contain" }}
          />
          <span style={{ fontWeight: 800, color: "#f0faf0" }}>
            Ajo<span style={{ color: "#22c55e" }}>Flow</span>
          </span>
          <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            — Savings, simplified.
          </span>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
          © {new Date().getFullYear()} AjoFlow. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
