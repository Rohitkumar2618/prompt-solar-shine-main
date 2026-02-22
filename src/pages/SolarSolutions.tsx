import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, Building2, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const SolarSolutions = () => {
  const { t } = useLanguage();

  const solutions = [
    {
      icon: Home,
      titleKey: "solar.residential_title",
      subtitleKey: "solar.residential_sub",
      descKey: "solar.residential_desc",
      benefits: ["solar.benefit_1kw", "solar.benefit_subsidy", "solar.benefit_net", "solar.benefit_warranty", "solar.benefit_roi"],
      ctaKey: "solar.residential_cta",
    },
    {
      icon: Building2,
      titleKey: "solar.commercial_title",
      subtitleKey: "solar.commercial_sub",
      descKey: "solar.commercial_desc",
      benefits: ["solar.benefit_10kw", "solar.benefit_depreciation", "solar.benefit_custom", "solar.benefit_monitoring", "solar.benefit_maintenance"],
      ctaKey: "solar.commercial_cta",
    },
    {
      icon: Users,
      titleKey: "solar.society_title",
      subtitleKey: "solar.society_sub",
      descKey: "solar.society_desc",
      benefits: ["solar.benefit_common", "solar.benefit_shared", "solar.benefit_group", "solar.benefit_dashboard", "solar.benefit_society_maint"],
      ctaKey: "solar.society_cta",
    },
  ];

  return (
    <Layout>
      <section className="relative overflow-hidden bg-foreground text-background section-padding pt-32 md:pt-36">
        <div className="container-max">
          <motion.p initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4"
          >{t("solar.label")}</motion.p>
          <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="text-5xl md:text-6xl font-bold max-w-2xl"
          >
            {t("solar.title1")}<br />
            <span className="text-secondary">{t("solar.title2")}</span>
          </motion.h1>
          <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-background/50 mt-4 max-w-lg text-lg"
          >{t("solar.desc")}</motion.p>
        </div>
      </section>

      <section className="container-max section-padding space-y-12">
        {solutions.map((sol, idx) => (
          <motion.div key={sol.titleKey} initial="hidden" whileInView="visible" viewport={{ once: true }}
            custom={0} variants={fadeUp}
            className={`grid md:grid-cols-2 gap-10 items-center glass rounded-3xl p-8 md:p-12 ${
              idx % 2 === 1 ? "md:direction-rtl" : ""
            }`}
          >
            <div className={idx % 2 === 1 ? "md:order-2" : ""}>
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
                <sol.icon className="w-8 h-8 text-secondary" />
              </div>
              <p className="text-secondary font-semibold text-xs tracking-widest uppercase mb-2">{t(sol.subtitleKey)}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t(sol.titleKey)}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{t(sol.descKey)}</p>
              <Link to="/contact" className="inline-flex items-center gap-2 btn-accent text-sm">
                {t(sol.ctaKey)} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className={idx % 2 === 1 ? "md:order-1" : ""}>
              <ul className="space-y-4">
                {sol.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm font-medium">{t(b)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="bg-foreground text-background">
        <div className="container-max section-padding text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
            custom={0} variants={fadeUp} className="max-w-2xl mx-auto space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold">{t("solar.not_sure")}</h2>
            <p className="text-background/50 text-lg">{t("solar.not_sure_desc")}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 btn-accent text-base">
              {t("solar.free_consultation")} <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default SolarSolutions;
