import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, ArrowRight, CheckCircle2, LayoutGrid, PieChart, Gauge, Hammer } from "lucide-react";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const HousingSocieties = () => {
  const { t } = useLanguage();

  const benefits = [
    "solar.benefit_common",
    "solar.benefit_shared",
    "solar.benefit_group",
    "solar.benefit_dashboard",
    "solar.benefit_society_maint",
  ];

  const features = [
    { icon: LayoutGrid, titleKey: "soc.feat1_title", descKey: "soc.feat1_desc" },
    { icon: PieChart, titleKey: "soc.feat2_title", descKey: "soc.feat2_desc" },
    { icon: Gauge, titleKey: "soc.feat3_title", descKey: "soc.feat3_desc" },
    { icon: Hammer, titleKey: "soc.feat4_title", descKey: "soc.feat4_desc" },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-foreground text-background section-padding pt-32 md:pt-36">
        <div className="container-max">
          <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
            <Users className="w-8 h-8 text-secondary" />
          </motion.div>
          <motion.p initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4"
          >{t("solar.society_sub")}</motion.p>
          <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="text-5xl md:text-6xl font-bold max-w-2xl"
          >{t("solar.society_title")}</motion.h1>
          <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-background/50 mt-4 max-w-lg text-lg"
          >{t("solar.society_desc")}</motion.p>
          <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp} className="mt-8">
            <Link to="/contact" className="inline-flex items-center gap-2 btn-accent text-sm">
              {t("solar.society_cta")} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-max section-padding">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}
          className="glass rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{t("soc.benefits_title")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div key={b} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="flex items-start gap-3 p-4 rounded-2xl bg-secondary/5">
                <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-foreground text-sm font-medium">{t(b)}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="bg-muted">
        <div className="container-max section-padding">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-foreground mb-10 text-center">{t("soc.features_title")}</motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, i) => (
              <motion.div key={feat.titleKey} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
                className="text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto">
                  <feat.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{t(feat.titleKey)}</h3>
                <p className="text-muted-foreground text-sm">{t(feat.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="container-max section-padding text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}
            className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">{t("soc.cta_title")}</h2>
            <p className="text-background/50 text-lg">{t("soc.cta_desc")}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 btn-accent text-base">
              {t("solar.society_cta")} <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default HousingSocieties;
