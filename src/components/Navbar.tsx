import { Search, Phone, Menu, Zap, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { useLang } from "@/contexts/LangContext";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { lang, setLang, t } = useLang();
  const navigate = useNavigate();

  const navLinks = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.catalog"), href: "/catalog" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contacts"), href: "/contacts" },
  ];

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
    setMobileOpen(false);
  };

  const SearchBox = ({ className = "" }: { className?: string }) => (
    <form onSubmit={handleSearch} role="search" className={`relative w-full ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("nav.search")}
        aria-label={t("nav.search")}
        className="w-full rounded-lg border bg-secondary/50 py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </form>
  );

  return (
    <nav className="sticky top-0 z-50 bg-background border-b shadow-sm">
      <div className="container flex items-center justify-between gap-4 py-3">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Elektro Market">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <span className="text-lg font-extrabold tracking-tight">ELEKTRO</span>
            {/* тёмно-янтарный вместо ярко-жёлтого: контраст на белом ≥ 4.5:1 */}
            <span className="block text-[10px] font-bold tracking-[0.25em] text-amber-700">MARKET</span>
          </div>
        </Link>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <SearchBox />
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium rounded-md transition-colors hover:bg-secondary hover:text-foreground ${
                  isActive ? "text-foreground bg-secondary" : "text-muted-foreground"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Переключатель языка: видно оба языка, активный подсвечен */}
          <div role="group" aria-label="Language" className="flex items-center rounded-lg border p-0.5 text-xs font-semibold">
            {(["ru", "uz"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-md px-2.5 py-1.5 transition-colors ${
                  lang === l ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Вместо нерабочей «Корзины»: на сайте заказ оформляется заявкой, поэтому главное действие — звонок */}
          <a
            href="tel:+998977009890"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.97]"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">{t("nav.call")}</span>
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-secondary transition-colors"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t bg-background animate-fade-in">
          <div className="container py-3 space-y-1">
            <div className="mb-3">
              <SearchBox />
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium rounded-md hover:bg-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
