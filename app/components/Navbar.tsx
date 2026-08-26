import Link from "next/link";

import React from "react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-20 bg-black/90 backdrop-blur ">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href={"/"}
          className="font-mono text-sm md:text-xl tracking-tight   text-white"
        >
          AutoMawere
        </Link>
        <nav className="hidden gap-8 text-sm text-white md:flex">
          <Link href={"#projects"} className="transition-colors hover:text-ink">
            Projects
          </Link>

          <Link href={"/about"} className="transition-colors hover:text-ink">
            About
          </Link>
          <Link href={"#contact"} className="transition-colors hover:text-ink">
            Contact
          </Link>
        </nav>
        <Link
          href={
            "https://wa.me/263779179996?text=Hello%20Miss%20Lyn's%20Kitchen,%20I%20would%20like%20to%20enquire%20about%20your%20catering%20services."
          }
          className="text-white text-sm"
        >
          +263 77 593 8320
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
