"use client";

import Hamburger from "hamburger-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useHeaderScroll } from "@/shared/hooks/use-header-scroll";

const MENU = ["Work", "About", "Services", "Ideas", "Careers", "Contact"];

export function Header() {
  const pathname = usePathname();
  const { hidden, atTop } = useHeaderScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition duration-300 has-focus-visible:translate-y-0 ${
        hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
      } ${atTop || menuOpen ? "bg-suit" : "bg-suit/85 backdrop-blur-sm"}`}
    >
      <div className="container flex h-20 items-center md:h-25 justify-between">
        <Link href="/ideas" onClick={() => setMenuOpen(false)}>
          <Image
            src="/logo.png"
            alt="Suitmedia"
            width={368}
            height={148}
            preload
            className="h-10 w-auto md:h-13.5"
          />
        </Link>

        <div className="-mr-2 md:hidden">
          <Hamburger
            toggled={menuOpen}
            toggle={setMenuOpen}
            size={24}
            label="Menu"
            aria-controls="main-menu"
          />
        </div>

        <nav
          id="main-menu"
          aria-label="Main"
          className={`${
            menuOpen ? "block" : "hidden"
          } absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-suit pb-4 md:static md:block md:bg-transparent md:pb-0`}
        >
          <ul className="container flex flex-col md:w-auto md:flex-row md:gap-7 md:text-xl">
            {MENU.map((label) => {
              const href = `/${label.toLowerCase()}`;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="inline-block border-b-4 border-transparent py-2 transition-colors hover:border-white/50 aria-[current=page]:border-white"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
