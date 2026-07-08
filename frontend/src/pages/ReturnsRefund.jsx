import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, RefreshCw, CreditCard, AlertTriangle, Check } from "lucide-react";
import "../styles/page.css";

const ReturnsRefund = () => {
  const navigate = useNavigate();

  return (
    <div className="page-shell">
      <div className="page-card animate-in">
        <button className="back-button" onClick={() => navigate(-1)}>
          <ChevronLeft size={16} />
          Back
        </button>
        <p className="page-eyebrow">Returns & Refunds</p>
        <h1>Easy returns, fair refunds.</h1>
        <p>
          We want you to be happy with every purchase. If a product doesn't meet your expectations,
          you may return it within 30 days of delivery for a full refund or exchange, subject to the conditions below.
        </p>

        <div style={{ display: "grid", gap: "16px", marginTop: "32px" }}>
          <div style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
          }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
              <div style={{
                width: 40,
                height: 40,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--accent-soft)",
                borderRadius: "50%",
                color: "var(--primary-color)",
              }}>
                <RefreshCw size={18} />
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "1rem" }}>How to Return</h3>
                <p style={{ fontSize: "0.9rem", margin: 0 }}>
                  Contact our support team at <strong>support@shopamaze.com</strong> with your order number
                  and reason for return. We'll provide a returns label and instructions. Please keep items
                  unused and in their original packaging when possible.
                </p>
              </div>
            </div>
          </div>

          <div style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
          }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
              <div style={{
                width: 40,
                height: 40,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--accent-soft)",
                borderRadius: "50%",
                color: "var(--primary-color)",
              }}>
                <CreditCard size={18} />
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "1rem" }}>Refunds</h3>
                <p style={{ fontSize: "0.9rem", margin: 0 }}>
                  Refunds are issued to the original payment method within 5-10 business days after we
                  receive and inspect the item. Shipping fees are refundable only when the return is due to our error.
                </p>
              </div>
            </div>
          </div>

          <div style={{
            background: "var(--surface-color)",
            border: "1px solid var(--border-light)",
            borderRadius: "var(--radius-sm)",
            padding: "20px",
          }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
              <div style={{
                width: 40,
                height: 40,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255, 107, 107, 0.1)",
                borderRadius: "50%",
                color: "#ff6b6b",
              }}>
                <AlertTriangle size={18} />
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "1rem" }}>Exceptions</h3>
                <p style={{ fontSize: "0.9rem", margin: 0 }}>
                  Some items (perishable goods, personalized products, clearance items) may not be eligible
                  for returns. Contact support if you're unsure.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginTop: "24px",
          padding: "12px 16px",
          background: "rgba(74, 222, 128, 0.08)",
          border: "1px solid rgba(74, 222, 128, 0.15)",
          borderRadius: "var(--radius-sm)",
          color: "#4ade80",
          fontSize: "0.88rem",
          fontWeight: 500,
        }}>
          <Check size={16} />
          Your satisfaction is our priority. We're here to make things right.
        </div>
      </div>
    </div>
  );
};

export default ReturnsRefund;
