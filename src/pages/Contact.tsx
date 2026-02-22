import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const faqKeys = [
  { qKey: "faq.q1", aKey: "faq.a1" },
  { qKey: "faq.q2", aKey: "faq.a2" },
  { qKey: "faq.q3", aKey: "faq.a3" },
  { qKey: "faq.q4", aKey: "faq.a4" },
  { qKey: "faq.q5", aKey: "faq.a5" },
];

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", phone: "", monthlyBill: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast({ title: t("contact.fill_required"), variant: "destructive" });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast({ title: t("contact.thank_you"), description: t("contact.thank_desc") });
      setForm({ name: "", email: "", phone: "", monthlyBill: "", message: "" });
      setSubmitting(false);
    }, 1000);
  };

  return (
    <Layout>
      <section className="relative overflow-hidden bg-foreground text-background section-padding pt-32 md:pt-36">
        <div className="container-max">
          <motion.p initial="hidden" animate="visible" custom={0} variants={fadeUp}
            className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4"
          >{t("contact.label")}</motion.p>
          <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp}
            className="text-5xl md:text-6xl font-bold max-w-xl"
          >{t("contact.title")}</motion.h1>
          <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp}
            className="text-background/50 mt-4 max-w-lg text-lg"
          >{t("contact.desc")}</motion.p>
        </div>
      </section>

      <section className="container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp}>
            <h2 className="text-2xl font-bold text-foreground mb-8">{t("contact.form_title")}</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { labelKey: "contact.name", field: "name" as const, type: "text", placeholder: "Your full name", required: true, maxLength: 100 },
                { labelKey: "contact.email", field: "email" as const, type: "email", placeholder: "your@email.com", required: false, maxLength: 255 },
                { labelKey: "contact.phone", field: "phone" as const, type: "tel", placeholder: "+91 98765 43210", required: true, maxLength: 15 },
                { labelKey: "contact.monthly_bill", field: "monthlyBill" as const, type: "number", placeholder: "e.g. 2000", required: false, maxLength: 10 },
              ].map((input) => (
                <div key={input.field}>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t(input.labelKey)} {input.required && "*"}</label>
                  <input
                    type={input.type}
                    value={form[input.field]}
                    onChange={(e) => setForm({ ...form, [input.field]: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition text-sm"
                    placeholder={input.placeholder}
                    maxLength={input.maxLength}
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">{t("contact.message")}</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition resize-none text-sm"
                  rows={4}
                  placeholder="Tell us about your requirements..."
                  maxLength={1000}
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary inline-flex items-center gap-2 disabled:opacity-50">
                <Send className="w-4 h-4" />
                {submitting ? t("contact.sending") : t("contact.send")}
              </button>
            </form>

            <div className="mt-12 space-y-4">
              {[
                { icon: MapPin, text: "Manchar, Pune District, Maharashtra, India" },
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "info@promptsolar.in" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-muted-foreground">
                  <item.icon className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp}>
            <h2 className="text-2xl font-bold text-foreground mb-8">{t("contact.faq_title")}</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {faqKeys.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-2xl px-6 data-[state=open]:shadow-md transition-shadow">
                  <AccordionTrigger className="text-left font-semibold text-foreground text-sm hover:no-underline py-5">
                    {t(faq.qKey)}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                    {t(faq.aKey)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
