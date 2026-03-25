import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "AI Writing", href: "#ai-writing" },
  { label: "AI Images", href: "#ai-images" },
  { label: "Content Creation", href: "#content-creation" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg" : "bg-transparent"
      }`}
      style={{ height: "68px" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
          onClick={() => handleNav("#home")}
        >
          <div className="w-8 h-8 rounded-lg btn-gradient flex items-center justify-center neon-glow-cyan">
            <Zap className="w-4 h-4 text-background" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            <span className="gradient-text-cyan-purple">Creators</span>
            <span className="text-foreground">Hub</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.href}
              data-ocid="nav.link"
              onClick={() => handleNav(link.href)}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/30"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            className="btn-gradient text-background font-semibold rounded-full px-5 text-sm"
            data-ocid="nav.primary_button"
            onClick={() => handleNav("#gallery")}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          data-ocid="nav.toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden glass border-t border-border px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.href}
              data-ocid="nav.link"
              onClick={() => handleNav(link.href)}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/30 text-left"
            >
              {link.label}
            </button>
          ))}
          <Button
            className="btn-gradient text-background font-semibold rounded-full mt-2"
            data-ocid="nav.primary_button"
            onClick={() => handleNav("#gallery")}
          >
            Get Started
          </Button>
        </div>
      )}
    </header>
  );
}
