import React from "react";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import Image from "next/image";
import {
  backendSkills,
  frontendSkills,
  databaseSkills,
  cmsSkills,
  toolsSkills,
} from "@/lib/skills";

import {
  Monitor,
  Server,
  Database,
  Puzzle,
  Wrench,
  Rocket,
  Target,
  Users,
} from "lucide-react";
import SkillCards from "./SkillCards";
import DotPattern from "./DotPattern";
import SkillTools from "./SkillTools";
function Technologies() {
  return (
    <section
      id="portfolio"
      className="py-20  bg-[var(--tech-bg)] opacity-[var(--tech-opacity)] inset-0"
    >
      <Container>
        <div className="relative pb-0">
          <div className="absolute right-3 top-4">
            <div className="flex gap-3 py-2">
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>{" "}
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
            </div>
            <div className="flex gap-3 py-2">
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>{" "}
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
            </div>
            <div className="flex gap-3 py-2">
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>{" "}
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
            </div>
            <div className="flex gap-3 py-2">
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>{" "}
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
              <div className="w-1 h-1 bg-[#D88B82] rounded-lg"></div>
            </div>
          </div>
          <div className="flex justify-center">
            <h5 className="text-center text-[20px] text-[#840500] bg-[#FEF8F8] rounded-xl inline-block font-semibold mx-auto px-4 py-1 mb-5">
              MY SKILLS
            </h5>
          </div>
          <h1 className="text-center font-bold text-3xl md:text-5xl  text-[var(--tech-heading-text)] ">
            Technologies | <span className="text-[#D15D54]">Work With</span>
          </h1>
          {/* <p className="w-2xl mx-auto text-center py-6  text-[var(--tech-para)]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
            doloremque laboriosam eveniet officiis molestiae. Ut, hic saepe odio
            perferendis quos fugit, vel iste mollitia dolorem cumque nesciunt,
            neque consectetur labore!
          </p> */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-20">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 lg:col-span-12  relative rounded-lg bg-[#FEF4F2] border border-[#F6E3E1] px-4 py-5 gap-3">
              <h3 className="px-4 py-2 flex gap-2 items-center rounded-lg bg-[#D9776B] text-white absolute top-0 left-7">
                <Monitor size={20} /> FRONTEND DEVELOPMENT
              </h3>
              <div className="absolute right-2 top-2">
                <DotPattern color="bg-[#E6B7B2]" />
              </div>
              {frontendSkills.map((skill) => (
                <SkillCards
                  key={skill.name}
                  name={skill.name}
                  description={skill.description}
                  image={skill.image}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 lg:col-span-6 relative rounded-lg bg-[#F8F9F1] border border-[#EEEFE1] px-4 py-5 gap-3">
              <h3 className="px-4 py-2 flex gap-2 items-center rounded-lg bg-[#97B264] text-white absolute top-0 left-7">
                <Server size={20} /> BACKEND DEVELOPMENT
              </h3>
              <div className="absolute right-2 top-2">
                <DotPattern color="bg-[#CAD6B3]" />
              </div>
              {backendSkills.map((skill) => (
                <SkillCards
                  key={skill.name}
                  name={skill.name}
                  description={skill.description}
                  image={skill.image}
                />
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 lg:col-span-6 relative rounded-lg bg-[#F9F4F9] border border-[#E7E0F0] px-4 py-5 gap-3">
              <h3 className="px-4 py-2 flex gap-2 items-center rounded-lg bg-[#A17CBB] text-white absolute top-0 left-7">
                <Database size={20} /> DATABASE
              </h3>
              <div className="absolute right-2 top-2">
                <DotPattern color="bg-[#BFA7DE]" />
              </div>
              {databaseSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="mt-10 rounded-lg bg-white text-left flex items-center gap-2 p-4 py-6 "
                >
                  <div className="flex-1 flex justify-center">
                    <div className="relative w-15 h-15">
                      <Image
                        src={skill.image}
                        alt={skill.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-xl">{skill.name}</h4>
                    <p>{skill.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies 2nd row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10">
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 lg:col-span-5 relative rounded-lg bg-[#FEF8F0] border border-[#FBEEDA] px-4 py-5 gap-3">
              <h3 className="px-4 py-2 flex gap-2 items-center rounded-lg bg-[#F4B851] text-white absolute top-0 left-7">
                <Puzzle size={20} /> CMS & PAGE BUILDERS
              </h3>
              <div className="absolute right-2 top-2">
                <DotPattern color="bg-[#FDE4C1]" />
              </div>

              {cmsSkills.map((skill) => (
                <SkillCards
                  key={skill.name}
                  name={skill.name}
                  image={skill.image}
                  description={skill.description}
                />
              ))}
            </div>
            <div className="grid  lg:col-span-7 relative rounded-lg bg-[#F7F9FC] border border-[#DCE6F4] px-4 py-5 gap-3">
              <h3 className="px-4 py-2 flex gap-2 items-center rounded-lg bg-[#6C9ACA] text-white absolute top-0 left-7">
                <Wrench size={20} /> TOOLS & OTHERS
              </h3>
              <div className="absolute right-2 top-2">
                <DotPattern color="bg-[#BED2EE]" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 lg:col-span-5 gap-2 mt-10">
                {toolsSkills.map((skill) => (
                  <SkillTools
                    key={skill.name}
                    name={skill.name}
                    image={skill.image}
                    description={skill.description}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Technologies;
