import React, { useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { projects } from "../data/projects";
import { Project } from "../types/Project";

export const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    Project["difficulty"] | "All"
  >("All");

  const filteredProjects = projects.filter((project) => {
    const matchesDifficulty =
      selectedDifficulty === "All" || project.difficulty === selectedDifficulty;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    return matchesDifficulty && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Project Ideas Hub</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search projects..."
          className="flex-1 p-2 border rounded-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="p-2 border rounded-md"
          value={selectedDifficulty}
          onChange={(e) =>
            setSelectedDifficulty(
              e.target.value as Project["difficulty"] | "All"
            )
          }
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};
