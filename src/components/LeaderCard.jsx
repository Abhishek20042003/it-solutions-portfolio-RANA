import { FaLinkedinIn, FaTwitter, FaGithub } from "react-icons/fa";
import { useState } from "react";

export default function LeaderCard({ leader, theme }) {
  const { name, role, description, image, socials, highlight } = leader;
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        background: theme ? "#0b1220" : "#ffffff",
        borderRadius: "24px",
        padding: "32px",
        textAlign: "center",
        border: theme ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e5e7eb",
        transition: "transform 0.4s ease, box-shadow 0.4s ease",
        transform: hover ? "translateY(-8px)" : "none",
        boxShadow: hover ? "0 0 40px rgba(99,102,241,0.35)" : "none",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Avatar */}
      <div
        style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}
      >
        <div
          style={{
            width: 144,
            height: 144,
            borderRadius: "50%",
            padding: 4,
            background: "linear-gradient(135deg, #8b5cf6, #6366f1, #ec4899)",
          }}
        >
          <img
            src={image}
            alt={name}
            onError={(e) => {
              e.target.src =
                "https://ui-avatars.com/api/?name=" +
                encodeURIComponent(name) +
                "&background=7c3aed&color=fff&size=256";
            }}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              // objectFit: "cover",
              // objectPosition: "center",
              background: "#fff",
              transition: "transform 0.5s ease",
              transform: hover ? "scale(1.1)" : "scale(1)",
            }}
          />
        </div>
      </div>

      {/* Name */}
      <h3
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: theme ? "#ffffff" : "#111827",
        }}
      >
        {name}
      </h3>

      {/* Role */}
      <p style={{ fontSize: 14, color: "#8b5cf6", marginTop: 4 }}>{role}</p>

      {/* Description */}
      <p
        style={{
          marginTop: 16,
          fontSize: 14,
          lineHeight: 1.6,
          color: theme ? "#9ca3af" : "#4b5563",
        }}
      >
        {description}
      </p>

      {/* Socials */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          marginTop: 24,
        }}
      >
        {socials?.linkedin && <FaLinkedinIn style={iconStyle(theme)} />}
        {socials?.twitter && <FaTwitter style={iconStyle(theme)} />}
        {socials?.github && <FaGithub style={iconStyle(theme)} />}
      </div>
    </div>
  );
}

/* Icon style helper */
const iconStyle = (theme) => ({
  width: 32,
  height: 32,
  padding: 8,
  borderRadius: 8,
  background: theme ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)",
  cursor: "pointer",
  transition: "all 0.3s ease",
});
