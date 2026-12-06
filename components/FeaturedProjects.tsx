"use client";
import Container from "./Container";
import React, { useState } from "react";
import SectionHeading from "./SectionHeading";
import ProjectCategoryHeader from "./ProjectCategoryHeader";
import { heroProjects, miniProjects, wordpressProjects } from "@/lib/projects";
import HeroProjectCard from "./HeroProjectCard";
import MiniProjectCard from "./MiniProjectCard";
import LiveProjectCard from "./LiveProjectCard";
import { Globe, Sparkles, Star } from "lucide-react";
function FeaturedProjects() {
  const [activeTab, setActiveTab] = useState("Hero Projects");
  const tabs = [
    {
      name: "Hero Projects",
      icon: Star,
    },
    {
      name: "Mini Projects",
      icon: Sparkles,
    },
    {
      name: "WordPress Projects",
      icon: Globe,
    },
  ];
  return (
    <section id="projects" className="py-25 relative bg-[var(--project-bg)] ">
      <div
        className="
     absolute inset-0
    bg-[url('/bg-image.jpg')]
    opacity-40
    pointer-events-none
    "
      />
      <div className="relative">
        <Container>
          <div className="flex justify-center">
            <h5 className="text-center text-[20px] text-[#840500] bg-[#FEF8F8] rounded-xl inline-block font-semibold mx-auto px-4 py-1 mb-5">
              MY WORK
            </h5>
          </div>
          <h1 className="text-center font-bold text-3xl md:text-5xl  ">
            Featured |{" "}
            <span className="text-[var(--project-highlight)]">Projects</span>
          </h1>

          <p className="w-[50%] text-center mx-auto mt-3 text-[var(--project-para)]">
            A collection of projects that showcase my skills, creativity and
            passion for building impactful digital experiences.
          </p>
          <div className="mx-auto mt-10 flex w-fit items-center gap-1 rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.name}
                  className={`flex  gap-2 rounded-lg px-5 py-2.5 text-[14px] md:text-sm font-semibold transition-all duration-300 ${
                    activeTab === tab.name
                      ? "bg-[#D15D54] text-white shadow-md"
                      : "text-[#586177] hover:bg-[#FEF4F2] hover:text-[#D15D54]"
                  }`}
                  onClick={() => setActiveTab(tab.name)}
                >
                  <Icon size={16} /> {tab.name}
                </button>
              );
            })}
          </div>

          {activeTab === "Hero Projects" && (
            <>
              <ProjectCategoryHeader
                number="01"
                title="Hero Projects"
                description="Full-stack projects built with modern technologies and real-world functionality."
              />
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-5">
                {heroProjects.map((item) => (
                  <HeroProjectCard
                    key={item.title}
                    title={item.title}
                    description={item.description}
                    githubUrl={item.githubUrl}
                    liveUrl={item.liveUrl}
                    image={item.image}
                    icon={item.icon}
                    tech={item.tech}
                    // badge={item.badge}
                    textColor={item.textColor}
                    bgColor={item.bgColor}
                  />
                ))}
              </div>
            </>
          )}
          {activeTab === "Mini Projects" && (
            <>
              <ProjectCategoryHeader
                number="02"
                title="Mini Projects"
                description="Small projects that helped me learn, experiment and sharpen my skills."
              />

              <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-5">
                {miniProjects.map((item) => (
                  <MiniProjectCard
                    key={item.title}
                    title={item.title}
                    liveUrl={item.liveUrl}
                    githubUrl={item.githubUrl}
                    image={item.image}
                    border={item.border}
                    bgColor={item.bgColor}
                  />
                ))}
              </div>
            </>
          )}
          {activeTab === "WordPress Projects" && (
            <>
              <ProjectCategoryHeader
                number="03"
                title="WordPress Projects"
                description="Professional WordPress websites built using Elementor and modern practices."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wordpressProjects.map((project) => (
                  <LiveProjectCard
                    key={project.title}
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    tech={project.tech}
                    liveUrl={project.liveUrl}
                  />
                ))}
              </div>
            </>
          )}
        </Container>
      </div>
    </section>
  );
}

export default FeaturedProjects;
