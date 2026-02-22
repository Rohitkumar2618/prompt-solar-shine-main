import { motion } from "framer-motion";
import { Target, Eye, Leaf, Users } from "lucide-react";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import aboutImg from "@/assets/about-solar.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const About = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Leaf, titleKey: "about.sustainability", descKey: "about.sustainability_desc" },
    { icon: Users, titleKey: "about.community", descKey: "about.community_desc" },
    { icon: Target, titleKey: "about.quality", descKey: "about.quality_desc" },
    { icon: Eye, titleKey: "about.transparency", descKey: "about.transparency_desc" },
  ];

  return (
    <Layout>
      <section className="relative overflow-hidden bg-foreground text-background section-padding pt-32 md:pt-36">
        <div className="container-max">
          <motion.p initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4"
          >{t("about.label")}</motion.p>
          <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="text-5xl md:text-6xl font-bold max-w-xl"
          >{t("about.title")}</motion.h1>
          <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-background/50 mt-4 max-w-lg text-lg"
          >{t("about.desc")}</motion.p>
        </div>
      </section>

      <section className="container-max section-padding">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <img src={aboutImg} alt="Solar installation" className="rounded-3xl w-full object-cover aspect-[4/5]" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp} className="space-y-6">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase">{t("about.mission_label")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              {t("about.mission_title1")}<br />
              <span className="text-muted-foreground">{t("about.mission_title2")}</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">{t("about.mission_p1")}</p>
            <p className="text-muted-foreground leading-relaxed">{t("about.mission_p2")}</p>
            <p className="text-muted-foreground leading-relaxed">{t("about.mission_p3")}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="container-max section-padding">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="max-w-xl mb-16">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4">{t("about.values_label")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t("about.values_title")}</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.titleKey} initial="hidden" whileInView="visible" viewport={{ once: true }}
                custom={i} variants={fadeUp} className="glass rounded-2xl p-8 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{t(v.titleKey)}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{t(v.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
