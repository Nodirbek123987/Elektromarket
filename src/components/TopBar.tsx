import { Phone, Clock, ChevronDown } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const MAIN_PHONE = { href: "tel:+998977009890", label: "+998 97 700 98 90" };
const OTHER_PHONES = [
  { href: "tel:+998977494995", label: "+998 97 749 49 95" },
  { href: "tel:+998977677664", label: "+998 97 767 76 64" },
  { href: "tel:+998903212900", label: "+998 90 321 29 00" },
];

const TopBar = () => {
  const { t } = useLang();
  return (
    <div className="bg-topbar text-topbar-foreground">
      <div className="container flex items-center justify-between gap-4 py-2 text-sm">
        <div className="flex items-center gap-4">
          <a href={MAIN_PHONE.href} className="flex items-center gap-2 font-medium hover:text-primary transition-colors">
            <Phone className="h-3.5 w-3.5" />
            {MAIN_PHONE.label}
          </a>

          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 text-xs hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
              {t("topbar.more")}
              <ChevronDown className="h-3 w-3 transition-transform group-open:rotate-180" />
            </summary>
            <div className="absolute left-0 top-full z-[60] mt-2 min-w-[190px] space-y-1 rounded-lg border border-white/10 bg-topbar p-3 shadow-xl">
              {OTHER_PHONES.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-2 py-1 hover:text-primary transition-colors">
                  <Phone className="h-3.5 w-3.5" />
                  {p.label}
                </a>
              ))}
            </div>
          </details>
        </div>

        <span className="hidden sm:flex items-center gap-1.5 text-xs">
          <Clock className="h-3.5 w-3.5" />
          {t("topbar.hours")}
        </span>
      </div>
    </div>
  );
};

export default TopBar;
