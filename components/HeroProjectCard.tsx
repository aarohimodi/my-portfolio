import React from "react";
import Image from "next/image";
import { LucideIcon } from "lucide-react";
import {
  ShoppingCart,
  ExternalLink,
  CalendarSearchIcon,
  FilePenLine,
  Code2,
  Utensils,
} from "lucide-react";
import { techIcons } from "@/lib/techIcons";

interface HeroProjectCardProps {
  image: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tech: { title: string; image: string }[];
  liveUrl: string;
  githubUrl: string;
  badge?: string;
  textColor: string;
  bgColor: string;
}
function HeroProjectCard({
  image,
  title,
  description,
  icon: Icon,
  tech,
  liveUrl,
  githubUrl,
  badge,
  textColor,
  bgColor,
}: HeroProjectCardProps) {
  return (
    <div className="p-3 group rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative aspect-[16/10]  overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#D15D54] px-3 py-1 text-xs font-semibold text-white">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-3">
        <div className="flex justify-between items-center">
          <h3 className="text-black text-[16px] font-bold">{title}</h3>
          <div
            style={{
              backgroundColor: bgColor,
              color: textColor,
            }}
            className="rounded-lg w-10 h-10 flex justify-center items-center"
          >
            <Icon size={19} />
          </div>
        </div>
        <p className="text-[#6C7682] h-[90px] text-[14px] leading-6">
          {description}
        </p>
        <div className="mb-2 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item.title}
              className="rounded-md bg-[#F8F8F8] px-2.5 py-1 text-xs font-medium text-gray-600"
            >
              <img src={item.image} width={30} />
            </span>
          ))}
        </div>
        {/* <div className="flex flex-wrap gap-2 justify-between py-4">
          {tech.map((item) => (
            <div
              key={item.title}
              className=" relative bg-white flex justify-center items-center w-10 h-10 rounded-lg border border-[#E5E7EA] "
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-contain p-1"
              />{" "}
            </div>
          ))}
        </div> */}
        {/* Buttons */}
        <div className="flex gap-2 justify-between">
          <a
            style={{
              backgroundColor: bgColor,
              color: textColor,
            }}
            href={liveUrl}
            target="_blank"
            className={`flex gap-2 rounded-lg items-center justify-center  px-4 py-2.5 text-sm font-semibold  transition-all duration-300 hover:bg-[#D15D54] hover:text-white`}
          >
            Live Demo <ExternalLink size={16} />{" "}
          </a>
          <a
            href={githubUrl}
            target="_blank"
            className="flex gap-2 rounded-lg items-center justify-center border border-gray-200  px-4 py-2.5 text-sm font-semiboldtransition-all duration-300 hover:bg-black hover:text-white"
          >
            Github <Code2 size={16} />{" "}
          </a>
        </div>
      </div>
    </div>
  );
}

export default HeroProjectCard;
