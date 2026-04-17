import { Menu, Sparkles } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const scrollToSection = (event, href) => {
    event.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFDFB] text-rose-900">
      <header className="sticky top-0 z-40 border-b border-rose-100/80 bg-[#FFFDFB]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" onClick={(event) => scrollToSection(event, "#home")} className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-rose-400" />
            <span className="font-serif text-xl tracking-wide text-rose-800">
              Miss Nailpolish
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => scrollToSection(event, link.href)}
                className="text-sm font-medium text-rose-700 transition hover:text-rose-500"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={(event) => scrollToSection(event, "#booking")}
              className="rounded-3xl bg-gradient-to-r from-rose-300 to-rose-400 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02]"
            >
              Book My Slot
            </a>
          </nav>

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-2xl border border-rose-100 bg-white/80 p-2 text-rose-700 shadow-sm md:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-rose-100 bg-[#FFFDFB] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => scrollToSection(event, link.href)}
                  className="text-sm font-medium text-rose-700 transition hover:text-rose-500"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={(event) => scrollToSection(event, "#booking")}
                className="rounded-3xl bg-gradient-to-r from-rose-300 to-rose-400 px-5 py-2 text-center text-sm font-semibold text-white shadow-sm"
              >
                Book My Slot
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl px-5 py-8 md:px-8 md:py-12">
        {children}
      </main>
    </div>
  );
}
