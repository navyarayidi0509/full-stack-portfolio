"use client";

export default function ResumePage() {
  return (
    <div className="max-w-3xl mx-auto text-center space-y-6">
      <h1 className="text-4xl font-bold text-sky-400">Resume</h1>

      <p className="text-gray-400 leading-relaxed">
        Want to know more about my experience, projects, and technical
        expertise? Take a look at my resume for a detailed overview of my
        journey as a Full-Stack Developer building scalable web and mobile
        applications.
      </p>

      <a
        href="/Navya_Resume.pdf"
        target="_blank"
        className="inline-block mt-4 px-8 py-4 font-medium rounded-md border-2 border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-black transition-all duration-200"
      >
        View / Download Resume
      </a>

      <p className="text-gray-500 text-sm">
        The PDF will open in a new tab for easy viewing or download.
      </p>
    </div>
  );
}
