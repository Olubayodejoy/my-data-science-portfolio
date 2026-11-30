import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Research() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20">

      <p className="text-purple-700 font-semibold mb-3">
        EXPLORATION & DISCOVERY
      </p>

      <h1 className="text-5xl font-bold mb-5">
        Research
      </h1>

      <p className="text-gray-600 max-w-3xl leading-relaxed">
        I am interested in exploring how machine learning,
        statistical methods and data-driven research can
        contribute to solving real-world challenges.
      </p>

      <h2 className="text-2xl font-bold mt-12 mb-5">
        Research Interests
      </h2>

      <div className="flex flex-wrap gap-3">
        {[
          "Applied Machine Learning",
          "Explainable AI",
          "Predictive Analytics",
          "Artificial Intelligence",
          "Data-Driven Decision Making",
        ].map((interest) => (
          <span
            key={interest}
            className="bg-purple-50 text-purple-800 rounded-full px-5 py-3"
          >
            {interest}
          </span>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-16 mb-8">
        Ongoing Research Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-7">
        {projects
          .filter((project) => project.category === "Research")
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>

    </section>
  );
}