"use client";

import { useBag } from "@/context/BagContext";
import Link from "next/link";
import { Badge } from "./ui/badge";

const SiteNav = () => {
    const { items } = useBag();
  return (
    <nav className="flex items-center gap-4 border-b border-zinc-200 px-8 py-4">
        <Link href="/" className="text-lg font-bold">Lord of the Fries</Link>
        <Badge className="ml-auto">{items.length}</Badge>
    </nav>
  )
}

export default SiteNav