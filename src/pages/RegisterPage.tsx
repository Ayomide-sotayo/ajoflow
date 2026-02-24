import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import logo from "../assets/logo.png";

type Role = "admin" | "member";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<Role>("member");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await register({ name, email, password, role });
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--dark-bg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", marginBottom: "2rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <img
            src={logo}
            alt="AjoFlow Logo"
            style={{ width: 36, height: 36, objectFit: "contain" }}
          />
          <span
            style={{ fontWeight: 800, fontSize: "1.2rem", color: "#f0faf0" }}
          >
            Ajo<span style={{ color: "#22c55e" }}>Flow</span>
          </span>
        </div>
      </Link>

      {/* Card */}
      <div
        className="glass-card animate-fade-up"
        style={{ width: "100%", maxWidth: 440, padding: "2.5rem" }}
      >
        <h1
          style={{
            fontWeight: 800,
            fontSize: "1.75rem",
            color: "#f0faf0",
            marginBottom: "0.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          Create your account
        </h1>
        <p
          style={{
            color: "var(--text-muted)",
            marginBottom: "2rem",
            fontSize: "0.9rem",
          }}
        >
          Start managing your Ajo group in minutes.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}
        >
          {error && (
            <div
              style={{
                color: "#ef4444",
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                padding: "0.75rem",
                borderRadius: "0.5rem",
                fontSize: "0.875rem",
                border: "1px solid rgba(239, 68, 68, 0.2)",
              }}
            >
              {error}
            </div>
          )}

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#a3c4a3",
                marginBottom: "0.5rem",
              }}
            >
              Full Name
            </label>
            <input
              id="register-fullname"
              className="form-input"
              type="text"
              placeholder="John Adeyemi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#a3c4a3",
                marginBottom: "0.5rem",
              }}
            >
              Email Address
            </label>
            <input
              id="register-email"
              className="form-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#a3c4a3",
                marginBottom: "0.5rem",
              }}
            >
              Password
            </label>
            <input
              id="register-password"
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#a3c4a3",
                marginBottom: "0.5rem",
              }}
            >
              Confirm Password
            </label>
            <input
              id="register-confirm-password"
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* Role selection */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#a3c4a3",
                marginBottom: "0.75rem",
              }}
            >
              I am joining as a...
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
              }}
            >
              {(["admin", "member"] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  style={{
                    padding: "0.75rem",
                    borderRadius: "0.625rem",
                    border: `1.5px solid ${role === r ? "#22c55e" : "rgba(34,197,94,0.2)"}`,
                    background:
                      role === r ? "rgba(34,197,94,0.12)" : "transparent",
                    color: role === r ? "#22c55e" : "var(--text-muted)",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    textTransform: "capitalize",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {r === "admin" ? "👑 Admin" : "👤 Member"}
                </button>
              ))}
            </div>
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--text-muted)",
                marginTop: "0.5rem",
              }}
            >
              {role === "admin"
                ? "Admins create and manage groups."
                : "Members join existing groups and track payments."}
            </p>
          </div>

          <button
            id="register-submit"
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "0.5rem",
              padding: "0.85rem",
              borderRadius: "0.5rem",
              border: "none",
              background: loading
                ? "#166534"
                : "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
              color: "white",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
              boxShadow: "0 4px 12px rgba(34, 197, 94, 0.2)",
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 16px rgba(34, 197, 94, 0.3)";
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(34, 197, 94, 0.2)";
              }
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "1.75rem",
            fontSize: "0.875rem",
            color: "var(--text-muted)",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#22c55e",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
