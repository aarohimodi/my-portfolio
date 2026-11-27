import React from "react";
interface ProjectCategoryHeaderProps {
  number: string;
  title: string;
  description: string;
}
function ProjectCategoryHeader({
  number,
  title,
  description,
}: ProjectCategoryHeaderProps) {
  return (
    <div className="flex items-start gap-4  py-15">
      <div className="px-3 py-2 rounded-lg bg-[#FEF1EF] text-[#D15D54] font-bold text-2xl">
        {number}
      </div>
      <div>
        <h2 className="text-2xl font-bold text-[var(--project-min-heading)]">
          {title}
        </h2>
        <p className="mt-1 text-[var(--project-para)]">{description}</p>
      </div>
    </div>
  );
}

export default ProjectCategoryHeader;
