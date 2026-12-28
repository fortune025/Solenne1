"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

export type NavMenuItem = { label: string; href: string };

/** A frosted menu. It opens on hover with a mouse, and on press with touch or a keyboard. */
export function NavMenu({
  label,
  items,
  active,
  align = "left",
}: {
  label: string;
  items: NavMenuItem[];
  active: boolean;
  align?: "left" | "right";
}) {
  const id = useId();
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const pointer = useRef("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [open]);

  return (
    <div
      className="relative"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onPointerDown={(event) => {
          pointer.current = event.pointerType;
        }}
        onClick={(event) => {
          // Hover has already opened it for a mouse, so a click shouldn't close it.
          const byMouse = event.detail > 0 && pointer.current === "mouse";
          setOpen(byMouse || !open);
        }}
        className={`-mx-4 flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] decoration-1 underline-offset-8 ${
          open ? "glass text-paper" : active ? "underline" : ""
        }`}
      >
        {label}
      </button>
      {/* The top padding keeps the pointer inside while it crosses the gap. */}
      <div
        id={id}
        className={`absolute top-full pt-1.5 transition-[opacity,translate,visibility] duration-300 ${
          align === "right" ? "-right-4" : "-left-4"
        } ${open ? "" : "invisible -translate-y-1 opacity-0"}`}
      >
        <ul className="glass w-max max-w-80 rounded-2xl py-2.5 text-paper">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block px-4 py-2.5 text-[0.9375rem] leading-snug underline-offset-4 hover:underline focus-visible:-outline-offset-2 aria-[current=page]:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
