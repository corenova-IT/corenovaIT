export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeContent: "center", gap: 20, textAlign: "center", padding: 24 }}>
      <img src="/home/assets/logo-v5.png" alt="CoreNovaIT" width={240} height={36} style={{ margin: "0 auto" }} />
      <h1 style={{ margin: 0 }}>We couldn&apos;t find that page.</h1>
      <a href="/" style={{ color: "#a8f800" }}>Back to the home page</a>
    </div>
  );
}
