"use client";

const projects = [
  {
    title: "Expense Splitter – Group Expense Management App",
    tagline: "Cross-platform mobile app for tracking and splitting group expenses",
    tech: [
      "React Native",
      "Expo",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Redux Toolkit",
      "GitHub Actions",
      "Postman",
    ],
    description:
      "Built a cross-platform mobile app for tracking and splitting group expenses with real-time balance calculations, backed by a scalable REST API and an optimized settlement algorithm to minimize transactions between members.",
    features: [
      "Scalable REST APIs with Node.js, Express, and MongoDB Atlas for users, groups, and transactions",
      "Global state management using Redux Toolkit with AsyncStorage persistence",
      "Optimized expense settlement algorithm to minimize financial transactions between group members",
      "Real-time multi-currency tracking and conversion via ExchangeRate API",
      "Automated CI/CD workflows using GitHub Actions with ESLint and Prettier integration",
      "API testing and debugging using Postman for reliable backend communication",
    ],
    github: "https://github.com/navyarayidi0509/expense-split-pro",
    githubBackend: "https://github.com/navyarayidi0509/expense-split-backend",
  },
  {
    title: "FoodieGo – On-Demand Food Delivery App",
    tagline: "Cross-platform food ordering app with modular architecture and CI/CD",
    tech: [
      "React Native",
      "Firebase",
      "REST APIs",
      "Redux Toolkit",
      "GitHub Actions",
      "Postman",
    ],
    description:
      "Developed a cross-platform food delivery app using React Native with a modular, component-based architecture, featuring optimistic UI updates, centralized theming, and automated code quality checks via CI/CD.",
    features: [
      "Global state management using Redux Toolkit with optimistic UI updates",
      "Reusable custom hooks and centralized theming system for design consistency",
      "Session persistence using AsyncStorage, eliminating backend dependency for non-critical state",
      "Automated CI/CD pipeline with GitHub Actions, ESLint, and Prettier",
      "API testing and validation using Postman for third-party service integration",
    ],
    github: "https://github.com/navyarayidi0509/Foodie-Go",
    githubBackend: null,
  },
];

export default function ProjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-16">
        <h1 className="text-5xl font-bold text-white">
          Selected <span className="text-sky-400">Projects</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-2xl">
          Production-grade full-stack and mobile applications built with
          scalability, performance, and secure architecture in mind.
        </p>
      </div>

      <div className="space-y-12">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group border border-gray-800 bg-neutral-900/40 backdrop-blur-md rounded-xl p-8 hover:border-sky-400/40 transition duration-300"
          >
            {/* Title */}
            <h2 className="text-2xl font-semibold text-white">
              {project.title}
            </h2>

            {/* Tagline */}
            <p className="text-sky-400 text-sm mt-1">{project.tagline}</p>

            {/* Description */}
            <p className="mt-5 text-gray-300 leading-relaxed">
              {project.description}
            </p>

            {/* Features */}
            <ul className="mt-5 space-y-2 text-gray-400 text-sm">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-sky-400">▹</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 border border-gray-700 rounded-full text-gray-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* GitHub Links */}
            <div className="flex gap-4 mt-6">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:underline text-sm"
              >
                Frontend →
              </a>
              {project.githubBackend && (
                <a
                  href={project.githubBackend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:underline text-sm"
                >
                  Backend →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}