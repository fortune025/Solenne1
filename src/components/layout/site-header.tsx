"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NavMenu, type NavMenuItem } from "./nav-menu";
import { ButtonLink } from "@/components/ui/button-link";
import { Wordmark } from "@/components/ui/wordmark";
import { primaryNav, quoteHref, secondaryNav, site } from "@/config/site";

const linkClass =
  "py-3 text-[0.9375rem] decoration-1 underline-offset-8 hover:underline aria-[current=page]:underline";

/** Menu entries, keyed by the address of the navigation link they replace. */
export type NavMenus = Record<string, NavMenuItem[]>;

export function SiteHeader({ menus }: { menus: NavMenus }) {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const clear = overHero && !scrolled;
  const closeMenu = () => menu.current?.close();

  return (
    <header
      className={`sticky top-0 z-40 h-18 transition-colors ${
        clear ? "bg-transparent text-paper" : "bg-paper text-text"
      }`}
    >
      <div className="shell grid h-full grid-cols-[1fr_auto_1fr] items-center gap-4">
        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {primaryNav.map((item) => (
            <NavItem key={item.href} item={item} menu={menus[item.href]} pathname={pathname} />
          ))}
        </nav>
        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          className="justify-self-start py-3 pr-4 xl:hidden"
        >
          Menu
        </button>

        <Link href="/" aria-label={`${site.name} home`} className="py-3">
          <Wordmark />
        </Link>

        <div className="flex items-center justify-end gap-7">
          <nav aria-label="Company" className="hidden items-center gap-7 xl:flex">
            {secondaryNav.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                menu={menus[item.href]}
                pathname={pathname}
                align="right"
              />
            ))}
          </nav>
          <ButtonLink
            href={quoteHref}
            tone={clear ? "paper" : "ink"}
            className="max-xl:hidden"
          >
            Request a quote
          </ButtonLink>
          <Link href={quoteHref} className="py-3 pl-4 xl:hidden">
            Quote
          </Link>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink-deep text-paper"
      >
        <div className="flex min-h-full flex-col px-5 pb-8">
          <div className="flex h-18 items-center justify-between">
            <Wordmark />
            <button type="button" onClick={closeMenu} className="py-3 pl-4">
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-8">
            <ul>
              {[...primaryNav, ...secondaryNav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="block py-2.5 text-title aria-[current=page]:text-amber"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div onClick={closeMenu}>
            <ButtonLink href={quoteHref} tone="paper">
              Request a quote
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}

function NavItem({
  item,
  menu,
  pathname,
  align,
}: {
  item: NavMenuItem;
  menu?: NavMenuItem[];
  pathname: string;
  align?: "left" | "right";
}) {
  if (menu) {
    return (
      <NavMenu
        label={item.label}
        items={menu}
        active={menu.some(({ href }) => href === pathname)}
        align={align}
      />
    );
  }
  return (
    <Link
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      className={linkClass}
    >
      {item.label}
    </Link>
  );
}
