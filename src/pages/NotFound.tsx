import { Link, useLocation } from "react-router-dom";
import { useSeo } from "@/hooks/useSeo";
import { useLang } from "@/contexts/LangContext";

const NotFound = () => {
  const location = useLocation();
  const { lang } = useLang();
  useSeo({ title: "Страница не найдена — Elektro-market", noindex: true, path: location.pathname });

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-4">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-bold">404</h1>
        <p className="mb-6 text-lg text-muted-foreground">
          {lang === "uz" ? "Sahifa topilmadi" : "Такой страницы нет"}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110">
            {lang === "uz" ? "Bosh sahifa" : "На главную"}
          </Link>
          <Link to="/catalog" className="rounded-lg border px-5 py-2.5 text-sm font-semibold hover:bg-secondary">
            {lang === "uz" ? "Katalog" : "В каталог"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
