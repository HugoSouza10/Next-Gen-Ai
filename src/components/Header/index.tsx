"use client";
import Image from "next/image";
import { useState } from "react";
import { MenuDesktop } from "./MenuDesktop";
import { MobileMenu } from "./MobileMenu";
export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="flex items-center text-texto justify-between h-24">
      <div>
        <Image
          src="/images/logo.svg"
          alt="Nexus.js logo"
          width={0}
          height={0}
          className="w-20 md:w-40 md:h-14"
        />
      </div>
      <MobileMenu open={open} setOpen={setOpen} />

      {/* Desktop menu */}
      <MenuDesktop />
    </header>
  );
};
