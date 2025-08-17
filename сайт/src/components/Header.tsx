
'use client'
import { Fish, ShoppingCart, Lock, ClipboardList } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header({ cartCount }: { cartCount: number }) {
  const pathname = usePathname();
  const tab = (href: string) => pathname === href ? "bg-white" : "";
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <Fish className="w-7 h-7" />
        <h1 className="text-xl font-semibold">AquaFish — Магазин рибок</h1>
        <div className="ml-auto flex items-center gap-2">
          <Link className={`btn ${tab("/")}`} href="/">Магазин</Link>
          <Link className={`btn ${tab("/orders")}`} href="/orders">
            <ClipboardList className="inline w-4 h-4 mr-1" /> Замовлення
          </Link>
          <Link className={`btn ${tab("/cart")}`} href="/cart">
            <ShoppingCart className="inline w-4 h-4 mr-1" /> Кошик ({cartCount})
          </Link>
          <Link className={`btn ${tab("/admin")}`} href="/admin">
            <Lock className="inline w-4 h-4 mr-1" /> Адмін
          </Link>
        </div>
      </div>
    </header>
  )
}
