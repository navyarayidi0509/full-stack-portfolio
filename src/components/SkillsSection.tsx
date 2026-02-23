"use client";

import React from "react";

const skillsData: Record<string, string[]> = {
  "Web Development": [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "HTML5",
    "CSS3",
    "Redux Toolkit",
    "Tailwind CSS",
    "Material UI",
    "Styled Components",
    "Jest",
    "Playwright",
    "Migrations",
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "JWT",
    "OAuth 2.0",
    "Secure Storage",
    "WebSockets",
    "Firebase Functions",
    "Microservices (basics)",
    "Docker",
  ],

  APIs: [
    "RESTful APIs",
    "GraphQL",
    "GraphQL APIs",
    "Apollo",
    "Postman (API testing & Debugging)",
    "API testing",
  ],

  "Mobile Development": [
    "React Native",
    "Android & iOS (single codebase)",
    "REST API Integration",
    "React Navigation",
    "Context API / Redux",
    "AsyncStorage",
    "Push Notifications",
    "Deep Linking",
    "Firebase Crashlytics",
    "Performance Optimization",
    "TestFlight",
    "Google Play Console",
  ],

  "Cloud & DevOps": [
    "GitHub Actions",
    "CI/CD Pipelines",
    "Bitrise",
    "AWS S3",
    "Docker",
    "Jenkins",
  ],

  "Tools & Practices": [
    "Git",
    "GitHub",
    "npm / yarn",
    "Agile (Scrum/Kanban)",
    "UI/UX Collaboration",
    "Automated Testing",
    "CI/CD pipelines",
    "Postman (API testing)",
  ],
};

// Sky Blue Accent (Tailwind sky-400)
const ACCENT = "#38bdf8";

export default function SkillsPage() {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "#1f2937",
    padding: "2rem",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(56,189,248,0.15)",
    transition: "transform 0.3s",
    color: "#f1f5f9",
  };

  const badgeStyle: React.CSSProperties = {
    display: "inline-block",
    backgroundColor: `${ACCENT}20`,
    border: `1px solid ${ACCENT}60`,
    color: ACCENT,
    padding: "6px 12px",
    borderRadius: "9999px",
    fontSize: "0.875rem",
    margin: "4px",
  };

  const containerStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  return (
    <div
      style={{
        backgroundColor: "#0a0a0f",
        minHeight: "100vh",
        padding: "0rem 2rem",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "3rem",
          marginBottom: "3rem",
          color: ACCENT,
        }}
      >
        My Skills
      </h1>

      <div style={containerStyle}>
        {Object.entries(skillsData).map(([category, skills]) => (
          <div
            key={category}
            style={cardStyle}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                marginBottom: "1rem",
                color: ACCENT,
              }}
            >
              {category}
            </h2>

            <div style={{ display: "flex", flexWrap: "wrap" }}>
              {skills.map((skill) => (
                <span key={skill} style={badgeStyle}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
