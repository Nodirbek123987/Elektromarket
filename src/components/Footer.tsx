import { Zap, Phone, MapPin, Clock, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LangContext";

const Footer = () => {
  const { t } = useLang();
  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/catalog", label: t("nav.catalog") },
    { to: "/about", label: t("nav.about") },
    { to: "/contacts", label: t("nav.contacts") },
  ];
  return (
    <footer className="border-t bg-section-alt">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold tracking-tight">ELEKTRO MARKET</span>
            </div>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {links.map((l) => (
                <Link key={l.to} to={l.to} className="hover:text-foreground transition-colors">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          <ul className="space-y-2 text-sm text-muted-foreground md:col-span-2 md:justify-self-end">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <a href="tel:+998977009890" className="hover:text-foreground transition-colors">+998 97 700 98 90</a>
            </li>
            <li className="flex items-center gap-2">
              <Send className="h-4 w-4 shrink-0" />
              <a href="https://t.me/Azim667" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Telegram</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" />
              {t("footer.address")}
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0" />
              {t("topbar.hours")}
            </li>
          </ul>
        </div>
        <div className="mt-8 pt-6 border-t text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Elektro Market. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
