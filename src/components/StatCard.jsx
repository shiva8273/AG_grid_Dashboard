// src/components/StatCard.jsx
import React from "react";

export default function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div
      style={{
        background: "#0f172a",
        border: `1px solid ${accent}33`,
        borderRadius: "16px",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = `0 8px 32px ${accent}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Glow dot */}
      <div
        style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: accent,
          opacity: 0.08,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "10px",
          background: `${accent}1a`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={20} color={accent} strokeWidth={1.8} />
      </div>
      <div>
        <div
          style={{
            fontSize: "28px",
            fontWeight: 700,
            color: "#f1f5f9",
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "-0.5px",
          }}
        >
          {value}
        </div>
        <div style={{ fontSize: "13px", color: "#64748b", marginTop: 2 }}>
          {label}
        </div>
        {sub && (
          <div style={{ fontSize: "12px", color: accent, marginTop: 4 }}>
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}
