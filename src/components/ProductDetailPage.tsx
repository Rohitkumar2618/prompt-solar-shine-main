import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { LucideIcon } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

interface ProductSpec {
  labelKey: string;
  valueKey: string;
}

interface ProductVariant {
  nameKey: string;
  priceKey: string;
  featuresKeys: string[];
}

interface ProductDetailProps {
  icon: LucideIcon;
  labelKey: string;
  titleKey: string;
  descKey: string;
  longDescKey: string;
  specs: ProductSpec[];
  variants: ProductVariant[];
  benefitsKeys: string[];
  images?: string[];
}

const ImageGallery = ({ images }: { images: string[] }) => {
  const [active, setActive] = useState(0);

  if (!images.length) return null;

  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
      <div className="relative rounded-2xl overflow-hidden bg-muted aspect-[4/3]">
        <img
          src={images[active]}
          alt="Product"
          className="w-full h-full object-cover transition-all duration-500"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={() => setActive((p) => (p - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-background transition-colors shadow-lg"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => setActive((p) => (p + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-background transition-colors shadow-lg"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 mt-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-xl overflow-hidden border-2 transition-all duration-300 w-20 h-16 ${
                i === active ? "border-secondary ring-2 ring-secondary/30" : "border-border opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

const ProductDetailPage = ({
  icon: Icon,
  labelKey,
  titleKey,
  descKey,
  longDescKey,
  specs,
  variants,
  benefitsKeys,
  images = [],
}: ProductDetailProps) => {
  const { t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-foreground text-background section-padding pt-32 md:pt-36">
        <div className="container-max">
          <Link to="/products" className="inline-flex items-center gap-2 text-background/50 hover:text-background mb-6 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> {t("pd.back")}
          </Link>
          <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6"
          >
            <Icon className="w-8 h-8 text-secondary" />
          </motion.div>
          <motion.p initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4"
          >{t(labelKey)}</motion.p>
          <motion.h1 initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-5xl md:text-6xl font-bold max-w-xl"
          >{t(titleKey)}</motion.h1>
          <motion.p initial="hidden" animate="visible" custom={3} variants={fadeUp}
            className="text-background/50 mt-4 max-w-lg text-lg"
          >{t(descKey)}</motion.p>
        </div>
      </section>

      {/* Gallery + About */}
      <section className="container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="order-2 lg:order-1">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={0} variants={fadeUp}
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
            >{t("pd.overview")}</motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={1} variants={fadeUp}
              className="text-muted-foreground leading-relaxed text-lg"
            >{t(longDescKey)}</motion.p>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={2} variants={fadeUp} className="mt-8 space-y-3"
            >
              {benefitsKeys.map((key) => (
                <div key={key} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-secondary/10 flex items-center justify-center mt-0.5 shrink-0">
                    <Check className="w-3 h-3 text-secondary" />
                  </div>
                  <span className="text-foreground text-sm">{t(key)}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            {images.length > 0 && <ImageGallery images={images} />}

            {/* Specs */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={1} variants={fadeUp}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">{t("pd.specs")}</h3>
              <div className="space-y-4">
                {specs.map((spec) => (
                  <div key={spec.labelKey} className="flex justify-between items-center border-b border-border pb-3">
                    <span className="text-muted-foreground text-sm">{t(spec.labelKey)}</span>
                    <span className="text-foreground font-semibold text-sm">{t(spec.valueKey)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-muted section-padding">
        <div className="container-max">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }}
            custom={0} variants={fadeUp}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >{t("pd.pricing")}</motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }}
            custom={1} variants={fadeUp}
            className="text-muted-foreground mb-12 max-w-lg"
          >{t("pd.pricing_desc")}</motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {variants.map((v, i) => (
              <motion.div key={v.nameKey} initial="hidden" whileInView="visible" viewport={{ once: true }}
                custom={i} variants={fadeUp}
                className="bg-background rounded-2xl p-8 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                <h3 className="text-lg font-bold text-foreground mb-1">{t(v.nameKey)}</h3>
                <p className="text-3xl font-bold text-secondary mb-6">{t(v.priceKey)}</p>
                <div className="space-y-3">
                  {v.featuresKeys.map((fk) => (
                    <div key={fk} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground text-sm">{t(fk)}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="mt-8 w-full inline-flex items-center justify-center gap-2 btn-primary">
                  {t("pd.enquire")} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-max section-padding text-center">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }}
          custom={0} variants={fadeUp}
          className="text-3xl md:text-4xl font-bold text-foreground mb-4"
        >{t("pd.cta_title")}</motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }}
          custom={1} variants={fadeUp}
          className="text-muted-foreground mb-8 max-w-md mx-auto"
        >{t("pd.cta_desc")}</motion.p>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} variants={fadeUp}>
          <Link to="/contact" className="inline-flex items-center gap-2 btn-primary text-base">
            {t("nav.get_quote")} <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
};

export default ProductDetailPage;
