import { Code, Briefcase, X } from "lucide-react";
import logo from "../assets/Luwa-logo-cropped.png";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { icon: Code, href: "https://github.com/Marius-Diran", label: "GitHub" },
  {
    icon: Briefcase,
    href: "https://www.linkedin.com/in/marius-odediran-94795b235/",
    label: "LinkedIn",
  },
  { icon: X, href: "https://x.com/Marius_Odediran", label: "Twitter" },
];

const Footer = () => {
  return (
    <section className="mt-30 bg-[#101010]">
      <div className="container mx-auto text-center py-4">
        <div className="w-30 mx-auto mt-8">
          <img src={logo} alt="LUWA Logo" className="w-full object-cover" />
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-4">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="text-gray-600 hover:text-blue-500 mx-2"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="p-2 rounded-full text-white glass hover:bg-red-500/60 hover:text-red-400 transition-all"
            >
              <social.icon className="w-5 h-5 text-[#fa3f1e]" />
            </a>
          ))}
        </div>

        <p className="mt-4">&copy; 2026 LUWA. All rights reserved.</p>
      </div>
    </section>
  );
};

export default Footer;
