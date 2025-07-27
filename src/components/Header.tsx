import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Header() {
  const router = useRouter();
  const isActive = (path: string) => router.pathname === path;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full duration-100 ${
        scrolled
          ? "bg-gray-50 text-smoky-black shadow"
          : "bg-transparent text-white"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center justify-between">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="px-4 py-2  hover:backdrop-blur-sm hover:bg-white/10 transition rounded font-bold"
        >
          Escursioni
        </Link>

        {/* Menu link */}
        <div className="flex justify-center w-full items-center space-x-6">
          <Link
            href="/"
            className={`px-4 hover:text-indigo-600 py-2  hover:backdrop-blur-sm hover:bg-white/10 transition rounded font-bold ${
              isActive("/") ? " bg-amet" : ""
            }`}
          >
            Home
          </Link>

          <Link
            href="/trails"
            className={`px-4 hover:text-indigo-600 py-2  hover:backdrop-blur-sm hover:bg-white/10 transition rounded font-bold ${
              isActive("/trails") ? " bg-amet" : ""
            }`}
          >
            Sentieri
          </Link>

          <Link
            href="/huts"
            className={`px-4 hover:text-indigo-600 py-2  hover:backdrop-blur-sm hover:bg-white/10 transition rounded font-bold ${
              isActive("/huts") ? " bg-amet" : ""
            }`}
          >
            Rifugi
          </Link>

          {/* Aggiungi qui altri link quando necessario */}
        </div>
      </nav>
    </header>
  );
}
