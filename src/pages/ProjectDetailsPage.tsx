import React from "react";
import { Project } from "../types/Project";
import { projects } from "../data/projects";
import { useParams } from "react-router-dom";

export const ProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">
          Project Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">{project.title}</h1>
          <span
            className={`
            px-3 py-1 rounded-full text-white text-sm font-medium
            ${project.difficulty === "Easy" ? "bg-difficulty-easy" : ""}
            ${project.difficulty === "Medium" ? "bg-difficulty-medium" : ""}
            ${project.difficulty === "Hard" ? "bg-difficulty-hard" : ""}
          `}
          >
            {project.difficulty}
          </span>
        </div>

        <div className="prose max-w-none mb-8">
          <p className="text-lg text-gray-600">{project.description}</p>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="bg-gray-100 px-3 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {project.imageUrl && (
          <div className="mb-8">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        )}

        <div className="flex gap-4">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View Demo
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-gray-100 hover:bg-gray-200"
            >
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
