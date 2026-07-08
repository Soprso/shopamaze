import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Award, Heart, Shield, Zap } from "lucide-react";
import "../styles/page.css";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="page-shell">
      <div className="page-card animate-in">
        <button className="back-button" onClick={() => navigate(-1)}>
          <ChevronLeft size={16} />
          Back
        </button>
        <p className="page-eyebrow">About ShopAmaze</p>
        <h1>We make shopping feel effortless.</h1>
        <p>
          ShopAmaze is a modern online store built for people who want quality products,
          simple browsing, and a smooth checkout experience. Our mission is to bring
          carefully chosen products closer to customers with reliable service and a polished experience.
        </p>
        <p>
          From everyday essentials to standout finds, we focus on curation, transparency,
          and fast delivery so every visit feels rewarding.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginTop: "32px",
        }}>
          {[
            { icon: Award, label: "Quality Products", desc: "Carefully curated selection" },
            { icon: Heart, label: "Customer First", desc: "We put you at the center" },
            { icon: Shield, label: "Secure Shopping", desc: "Your data is protected" },
            { icon: Zap, label: "Fast Delivery", desc: "Quick & reliable shipping" },
          ].map((item) => (
            <div key={item.label} style={{
              background: "var(--surface-color)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-sm)",
              padding: "20px",
              textAlign: "center",
            }}>
              <div style={{
                width: 44,
                height: 44,
                margin: "0 auto 12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--accent-soft)",
                borderRadius: "50%",
                color: "var(--primary-color)",
              }}>
                <item.icon size={20} />
              </div>
              <strong style={{ display: "block", marginBottom: 4, color: "var(--text-color)", fontSize: "0.9rem" }}>{item.label}</strong>
              <span style={{ fontSize: "0.82rem", color: "var(--muted-color)" }}>{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
