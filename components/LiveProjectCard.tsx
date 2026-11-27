import Image from "next/image";
import { ExternalLink } from "lucide-react";

interface LiveProjectCardProps {
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl: string;
}

function LiveProjectCard({
  title,
  description,
  image,
  tech,
  liveUrl,
}: LiveProjectCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Website Screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Live Badge */}
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-600 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          LIVE
        </span>
      </div>

      {/* Content */}
      <div className="px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>

          <span className="shrink-0 rounded-lg bg-[#F1F6E9] px-2.5 py-1 text-xs font-semibold text-[#78934F]">
            WordPress
          </span>
        </div>

        <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>

        {/* Tech Stack */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-md bg-[#F8F8F8] px-2.5 py-1 text-xs font-medium text-gray-600"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Live Button */}
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F1F6E9] px-4 py-2.5 text-sm font-semibold text-[#78934F] transition-all duration-300 hover:bg-[#78934F] hover:text-white"
        >
          View Live Website
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}

export default LiveProjectCard;
