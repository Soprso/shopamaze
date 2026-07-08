import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Mail, Phone, Clock, MessageSquare } from "lucide-react";
import "../styles/page.css";

const Contact = () => {
  const navigate = useNavigate();

  return (
    <div className="page-shell">
      <div className="page-card animate-in">
        <button className="back-button" onClick={() => navigate(-1)}>
          <ChevronLeft size={16} />
          Back
        </button>
        <p className="page-eyebrow">Contact Us</p>
        <h1>We're here to help.</h1>
        <p>
          Need help with an order, a product question, or a general inquiry? Reach out and
          our support team will get back to you as soon as possible.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginTop: "32px",
        }}>
          <div style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
          }}>
            <div style={{
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--accent-soft)",
              borderRadius: "50%",
              color: "var(--primary-color)",
              marginBottom: 12,
            }}>
              <Mail size={18} />
            </div>
            <strong style={{ display: "block", color: "var(--text-color)", fontSize: "0.9rem" }}>Email Us</strong>
            <a href="mailto:support@shopamaze.com" style={{
              color: "var(--muted-color)",
              fontSize: "0.88rem",
              textDecoration: "none",
              transition: "color 0.2s",
              marginTop: 4,
              display: "inline-block",
            }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--primary-color)"}
               onMouseLeave={(e) => e.currentTarget.style.color = "var(--muted-color)"}>
              support@shopamaze.com
            </a>
          </div>

          <div style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
          }}>
            <div style={{
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--accent-soft)",
              borderRadius: "50%",
              color: "var(--primary-color)",
              marginBottom: 12,
            }}>
              <Phone size={18} />
            </div>
            <strong style={{ display: "block", color: "var(--text-color)", fontSize: "0.9rem" }}>Call Us</strong>
            <a href="tel:+18005550199" style={{
              color: "var(--muted-color)",
              fontSize: "0.88rem",
              textDecoration: "none",
              transition: "color 0.2s",
              marginTop: 4,
              display: "inline-block",
            }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--primary-color)"}
               onMouseLeave={(e) => e.currentTarget.style.color = "var(--muted-color)"}>
              +1 (800) 555-0199
            </a>
          </div>

          <div style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
          }}>
            <div style={{
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--accent-soft)",
              borderRadius: "50%",
              color: "var(--primary-color)",
              marginBottom: 12,
            }}>
              <Clock size={18} />
            </div>
            <strong style={{ display: "block", color: "var(--text-color)", fontSize: "0.9rem" }}>Hours</strong>
            <span style={{ color: "var(--muted-color)", fontSize: "0.88rem", marginTop: 4, display: "inline-block" }}>
              Monday to Friday, 9 AM – 6 PM
            </span>
          </div>

          <div style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
          }}>
            <div style={{
              width: 40,
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--accent-soft)",
              borderRadius: "50%",
              color: "var(--primary-color)",
              marginBottom: 12,
            }}>
              <MessageSquare size={18} />
            </div>
            <strong style={{ display: "block", color: "var(--text-color)", fontSize: "0.9rem" }}>Live Chat</strong>
            <span style={{ color: "var(--muted-color)", fontSize: "0.88rem", marginTop: 4, display: "inline-block" }}>
              Available during business hours
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
