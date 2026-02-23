"use client";

import { ChangeEvent, FormEvent, useState } from "react";

const contactMethods = [
  {
    title: "Email Me",
    description: "Send me a message, I’ll respond as soon as possible.",
    value: "navyar050900@gmail.com",
    link: "mailto:navyar050900@gmail.com",
  },
  {
    title: "Connect on LinkedIn",
    description: "Let’s connect and share ideas or opportunities.",
    value: "linkedin.com/in/rayidinavya",
    link: "https://linkedin.com/in/navya-rayidi-53217a213",
  },
  {
    title: "Stay Social",
    description: "Follow me to catch updates and projects.",
    value: "github.com/navyarayidi0509",
    link: "https://github.com/navyarayidi0509",
  },
];

const ACCENT = "#38bdf8";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", message: "" });
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: "#111827",
    border: `1px solid ${ACCENT}30`,
    borderRadius: "12px",
    padding: "1.5rem",
    color: "#e2e8f0",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "default",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: ACCENT,
    color: "#0a0a0f",
    border: "none",
    padding: "14px 24px",
    borderRadius: "8px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  };

  const inputStyle: React.CSSProperties = {
    padding: "12px",
    borderRadius: "6px",
    border: `1px solid ${ACCENT}30`,
    backgroundColor: "#111827",
    color: "#e2e8f0",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0a0f",
        padding: "0rem 1rem",
      }}
    >
      {/* Intro */}
      <section
        style={{ textAlign: "center", marginBottom: "4rem", color: "#e2e8f0" }}
      >
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: ACCENT }}>
          Let’s Turn Ideas into Reality
        </h1>
        <p style={{ maxWidth: "650px", margin: "1rem auto", lineHeight: 1.6 }}>
          I’m open to exciting projects, collaborations, and opportunities in
          software development. Drop a message below and let’s create something
          impactful together.
        </p>
      </section>

      {/* Contact Methods */}
      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          justifyContent: "center",
        }}
      >
        {contactMethods.map((contact, i) => (
          <div
            key={i}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
            }}
          >
            <h3 style={{ fontSize: "1.5rem", fontWeight: 600, color: ACCENT }}>
              {contact.title}
            </h3>
            <p style={{ margin: "0.5rem 0 1rem", color: "#94a3b8" }}>
              {contact.description}
            </p>
            {contact.value && (
              <a
                href={contact.link}
                target="_blank"
                style={{
                  color: ACCENT,
                  textDecoration: "underline",
                  fontWeight: 500,
                }}
              >
                {contact.value}
              </a>
            )}
          </div>
        ))}
      </section>

      {/* Message Form */}
      <section style={{ maxWidth: "600px", margin: "4rem auto 0" }}>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: ACCENT }}>
            Send a Message
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <textarea
            name="message"
            rows={5}
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            style={inputStyle}
          ></textarea>

          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Send Message →
          </button>
        </form>
      </section>
    </main>
  );
}
