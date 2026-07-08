import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Shield, Lock, Eye } from "lucide-react";
import "../styles/page.css";

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="page-shell">
      <div className="page-card animate-in">
        <button className="back-button" onClick={() => navigate(-1)}>
          <ChevronLeft size={16} />
          Back
        </button>
        <p className="page-eyebrow">Privacy Policy</p>
        <h1>Your privacy matters.</h1>
        <p>
          At ShopAmaze, we respect your privacy and are committed to protecting the personal
          information you share with us. We collect only the information needed to improve your shopping experience.
        </p>

        <div style={{ display: "flex", gap: "12px", margin: "24px 0", flexWrap: "wrap" }}>
          {[
            { icon: Shield, label: "Encrypted Data" },
            { icon: Lock, label: "Secure Payments" },
            { icon: Eye, label: "No Data Selling" },
          ].map((item) => (
            <div key={item.label} style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 14px",
              background: "var(--accent-soft)",
              borderRadius: "var(--radius-full)",
              fontSize: "0.82rem",
              color: "var(--primary-color)",
              fontWeight: 600,
            }}>
              <item.icon size={14} />
              {item.label}
            </div>
          ))}
        </div>

        <p>
          This includes account details, order information, and communication preferences.
          We use your data to process orders, provide support, and keep our platform secure.
        </p>
        <p>
          We do not sell your personal information to third parties. You can contact us at any time
          if you would like to review or update your data.
        </p>

        <h3>How We Protect Your Data</h3>
        <p>
          We use industry-standard encryption and security measures to safeguard your information.
          All payment transactions are processed through secure, PCI-compliant gateways.
        </p>

        <h3>Your Rights</h3>
        <p>
          You have the right to access, correct, or delete your personal data at any time.
          Simply reach out to our support team, and we'll take care of it promptly.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
