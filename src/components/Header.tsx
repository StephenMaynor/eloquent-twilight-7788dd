import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "History", href: "/about#history" },
      { label: "Purpose & Mission", href: "/about#mission" },
      { label: "Message from the President", href: "/about#president" },
      { label: "By-Laws", href: "/about#bylaws" },
    ],
  },
  { label: "Board Members", href: "/board" },
  { label: "Princess", href: "/princess" },
  { label: "Conference", href: "/conference" },
  { label: "Events", href: "/events" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Resources", href: "/resources" },
  { label: "Memorial", href: "/memorial" },
  { label: "Subscribe", href: "/subscribe" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="NCISCC Logo" className="h-14 w-auto" />
            <div className="hidden sm:block">
              <p className="font-heading font-bold text-foreground text-base leading-tight">
                North Carolina Indian
              </p>
              <p className="font-heading font-bold text-foreground text-base leading-tight">
                Senior Citizens Coalition
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={link.href}
                  className={`font-body text-base font-medium px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${
                    isActive(link.href)
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                  {link.children && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>
                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 w-60 bg-card border border-border rounded-xl shadow-elevated py-2 z-50">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className="block px-4 py-2.5 text-base font-body text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Button size="sm" asChild className="ml-3 rounded-lg text-base px-5">
              <Link to="/conference">Register 2026</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="xl:hidden py-4 border-t border-border max-h-[70vh] overflow-y-auto">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    to={link.href}
                    className={`font-body font-medium text-lg py-3 px-4 rounded-lg block transition-colors ${
                      isActive(link.href) ? "text-primary bg-primary/10" : "text-foreground hover:text-primary hover:bg-muted"
                    }`}
                    onClick={() => !link.children && setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-6 space-y-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className="block py-2 px-4 text-base text-muted-foreground hover:text-primary font-body rounded-lg"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button asChild className="w-full mt-3 text-lg py-5 rounded-lg">
                <Link to="/conference">Register 2026</Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
