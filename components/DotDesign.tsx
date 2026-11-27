import React from "react";

function DotDesign({ color }: { color: string }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {Array.from({ length: 9 }).map((_, index) => (
        <span key={index} className={`w-1 h-1 rounded-full bg-[${color}]`} />
      ))}
    </div>
  );
}

export default DotDesign;
