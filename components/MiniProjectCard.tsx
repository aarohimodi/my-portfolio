import React from "react";
import Image from "next/image";
import { LucideIcon, ExternalLink, Code2 } from "lucide-react";

interface MiniProjectCardProps {
  image: string;
  title: string;
  liveUrl: string;
  border: string;
  bgColor: string;
  githubUrl: string;
}
function MiniProjectCard({
  image,
  title,
  border,
  liveUrl,
  bgColor,
  githubUrl,
}: MiniProjectCardProps) {
  return (
    <div
      className="p-3 group rounded-2xl border  shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
      style={{
        backgroundColor: bgColor,
        borderColor: border,
      }}
    >
      <a href={liveUrl}>
        <div className="relative aspect-[16/10]  overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </a>

      <div className="mt-3">
        <h3 className="text-black text-[15px] font-bold text-center">
          {title}
        </h3>
      </div>
      <div className="mt-3 flex gap-2 justify-between">
        <a
          href={liveUrl}
          target="_blank"
          className="flex gap-2 rounded-lg items-center justify-center border border-gray-200  px-4 py-2.5 text-sm font-semiboldtransition-all duration-300 hover:bg-black hover:text-white"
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
  );
}

export default MiniProjectCard;
