"use client";

export default function AboutSection() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-24 space-y-6">
      <h1 className="text-4xl md:text-5xl font-bold text-white">
        Crafting <span className="text-sky-400">Digital Experiences</span>
      </h1>

      <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
        I design and build web and mobile applications that are fast, scalable,
        and user-friendly. From intuitive interfaces to robust APIs, every line
        of code aims to create seamless digital experiences.
      </p>

      <p className="text-lg text-gray-400 max-w-3xl leading-relaxed">
        Whether it’s e-commerce, real-time apps, or innovative tools, I bring
        ideas to life with clean architecture, modern technologies, and
        attention to detail.
      </p>

      <div className="flex gap-4 pt-6">
        <button
          className="bg-sky-400 text-black px-6 py-3 font-semibold rounded-md hover:opacity-90 transition"
          onClick={() => scrollToSection("projects")}
        >
          Explore Projects
        </button>

        <button
          className="border border-sky-400 text-sky-400 px-6 py-3 font-semibold rounded-md hover:bg-sky-400 hover:text-black transition"
          onClick={() => scrollToSection("contact")}
        >
          Get in Touch
        </button>
      </div>
    </section>
  );
}
