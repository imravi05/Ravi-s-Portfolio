"use client";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Athlete Networking App",
      desc: "A LinkedIn-like platform for athletes to connect, share achievements, and get opportunities.",
      tech: ["Flutter", "Node.js", "PostgreSQL"],
      github: "#",
      live: "#",
      image: "https://via.placeholder.com/400x250",
    },
    {
      title: "Wine Shop Desktop App",
      desc: "Offline billing system with inventory management for retail store.",
      tech: ["Electron", "Node.js", "Prisma"],
      github: "#",
      live: "#",
      image: "https://via.placeholder.com/400x250",
    },
  ];

  return (
    <section id="projects" className="px-6 md:px-16 py-20">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg"
          >
            {/* Image */}
            <img src={project.image} alt={project.title} />

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold">{project.title}</h3>

              <p className="text-gray-400 mt-3">{project.desc}</p>

              {/* Tech */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 px-3 py-1 text-sm rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-6">
                <a
                  href={project.github}
                  className="bg-white text-black px-4 py-2 rounded-lg"
                >
                  GitHub
                </a>
                <a
                  href={project.live}
                  className="border px-4 py-2 rounded-lg"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}