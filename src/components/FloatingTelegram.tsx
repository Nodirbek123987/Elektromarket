import { Send } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const FloatingTelegram = () => {
  const { t } = useLang();
  return (
    <a
      href="https://t.me/Azim667"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("tg.label")}
      title={t("tg.label")}
      className="fixed bottom-5 right-4 z-50 flex h-14 items-center justify-center gap-2 rounded-full bg-[#0088cc] px-4 text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95 sm:right-6 sm:px-5"
    >
      <Send className="h-5 w-5" />
      <span className="hidden text-sm font-semibold md:inline">{t("tg.label")}</span>
    </a>
  );
};

export default FloatingTelegram;
