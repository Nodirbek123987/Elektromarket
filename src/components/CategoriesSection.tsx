import { ArrowRight, Gauge, Cable, Plug, Wrench, Grid3X3, Package, ToggleRight, Flame } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LangContext";
import { useProducts } from "@/hooks/useProducts";
import { categoryPath } from "@/lib/slug";

const CategoriesSection = () => {
  const { t, lang } = useLang();
  const { data: products } = useProducts();

  const countOf = (cat: string) => (products ? products.filter((p) => p.category === cat).length : 0);
  const countLabel = (n: number) => {
    if (lang === "uz") return `${n} ${t("cat.count.many")}`;
    const m10 = n % 10, m100 = n % 100;
    const key = m10 === 1 && m100 !== 11 ? "one" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "few" : "many";
    return `${n} ${t(`cat.count.${key}`)}`;
  };

  const categories = [
    { icon: Gauge, label: t("cat.measuring"), key: "Измерительные приборы" },
    { icon: Plug, label: t("cat.insulated"), key: "Изолированные наконечники" },
    { icon: Wrench, label: t("cat.tools"), key: "Инструменты" },
    { icon: Cable, label: t("cat.cable"), key: "Кабельные наконечники" },
    { icon: Grid3X3, label: t("cat.terminals"), key: "Клеммы и шины" },
    { icon: Package, label: t("cat.mounting"), key: "Монтажные аксессуары" },
    { icon: ToggleRight, label: t("cat.lowvolt"), key: "Низковольтная продукция" },
    { icon: Flame, label: t("cat.heatshrink"), key: "Термоусадка и изоляция" },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{t("cat.title")}</h2>
          <Link to="/catalog" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:underline underline-offset-4">
            {t("cat.all")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={cat.key}
              to={categoryPath(cat.key)}
              className={`animate-fade-up stagger-${i + 1} group flex flex-col items-center gap-3 rounded-xl border bg-background p-6 text-center transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.97]`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <cat.icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium">{cat.label}</span>
              {products && <span className="text-xs text-muted-foreground -mt-1">{countLabel(countOf(cat.key))}</span>}
            </Link>
          ))}
        </div>
        <div className="sm:hidden mt-6 text-center">
          <Link to="/catalog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700">
            {t("cat.all")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
