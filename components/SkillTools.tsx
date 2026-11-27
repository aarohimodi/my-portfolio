import Image from "next/image";
import React from "react";
interface skillCardsProps {
  name: string;
  description: string;
  image: string;
}
function SkillTools({ name, description, image }: skillCardsProps) {
  return (
    <div className="rounded-lg bg-white text-left flex items-center gap-2 p-4 py-6 ">
      <div className="flex-1 flex justify-center">
        <div className="relative w-9 h-9">
          <Image src={image} alt={name} fill className="object-contain" />
        </div>
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-[13px]">{name}</h4>
        <p className="text-[12px]">{description}</p>
      </div>
    </div>
  );
}

export default SkillTools;
