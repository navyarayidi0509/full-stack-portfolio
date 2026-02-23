"use client";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-6 space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold text-white">
        Full Stack Developer building{" "}
        <span className="text-sky-400">scalable digital products</span>
      </h1>

      <p className="text-xl text-gray-400 max-w-3xl">
        I design and develop high-performance web and mobile applications using
        React, React Native, Node.js, and TypeScript  focusing on clean
        architecture, scalability, and real-world impact.
      </p>

      <p className="text-lg text-gray-500 max-w-3xl">
        Experienced in backend systems, secure APIs, database optimization, and
        integrating AI-driven solutions into production-ready applications.
      </p>

      <div className="flex gap-4 pt-4">
        <button
          className="bg-sky-400 text-black px-6 py-3 font-semibold rounded-md hover:opacity-90 transition"
          onClick={() => scrollToSection("projects")}
        >
          View Projects
        </button>

        <button
          className="border border-sky-400 text-sky-400 px-6 py-3 font-semibold rounded-md hover:bg-sky-400 hover:text-black transition"
          onClick={() => scrollToSection("contact")}
        >
          Contact Me
        </button>
      </div>
    </section>
  );
}
