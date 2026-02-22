import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const blogPosts = [
  {
    slug: "pm-surya-ghar-yojana-maharashtra-2024",
    title: "PM Surya Ghar Yojana: Complete Guide for Maharashtra Homeowners",
    titleMr: "PM सूर्य घर योजना: महाराष्ट्रातील घरमालकांसाठी संपूर्ण मार्गदर्शक",
    excerpt: "Everything you need to know about the government's free solar electricity scheme — eligibility, subsidy amounts, application process, and how Prompt Solar can handle the paperwork for you.",
    excerptMr: "सरकारच्या मोफत सोलर वीज योजनेबद्दल तुम्हाला जे काही जाणून घ्यायचे आहे — पात्रता, अनुदान रक्कम, अर्ज प्रक्रिया आणि प्रॉम्प्ट सोलर तुमच्यासाठी कागदपत्रे कशी हाताळू शकतात.",
    category: "Government Subsidies",
    categoryMr: "सरकारी अनुदान",
    date: "15 Jan 2026",
    readTime: "8 min read",
    readTimeMr: "८ मिनिटे वाचन",
    featured: true,
  },
  {
    slug: "solar-panel-maintenance-rural-maharashtra",
    title: "Solar Panel Maintenance: Tackling Dust in Rural Maharashtra",
    titleMr: "सोलर पॅनल देखभाल: ग्रामीण महाराष्ट्रात धूळ व्यवस्थापन",
    excerpt: "Living in a dusty environment? Here's how to keep your solar panels performing at peak efficiency with simple cleaning routines and anti-soiling coatings.",
    excerptMr: "धुळीच्या वातावरणात राहता? सोप्या सफाई पद्धती आणि अँटी-सॉइलिंग कोटिंगसह तुमचे सोलर पॅनल कमाल कार्यक्षमतेवर कसे ठेवायचे ते जाणून घ्या.",
    category: "Maintenance Tips",
    categoryMr: "देखभाल टिप्स",
    date: "28 Dec 2025",
    readTime: "5 min read",
    readTimeMr: "५ मिनिटे वाचन",
    featured: true,
  },
  {
    slug: "rooftop-solar-vs-ground-mount",
    title: "Rooftop Solar vs Ground Mount: Which Is Right for Your Property?",
    titleMr: "रूफटॉप सोलर विरुद्ध ग्राउंड माउंट: तुमच्या मालमत्तेसाठी कोणते योग्य?",
    excerpt: "Comparing the pros, cons, and costs of rooftop and ground-mounted solar systems for homes and farms in Pune district.",
    excerptMr: "पुणे जिल्ह्यातील घरे आणि शेतांसाठी रूफटॉप आणि ग्राउंड-माउंटेड सोलर सिस्टमचे फायदे, तोटे आणि खर्चाची तुलना.",
    category: "Solar Basics",
    categoryMr: "सोलर मूलभूत",
    date: "10 Dec 2025",
    readTime: "6 min read",
    readTimeMr: "६ मिनिटे वाचन",
    featured: false,
  },
  {
    slug: "net-metering-msedcl-guide",
    title: "Net Metering with MSEDCL: How to Earn from Your Solar System",
    titleMr: "MSEDCL सह नेट मीटरिंग: तुमच्या सोलर सिस्टममधून कसे कमवायचे",
    excerpt: "A step-by-step guide to applying for net metering in Maharashtra, understanding billing cycles, and maximizing your credits with MSEDCL.",
    excerptMr: "महाराष्ट्रात नेट मीटरिंगसाठी अर्ज करण्यासाठी, बिलिंग सायकल समजून घेण्यासाठी आणि MSEDCL सह तुमचे क्रेडिट्स जास्तीत जास्त करण्यासाठी चरणबद्ध मार्गदर्शक.",
    category: "Government Subsidies",
    categoryMr: "सरकारी अनुदान",
    date: "22 Nov 2025",
    readTime: "7 min read",
    readTimeMr: "७ मिनिटे वाचन",
    featured: false,
  },
  {
    slug: "best-inverters-maharashtra-homes",
    title: "Top 5 Solar Inverters for Maharashtra Homes in 2026",
    titleMr: "२०२६ मध्ये महाराष्ट्रातील घरांसाठी शीर्ष ५ सोलर इन्व्हर्टर",
    excerpt: "We compare the best on-grid and hybrid inverters suited for the Maharashtra climate — from Growatt to Havells — with real performance data from our installations.",
    excerptMr: "महाराष्ट्राच्या हवामानासाठी योग्य सर्वोत्तम ऑन-ग्रिड आणि हायब्रिड इन्व्हर्टरची तुलना — Growatt ते Havells — आमच्या इन्स्टॉलेशनमधील वास्तविक कार्यक्षमता डेटासह.",
    category: "Product Reviews",
    categoryMr: "उत्पादन पुनरावलोकने",
    date: "05 Nov 2025",
    readTime: "9 min read",
    readTimeMr: "९ मिनिटे वाचन",
    featured: false,
  },
  {
    slug: "housing-society-solar-benefits",
    title: "Why Every Housing Society in Pune Should Go Solar in 2026",
    titleMr: "२०२६ मध्ये पुण्यातील प्रत्येक गृहनिर्माण संस्थेने सोलर का लावावे",
    excerpt: "How group net metering, shared costs, and rising electricity tariffs make housing society solar installations a no-brainer in Maharashtra.",
    excerptMr: "ग्रुप नेट मीटरिंग, सामायिक खर्च आणि वाढत्या वीज दरांमुळे महाराष्ट्रात गृहनिर्माण संस्थांचे सोलर इन्स्टॉलेशन कसे निर्विवाद बनते.",
    category: "Solar for Societies",
    categoryMr: "सोसायट्यांसाठी सोलर",
    date: "18 Oct 2025",
    readTime: "6 min read",
    readTimeMr: "६ मिनिटे वाचन",
    featured: false,
  },
  {
    slug: "solar-battery-storage-guide",
    title: "Do You Need a Battery with Your Solar System? A Practical Guide",
    titleMr: "तुमच्या सोलर सिस्टमसोबत बॅटरी आवश्यक आहे का? एक व्यावहारिक मार्गदर्शक",
    excerpt: "When battery storage makes financial sense, the best lithium-ion options available in India, and how to size your system for power backup during outages.",
    excerptMr: "बॅटरी स्टोरेज आर्थिकदृष्ट्या कधी फायदेशीर ठरते, भारतात उपलब्ध सर्वोत्तम लिथियम-आयन पर्याय आणि वीज खंडित होताना बॅकअपसाठी तुमची सिस्टम कशी ठरवायची.",
    category: "Solar Basics",
    categoryMr: "सोलर मूलभूत",
    date: "01 Oct 2025",
    readTime: "7 min read",
    readTimeMr: "७ मिनिटे वाचन",
    featured: false,
  },
  {
    slug: "bldc-fans-energy-savings",
    title: "BLDC Fans: Save Up to 65% on Your Fan Electricity Bill",
    titleMr: "BLDC पंखे: तुमच्या पंख्याच्या वीज बिलावर ६५% पर्यंत बचत करा",
    excerpt: "Smart BLDC fans are revolutionizing home energy efficiency. Here's how upgrading your ceiling fans can complement your solar investment.",
    excerptMr: "स्मार्ट BLDC पंखे घरगुती ऊर्जा कार्यक्षमतेत क्रांती आणत आहेत. तुमचे सीलिंग फॅन अपग्रेड केल्याने तुमच्या सोलर गुंतवणूकीला कसा पूरक ठरतो ते जाणून घ्या.",
    category: "Energy Efficiency",
    categoryMr: "ऊर्जा कार्यक्षमता",
    date: "15 Sep 2025",
    readTime: "4 min read",
    readTimeMr: "४ मिनिटे वाचन",
    featured: false,
  },
];

const featuredPosts = blogPosts.filter((p) => p.featured);
const regularPosts = blogPosts.filter((p) => !p.featured);

const Blog = () => {
  const { t, lang } = useLanguage();

  const categories = [...new Set(blogPosts.map((p) => lang === "mr" ? p.categoryMr : p.category))];

  return (
    <Layout>
      <section className="relative overflow-hidden bg-foreground text-background section-padding pt-32 md:pt-36">
        <div className="container-max">
          <motion.p initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4"
          >{t("blog.label")}</motion.p>
          <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="text-5xl md:text-6xl font-bold max-w-xl"
          >{t("blog.title")}</motion.h1>
          <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-background/50 mt-4 max-w-lg text-lg"
          >{t("blog.desc")}</motion.p>
        </div>
      </section>

      <section className="container-max px-4 sm:px-6 lg:px-8 pt-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => (
            <span key={cat} className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold bg-muted text-muted-foreground">
              <Tag className="w-3 h-3" />
              {cat}
            </span>
          ))}
        </motion.div>
      </section>

      <section className="container-max px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid md:grid-cols-2 gap-6">
          {featuredPosts.map((post, i) => (
            <motion.article key={post.slug} initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={i} variants={fadeUp}
              className="group glass rounded-3xl p-8 md:p-10 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-semibold text-secondary bg-secondary/10 rounded-full px-3 py-1 mb-5">
                  {lang === "mr" ? post.categoryMr : post.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight group-hover:text-secondary transition-colors">
                  {lang === "mr" ? post.titleMr : post.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {lang === "mr" ? post.excerptMr : post.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {lang === "mr" ? post.readTimeMr : post.readTime}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground group-hover:text-secondary transition-colors">
                  {t("blog.read")} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="container-max section-padding">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }}
          custom={0} variants={fadeUp}
          className="text-3xl font-bold text-foreground mb-10"
        >{t("blog.all_articles")}</motion.h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularPosts.map((post, i) => (
            <motion.article key={post.slug} initial="hidden" whileInView="visible" viewport={{ once: true }}
              custom={i} variants={fadeUp}
              className="group glass rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-semibold text-secondary bg-secondary/10 rounded-full px-3 py-1 mb-4">
                  {lang === "mr" ? post.categoryMr : post.category}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-3 leading-snug group-hover:text-secondary transition-colors">
                  {lang === "mr" ? post.titleMr : post.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-3">
                  {lang === "mr" ? post.excerptMr : post.excerpt}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {lang === "mr" ? post.readTimeMr : post.readTime}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-foreground text-background">
        <div className="container-max section-padding text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
            custom={0} variants={fadeUp} className="max-w-2xl mx-auto space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold">{t("blog.cta_title")}</h2>
            <p className="text-background/50 text-lg">{t("blog.cta_desc")}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 btn-accent text-base">
              {t("blog.ask")} <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
