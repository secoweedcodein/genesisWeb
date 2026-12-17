"use client";

import Image from "next/image";
import { StaggerGroup, StaggerItem } from "@/components/stagger-group";

export type LogoItem = {
  name: string;
  logo: string;
};

export function LogoGrid({ items }: { items: LogoItem[] }) {
  return (
    <StaggerGroup className="grid grid-cols-2 border-l border-t border-navy-950/10 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <StaggerItem key={item.name}>
          <div className="flex min-h-28 items-center justify-center border-b border-r border-navy-950/10 bg-white p-5 transition-all duration-300 hover:bg-paper sm:min-h-32 sm:p-7">
            <Image
              src={item.logo}
              alt={item.name}
              width={240}
              height={110}
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
              className="max-h-14 w-auto max-w-full object-contain opacity-90 transition-all duration-300 hover:scale-105 hover:opacity-100 sm:max-h-16"
            />
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
