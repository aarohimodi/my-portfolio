import React from "react";

function DotPattern({ color }: { color: string }) {
  return (
    <div className="grid grid-cols-3 gap-2 py-1">
      {Array.from({ length: 9 }).map((_, index) => (
        <span key={index} className={`w-1 h-1 rounded-full ${color}`} />
      ))}
    </div>
  );
}

export default DotPattern;
