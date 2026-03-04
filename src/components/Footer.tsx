import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Princess", href: "/princess" },
  { label: "Conference", href: "/conference" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
  { label: "Memorial", href: "/memorial" },
];

const supportLinks = [
  { label: "Donate", href: "/donate" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Subscribe", href: "/subscribe" },
  { label: "FAQs", href: "/faqs" },
  { label: "Resources", href: "/resources" },
];

export const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="NCISCC Logo" className="h-14 w-auto invert brightness-200" />
            </div>
            <h3 className="font-heading font-bold text-lg mb-4">
              North Carolina Indian Senior Citizens Coalition
            </h3>
            <ul className="space-y-3 text-primary-foreground/70 font-body">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>2038 White Lake Dr<br />Elizabethtown, NC 28337-6534</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:9197514805" className="hover:text-accent transition-colors">(919) 751-4805</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@ncindian.org" className="hover:text-accent transition-colors">info@ncindian.org</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-5">Get Involved</h4>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-accent transition-colors font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-5">Connect</h4>
            <p className="text-primary-foreground/70 font-body mb-5">
              Follow us for updates on events, programs, and community news.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/NCISCC"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-11 h-11 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-primary-foreground/15">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/50 font-body text-sm">
              &copy; {new Date().getFullYear()} North Carolina Indian Senior Citizens Coalition. All Rights Reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-primary-foreground/50 font-body text-sm">
              <Link to="/terms" className="hover:text-accent transition-colors">Terms &amp; Conditions</Link>
              <span className="hidden md:inline text-primary-foreground/30">|</span>
              <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <span className="hidden md:inline text-primary-foreground/30">|</span>
              <Link to="/notices" className="hover:text-accent transition-colors">Accessibility &amp; Notices</Link>
            </div>
          </div>
          <p className="text-primary-foreground/40 font-body text-xs text-center mt-3">
            501(c)(3) Non-Profit Organization
          </p>
        </div>
      </div>
    </footer>
  );
};
