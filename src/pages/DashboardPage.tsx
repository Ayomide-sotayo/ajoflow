export default function DashboardPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--dark-bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          background: "linear-gradient(135deg, #22c55e, #16a34a)",
          borderRadius: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "2rem",
          boxShadow: "0 0 32px rgba(34,197,94,0.4)",
          marginBottom: "0.5rem",
        }}
      >
        💸
      </div>
      <h1
        style={{
          fontWeight: 800,
          fontSize: "2rem",
          color: "#f0faf0",
          letterSpacing: "-0.02em",
        }}
      >
        Dashboard
      </h1>
      <p style={{ color: "var(--text-muted)", fontSize: "1rem" }}>
        Your AjoFlow dashboard is coming soon. 🚀
      </p>
    </div>
  );
}
