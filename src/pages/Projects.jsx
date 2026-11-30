import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

const categories = [
  "All",
  "Machine Learning",
  "Data Analytics",
  "Research",
];

export default function Projects() {
  const [selected, setSelected] = useState("All");

  const filteredProjects =
    selected === "All"
      ? projects
      : projects.filter(
          (project) => project.category === selected
        );

  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20">

      <p className="text-purple-700 font-semibold mb-3">
        MY WORK
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Projects
      </h1>

      <p className="text-gray-600 max-w-2xl mb-10">
        A collection of my work across machine learning,
        data analytics and independent research.
      </p>

      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelected(category)}
            className={`px-5 py-2 rounded-full transition ${
              selected === category
                ? "bg-purple-800 text-white"
                : "bg-purple-50 text-purple-800 hover:bg-purple-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

    </section>
  );
}