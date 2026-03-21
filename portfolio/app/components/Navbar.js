"use client";

export default function Navbar() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-md z-50 px-6 md:px-16 py-4 flex justify-between items-center">
      
      <h1 className="font-bold text-lg">Ravi</h1>

      <div className="flex gap-6 text-sm">
        <button onClick={() => scrollToSection("about")}>About</button>
        <button onClick={() => scrollToSection("skills")}>Skills</button>
        <button onClick={() => scrollToSection("projects")}>Projects</button>
        <button onClick={() => scrollToSection("contact")}>Contact</button>
      </div>
      
    </nav>
  );
}