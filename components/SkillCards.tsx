import Image from "next/image";
import React from "react";
interface skillCardsProps {
  name: string;
  description: string;
  image: string;
}
function SkillCards({ name, description, image }: skillCardsProps) {
  return (
    <div className="rounded-lg bg-white flex flex-col items-center justify-center text-center p-4 py-6 mt-10">
      <div className="h-[70px] flex items-center justify-center">
        <div className="relative w-[70px] h-[70px]">
          <Image
            src={image}
            alt={name}
            width={50}
            height={50}
            className="object-cover mx-auto"
          />
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-xl mt-2">{name}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default SkillCards;
