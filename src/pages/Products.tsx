import { motion } from "framer-motion";
import { Sun, Battery, Zap, Shield, Droplets, ChefHat, Fan, Gauge, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const Products = () => {
  const { t } = useLanguage();

  const categories = [
    {
      titleKey: "products.energy",
      products: [
        { icon: Sun, nameKey: "products.solar", descKey: "products.solar_desc", link: "/products/solar-systems" },
        { icon: Zap, nameKey: "products.inverters", descKey: "products.inverters_desc", link: "/products/inverters" },
        { icon: Battery, nameKey: "products.batteries", descKey: "products.batteries_desc", link: "/products/batteries" },
        { icon: Gauge, nameKey: "products.ups", descKey: "products.ups_desc", link: "/products/ups" },
        { icon: Shield, nameKey: "products.stabilizers", descKey: "products.stabilizers_desc", link: "/products/stabilizers" },
      ],
    },
    {
      titleKey: "products.appliances",
      products: [
        { icon: Fan, nameKey: "products.fans", descKey: "products.fans_desc", link: "/products/fans" },
        { icon: Droplets, nameKey: "products.heaters", descKey: "products.heaters_desc", link: "/products/water-heaters" },
        { icon: ChefHat, nameKey: "products.chimneys", descKey: "products.chimneys_desc", link: "/products/chimneys" },
        { icon: Droplets, nameKey: "products.purifiers", descKey: "products.purifiers_desc", link: "/products/purifiers" },
      ],
    },
    {
      titleKey: "products.security",
      products: [
        { icon: Shield, nameKey: "products.protection", descKey: "products.protection_desc", link: "/products/home-protection" },
      ],
    },
  ];

  return (
    <Layout>
      <section className="relative overflow-hidden bg-foreground text-background section-padding pt-32 md:pt-36">
        <div className="container-max">
          <motion.p initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4"
          >{t("products.label")}</motion.p>
          <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="text-5xl md:text-6xl font-bold max-w-xl"
          >{t("products.title")}</motion.h1>
          <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-background/50 mt-4 max-w-lg text-lg"
          >{t("products.desc")}</motion.p>
        </div>
      </section>

      <section className="container-max section-padding space-y-20">
        {categories.map((cat) => (
          <div key={cat.titleKey}>
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={0} variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-foreground mb-10"
            >{t(cat.titleKey)}</motion.h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.products.map((p, pi) => (
                <Link key={p.nameKey} to={p.link}>
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
                    custom={pi} variants={fadeUp}
                    className="group glass rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 h-full"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center mb-5 group-hover:bg-secondary/20 transition-colors">
                      <p.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{t(p.nameKey)}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t(p.descKey)}</p>
                    <span className="inline-flex items-center gap-1 text-secondary text-sm font-semibold group-hover:gap-2 transition-all">
                      {t("pd.view_details")} <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
};

export default Products;
