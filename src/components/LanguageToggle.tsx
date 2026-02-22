import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

const LanguageToggle = () => {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-0 rounded-full bg-foreground shadow-lg border border-foreground/20 overflow-hidden h-10 transition-all hover:shadow-xl hover:scale-105"
      aria-label="Toggle language"
    >
      <span
        className={`px-4 py-3 text-xs font-bold transition-all duration-300 ${
          lang === "en" ? "bg-secondary text-white" : "bg-transparent text-background/60"
        }`}
      >
        EN
      </span>
      <span
        className={`px-4 py-3 text-xs font-bold transition-all duration-300 ${
          lang === "mr" ? "bg-secondary text-white" : "bg-transparent text-background/60"
        }`}
      >
        मरा
      </span>
    </button>
  );
};

export default LanguageToggle;
