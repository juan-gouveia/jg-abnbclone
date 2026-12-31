import type { Metadata } from "next";
import Link from "next/link";
import { SiteLogo } from "@/components/site-logo";

export const metadata: Metadata = {
  title: "Page not found",
};

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-zinc-200"><div className="mx-auto max-w-7xl px-4 py-4 md:px-8"><SiteLogo /></div></header>
      <main className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="font-semibold text-rose-500">404</p>
        <h1 className="mt-2 text-3xl font-semibold">We can&apos;t find that page</h1>
        <p className="mt-3 text-zinc-600">The stay may no longer exist, or the address may be wrong.</p>
        <Link href="/catalog" className="mt-6 inline-block rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700">View all stays</Link>
      </main>
    </div>
  );
};

export default NotFound;
