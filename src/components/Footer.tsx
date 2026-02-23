"use client";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-gray-800 mt-16">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
      
        <p className="text-gray-500 text-sm text-center md:text-left">
          © {new Date().getFullYear()} Navya Rayidi  Full-Stack-Developer
        </p>

       
        <div className="flex gap-6">
          <a
            href="https://linkedin.com/in/navya-rayidi-53217a213"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#38bdf8] transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/navyarayidi0509"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#38bdf8] transition-colors"
          >
            GitHub
          </a>

          <a
            href="mailto:navyar050900@gmail.com"
            className="text-gray-400 hover:text-[#38bdf8] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
