"use client";

import Image from "next/image";

export function ProfileCard() {
  return (
    <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl overflow-hidden shadow-lg">
      <Image
        src="/afro-athletic-woman-running-doing-exercise-outdoors.webp"
        alt="Athlete"
        width={300}
        height={300}
        className="w-full h-64 object-cover"
      />
    </div>
  );
}
