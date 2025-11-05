import React from "react";
import { Project } from "../types/Project";
import { motion } from "framer-motion";

type DifficultyBadgeProps = {
  difficulty: Project["difficulty"];
};

type ProjectCardProps = {
  project: Project;
};

const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({ difficulty }) => {
  const colors = {
    Easy: "bg-difficulty-easy",
    Medium: "bg-difficulty-medium",
    Hard: "bg-difficulty-hard",
  };

  return (
    <span
      className={`${colors[difficulty]} px-2 py-1 rounded-full text-white text-sm font-medium`}
    >
      {difficulty}
    </span>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold">{project.title}</h3>
        <DifficultyBadge difficulty={project.difficulty} />
      </div>

      <p className="text-gray-600 mb-4">{project.shortDescription}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span key={tag} className="bg-gray-100 px-2 py-1 rounded-md text-sm">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <a href={`/project/${project.id}`} className="btn btn-primary">
          View Details
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-gray-100 hover:bg-gray-200"
          >
            Demo
          </a>
        )}
        {project.sourceUrl && (
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-gray-100 hover:bg-gray-200"
          >
            Source
          </a>
        )}
      </div>
    </motion.div>
  );
};
