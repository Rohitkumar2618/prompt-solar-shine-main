import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sun, Shield, Zap, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Layout from "@/components/Layout";
import SolarCalculator from "@/components/SolarCalculator";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImg from "@/assets/hero-solar.jpg";
import Maruees from "@/components/Maruees";


const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const stats = [
  { value: "500+", labelKey: "stats.installations" },
  { value: "10MW+", labelKey: "stats.capacity" },
  { value: "₹2Cr+", labelKey: "stats.savings" },
  { value: "50+", labelKey: "stats.cities" },
];

const featureKeys = [
  { icon: Sun, titleKey: "features.solar_title", descKey: "features.solar_desc" },
  { icon: Zap, titleKey: "features.inverter_title", descKey: "features.inverter_desc" },
  { icon: Shield, titleKey: "features.warranty_title", descKey: "features.warranty_desc" },
];

const reviews = [
  { name: "Rajesh Patil", location: "Manchar", text: "Prompt Solar installed a 5kW system on my roof. My electricity bill dropped to almost zero. Excellent service!", textMr: "प्रॉम्प्ट सोलरने माझ्या छतावर 5kW सिस्टम बसवली. माझे वीज बिल जवळजवळ शून्यावर आले. उत्कृष्ट सेवा!", rating: 5 },
  { name: "Sunita Jadhav", location: "Narayangaon", text: "Very professional team. They handled the subsidy paperwork for us. Highly recommend for anyone in Maharashtra.", textMr: "खूप व्यावसायिक संघ. त्यांनी आमच्यासाठी अनुदान कागदपत्रे हाताळली. महाराष्ट्रातील कोणालाही अत्यंत शिफारसयोग्य.", rating: 5 },
  { name: "Amit Shinde", location: "Junnar", text: "Great quality products and after-sales support. Our home is now powered by clean energy!", textMr: "उत्कृष्ट दर्जाची उत्पादने आणि विक्रीपश्चात सेवा. आमचे घर आता स्वच्छ ऊर्जेवर चालते!", rating: 5 },
  { name: "Priya Deshpande", location: "Pune", text: "The team was knowledgeable about government subsidies and helped us save significantly. Very satisfied!", textMr: "संघाला सरकारी अनुदानांबद्दल चांगले ज्ञान होते आणि त्यांनी आम्हाला मोठी बचत करण्यास मदत केली. खूप समाधानी!", rating: 5 },
];

const Index = () => {
  const [reviewIdx, setReviewIdx] = useState(0);
  const { t, lang } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Solar panels on rooftop" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/30 to-black/50" />
        </div>
        <div className="relative container-max section-padding w-full">
          <div className="max-w-3xl space-y-8">
            <motion.div
              initial="hidden" animate="visible" custom={0} variants={fadeUp}
              className="inline-flex items-center gap-2 glass-dark rounded-full px-5 py-2"
            >
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-white/80 text-xs font-medium tracking-widest uppercase">{t("hero.badge")}</span>
            </motion.div>
            <motion.h1
              initial="hidden" animate="visible" custom={1} variants={fadeUp}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight"
            >
              {t("hero.title1")}
              <br />
              {t("hero.title2")}
              <br />
              <span className="text-secondary">{t("hero.title3")}</span>
            </motion.h1>
            <motion.p
              initial="hidden" animate="visible" custom={2} variants={fadeUp}
              className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed"
            >
              {t("hero.desc")}
            </motion.p>
            <motion.div
              initial="hidden" animate="visible" custom={3} variants={fadeUp}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link to="/contact" className="inline-flex items-center gap-2 btn-pill bg-white text-foreground hover:bg-white/90 hover:scale-[1.02] text-base">
                {t("hero.free_quote")} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/products" className="inline-flex items-center gap-2 btn-pill border border-white/30 text-white hover:bg-white/10 text-base">
                {t("hero.explore")}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 rounded-full bg-white/60"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="border-b border-border">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((s, i) => (
              <motion.div
                key={s.labelKey}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                custom={i} variants={fadeUp}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">{s.value}</p>
                <p className="text-muted-foreground text-sm mt-2 tracking-wide uppercase">{t(s.labelKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-max section-padding">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          custom={0} variants={fadeUp}
          className="max-w-2xl mb-16"
        >
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4">{t("features.label")}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            {t("features.title1")}
            <br />
            <span className="text-muted-foreground">{t("features.title2")}</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {featureKeys.map((f, i) => (
            <motion.div
              key={f.titleKey}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={i} variants={fadeUp}
              className="group glass rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                <f.icon className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{t(f.titleKey)}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{t(f.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </section>

<Maruees />


      {/* Customer Reviews */}
      <section className="bg-foreground text-background">
        <div className="container-max section-padding">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            custom={0} variants={fadeUp}
            className="text-center mb-16"
          >
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4">{t("reviews.label")}</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              {t("reviews.title1")}
              <br />
              <span className="text-muted-foreground">{t("reviews.title2")}</span>
            </h2>
          </motion.div>

          <div className="relative max-w-2xl mx-auto">
            <motion.div
              key={`${reviewIdx}-${lang}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[reviewIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-background/80 leading-relaxed mb-8 font-light">
                "{lang === "mr" ? reviews[reviewIdx].textMr : reviews[reviewIdx].text}"
              </p>
              <p className="font-bold text-background text-lg">{reviews[reviewIdx].name}</p>
              <p className="text-secondary text-sm mt-1">{reviews[reviewIdx].location}</p>
            </motion.div>
            <div className="flex justify-center gap-3 mt-10">
              <button
                onClick={() => setReviewIdx((p) => (p === 0 ? reviews.length - 1 : p - 1))}
                className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center text-background/50 hover:text-secondary hover:border-secondary transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setReviewIdx((p) => (p === reviews.length - 1 ? 0 : p + 1))}
                className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center text-background/50 hover:text-secondary hover:border-secondary transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Solar Savings Calculator */}
      <SolarCalculator />

      {/* CTA */}
      <section className="container-max section-padding text-center">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          custom={0} variants={fadeUp}
          className="max-w-2xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            {t("cta.ready")}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t("cta.desc")}
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 btn-primary text-base">
            {t("cta.free_quote")} <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
};

export default Index;
