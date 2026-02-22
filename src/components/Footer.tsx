import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import logoFull from "@/assets/Prompt Logo(Dark) .png";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-max section-padding pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <img src={logoFull} alt="Prompt" className="h-10 " />
            <p className="text-background/50 text-sm leading-relaxed">
              {t("footer.desc")}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-widest uppercase mb-5">{t("footer.links")}</h4>
            <div className="space-y-3">
              {[
                { labelKey: "nav.home", to: "/" },
                { labelKey: "nav.products", to: "/products" },
                { labelKey: "nav.about", to: "/about" },
                { labelKey: "nav.contact", to: "/contact" },
              ].map((item) => (
                <Link
                  key={item.labelKey}
                  to={item.to}
                  className="block text-sm text-background/50 hover:text-secondary transition-colors"
                >
                  {t(item.labelKey)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-widest uppercase mb-5">{t("footer.contact")}</h4>
            <div className="space-y-3 text-sm text-background/50">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-secondary" />
                Manchar, Pune District, Maharashtra, India
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0 text-secondary" />
                +91 98765 43210
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-secondary" />
                info@promptsolar.in
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-widest uppercase mb-5">{t("footer.hours")}</h4>
            <div className="space-y-2 text-sm text-background/50">
              <p>{t("footer.mon_sat")}</p>
              <p>{t("footer.sunday")}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/30">
            {t("footer.rights")}
          </p>
          <Link
            to="/login"
            className="text-xs text-background/20 hover:text-secondary transition-colors"
          >
            {t("footer.admin")}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
