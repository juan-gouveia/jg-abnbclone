"use client";

import { ArrowUpRight, UserRound } from "lucide-react";
import Link from "next/link";
import { type FocusEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";

const repositoryUrl = "https://github.com/juan-gouveia/jg-abnbclone";
const linkClassName = "flex items-center justify-between px-4 py-2.5 text-sm font-medium transition hover:bg-zinc-100 focus-visible:bg-zinc-100";

export const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isOpen) return;
    setIsOpen(false);
    trigger.current?.focus();
  };

  const handleBlur = (event: FocusEvent) => {
    if (event.relatedTarget && !container.current?.contains(event.relatedTarget)) setIsOpen(false);
  };

  return (
    <div ref={container} onKeyDown={handleKeyDown} onBlur={handleBlur} className="relative ml-auto shrink-0">
      <button ref={trigger} type="button" aria-label="User menu" aria-expanded={isOpen} aria-controls="user-menu" onClick={() => setIsOpen(!isOpen)} className="grid size-10 place-items-center rounded-full border border-zinc-300 text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-950">
        <UserRound className="size-5" aria-hidden="true" />
      </button>
      <div id="user-menu" hidden={!isOpen} className="absolute right-0 top-full z-20 mt-2 w-64 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-lg">
        <div className="border-b border-zinc-200 px-4 py-3">
          <p className="font-semibold">Guest</p>
          <p className="mt-0.5 text-sm text-zinc-600">Demo project, no account needed</p>
        </div>
        <nav aria-label="User" className="py-1">
          <Link href="/catalog" onClick={() => setIsOpen(false)} className={linkClassName}>All stays</Link>
          <Link href={repositoryUrl} target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)} className={linkClassName}>View code on GitHub<ArrowUpRight className="size-4 text-zinc-500" aria-hidden="true" /></Link>
        </nav>
      </div>
    </div>
  );
};
