"use client";
import React from "react";
import ProjectRow from "@/components/ProjectRow";
import Chip from "@/components/Chip";
import { PROJECTS, FILTERS } from "@/lib/contants";
import type { ProjectCategory } from "@/lib/types";

export default function Projects() {
  const [activeCategory, setActiveCategory] = React.useState<
    ProjectCategory | "all"
  >("all");

  const selectedProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section className="scroll-mt-24" id="work">
      <h2 className="text-2xl font-bold">Some of my work</h2>
      <p className="text-sm text-black/60 dark:text-white/60 mt-2">
        Filter by type, then click a project to see the details.
      </p>

      <div className="mt-5 flex flex-row flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <Chip
            key={filter.id}
            name={filter.name}
            active={activeCategory === filter.id}
            onClick={() => setActiveCategory(filter.id)}
          />
        ))}
      </div>

      <div className="mt-6 border-t border-black/15 dark:border-white/15">
        {selectedProjects.length === 0 ? (
          <p className="py-6 text-sm text-black/60 dark:text-white/60">
            No projects match that filter.
          </p>
        ) : (
          selectedProjects.map((project) => (
            <ProjectRow key={project.id} {...project} />
          ))
        )}
      </div>
    </section>
  );
}
