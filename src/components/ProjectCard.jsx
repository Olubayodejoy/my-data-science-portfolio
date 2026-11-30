import { Code, ExternalLink, BarChart3 } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col rounded-2xl border border-gray-200 overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300">

      <div className="bg-purple-50 aspect-video overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BarChart3 size={55} className="text-purple-600" />
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">

        <div className="flex justify-between items-center gap-2 mb-4">
          <span className="text-sm font-semibold text-purple-700">
            {project.category}
          </span>

          <span className="text-xs font-medium bg-green-50 text-green-700 px-3 py-1 rounded-full">
            {project.status}
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {project.title}
        </h3>

        <p className="text-sm font-medium text-purple-600 mb-3">
          {project.domain}
        </p>

        <p className="text-gray-600 leading-relaxed mb-5">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="text-xs bg-purple-50 text-purple-800 px-3 py-1 rounded-full"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-auto pt-5 border-t border-gray-100">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-purple-800 hover:bg-purple-900 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              <Code size={17} />
              View Repository
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-purple-800 text-purple-800 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-50 transition"
            >
              <ExternalLink size={17} />
              Live Demo
            </a>
          )}

        </div>
      </div>
    </article>
  );
}