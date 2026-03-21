export default function Skills() {
  const skills = {
    Frontend: ["Flutter"],
    Backend: ["Node.js", "Express"],
    Database: ["PostgreSQL", "Prisma"],
    "AI / ML": ["Python", "Reinforcement Learning", "Time Series"],
  };

  return (
    <section id="skills" className="px-6 md:px-16 py-20">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-xl font-semibold mb-4">{category}</h3>

            <div className="flex flex-wrap gap-3">
              {items.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-900 px-4 py-2 rounded-full text-sm hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}