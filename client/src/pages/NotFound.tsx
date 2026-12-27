import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <main className="footer" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      <div className="footer-mark">
        <span className="monogram">RC</span>
        <span />
      </div>
      <h2>
        Page not<br />
        <em>found.</em>
      </h2>
      <p>The page you are looking for doesn’t exist or may have been moved.</p>
      <button
        type="button"
        className="action-button gold-button"
        style={{ width: "auto", padding: "14px 24px", borderRadius: 4 }}
        onClick={() => setLocation("/")}
      >
        <ArrowLeft size={16} />
        <strong>Back to the invitation</strong>
      </button>
    </main>
  );
}
