import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ChevronRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#060606",
        color: "#fdf7f0",
        borderTop: "1px solid #2d241d",
        width: "100%",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "56px 32px 32px",
        }}
      >
        {/* Top Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "40px",
            marginBottom: "40px",
          }}
        >
          {/* Brand Column */}
          <div>
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                color: "#ff7a1a",
                fontWeight: 700,
                fontSize: "1.2rem",
                textDecoration: "none",
                marginBottom: "16px",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              <img
                src="/logo.png"
                alt="ShopAmaze"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: "linear-gradient(135deg, #ff7a1a, #ffb36b)",
                  padding: 3,
                  objectFit: "contain",
                }}
              />
              ShopAmaze
            </Link>
            <p
              style={{
                color: "#928a80",
                fontSize: "0.9rem",
                lineHeight: 1.8,
                margin: 0,
                maxWidth: "320px",
              }}
            >
              Discover trending products, great deals, and a smooth shopping
              experience built for modern customers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                color: "#fdf7f0",
                fontSize: "0.85rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "20px",
              }}
            >
              Quick Links
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact" },
                { to: "/privacy", label: "Privacy Policy" },
                { to: "/returns", label: "Returns & Refunds" },
              ].map((link) => (
                <li key={link.to} style={{ marginBottom: "12px" }}>
                  <Link
                    to={link.to}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      color: "#b8b0a7",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#ff7a1a")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#b8b0a7")}
                  >
                    <ChevronRight size={12} style={{ opacity: 0.5 }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4
              style={{
                color: "#fdf7f0",
                fontSize: "0.85rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "20px",
              }}
            >
              Customer Care
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ marginBottom: "12px" }}>
                <a
                  href="mailto:support@shopamaze.com"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#b8b0a7",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#ff7a1a")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#b8b0a7")}
                >
                  <Mail size={14} />
                  support@shopamaze.com
                </a>
              </li>
              <li style={{ marginBottom: "12px" }}>
                <a
                  href="tel:+18005550199"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#b8b0a7",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#ff7a1a")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#b8b0a7")}
                >
                  <Phone size={14} />
                  +1 (800) 555-0199
                </a>
              </li>
              <li
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#928a80",
                  fontSize: "0.9rem",
                }}
              >
                <MapPin size={14} />
                Mon–Fri, 9 AM – 6 PM
              </li>
            </ul>
          </div>

          {/* Newsletter / Social */}
          <div>
            <h4
              style={{
                color: "#fdf7f0",
                fontSize: "0.85rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "20px",
              }}
            >
              Stay Connected
            </h4>
            <p
              style={{
                color: "#928a80",
                fontSize: "0.85rem",
                marginBottom: "16px",
                lineHeight: 1.7,
              }}
            >
              Subscribe for exclusive deals and new arrivals.
            </p>
            <div
              style={{
                display: "flex",
                gap: "8px",
              }}
            >
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  background: "#121212",
                  border: "1px solid #2d241d",
                  borderRadius: "8px",
                  color: "#fdf7f0",
                  fontSize: "0.85rem",
                  outline: "none",
                  minWidth: 0,
                }}
              />
              <button
                style={{
                  padding: "10px 16px",
                  background: "linear-gradient(135deg, #ff7a1a, #e05a00)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  boxShadow: "0 4px 16px rgba(255, 90, 0, 0.2)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                  e.currentTarget.style.boxShadow = "0 6px 20px rgba(255, 90, 0, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(255, 90, 0, 0.2)";
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: "1px solid #2d241d",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ color: "#6b635b", fontSize: "0.82rem", margin: 0 }}>
            &copy; {currentYear} ShopAmaze. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "20px" }}>
            <Link
              to="/privacy"
              style={{
                color: "#6b635b",
                fontSize: "0.82rem",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#b8b0a7")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6b635b")}
            >
              Privacy Policy
            </Link>
            <Link
              to="/returns"
              style={{
                color: "#6b635b",
                fontSize: "0.82rem",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#b8b0a7")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6b635b")}
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
