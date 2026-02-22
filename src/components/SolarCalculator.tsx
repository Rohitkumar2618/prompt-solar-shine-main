import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, IndianRupee, Sun, Leaf, Home, Building2, Users, Zap, TrendingUp, BatteryCharging } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const SolarCalculator = () => {
  const { t } = useLanguage();
  const [propertyType, setPropertyType] = useState<"residential" | "commercial" | "society">("residential");
  const [monthlyBill, setMonthlyBill] = useState(2000);
  const [roofArea, setRoofArea] = useState(300);

  const propertyTypes = [
    { id: "residential" as const, labelKey: "calc.home", icon: Home },
    { id: "commercial" as const, labelKey: "calc.business", icon: Building2 },
    { id: "society" as const, labelKey: "calc.society", icon: Users },
  ];

  const maxSystemFromRoof = Math.round((roofArea / 100) * 10) / 10;
  const systemFromBill = Math.max(1, Math.round((monthlyBill / 1200) * 10) / 10);
  const systemSizeKw = Math.min(systemFromBill, maxSystemFromRoof);
  
  const costPerKw = propertyType === "commercial" ? 50000 : 55000;
  const systemCost = Math.round(systemSizeKw * costPerKw);
  
  const subsidy = propertyType === "residential"
    ? (systemSizeKw <= 3 ? 78000 : systemSizeKw <= 10 ? 130000 : 130000)
    : 0;
  
  const netCost = Math.max(0, systemCost - subsidy);
  const annualBill = monthlyBill * 12;
  const savingsPercent = propertyType === "commercial" ? 0.8 : 0.85;
  const annualSavings = Math.round(annualBill * savingsPercent);
  const paybackYears = annualSavings > 0 ? Math.round((netCost / annualSavings) * 10) / 10 : 0;
  const co2Saved = Math.round(systemSizeKw * 1.5 * 10) / 10;
  const lifetimeSavings = Math.round(annualSavings * 25);
  const treesEquivalent = Math.round(co2Saved * 45);

  const maxBill = propertyType === "commercial" ? 100000 : propertyType === "society" ? 50000 : 25000;

  return (
    <section className="container-max section-padding">
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        custom={0} variants={fadeUp}
        className="max-w-2xl mb-12"
      >
        <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4">{t("calc.label")}</p>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
          {t("calc.title1")}
          <br />
          <span className="text-muted-foreground">{t("calc.title2")}</span>
        </h2>
      </motion.div>

      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        custom={1} variants={fadeUp}
        className="glass rounded-3xl p-8 md:p-12"
      >
        <div className="flex flex-wrap gap-3 mb-8">
          {propertyTypes.map((pt) => (
            <button
              key={pt.id}
              onClick={() => setPropertyType(pt.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                propertyType === pt.id
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <pt.icon className="w-4 h-4" />
              {t(pt.labelKey)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                {t("calc.monthly_bill")}
              </label>
              <div className="relative mb-2">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="number"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Math.max(0, Math.min(maxBill, Number(e.target.value))))}
                  className="w-full pl-12 pr-5 py-4 rounded-xl border border-border bg-background text-foreground text-lg font-semibold focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition"
                  placeholder="2000"
                  min={0}
                  max={maxBill}
                />
              </div>
              <input
                type="range"
                min={500}
                max={maxBill}
                step={500}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full accent-secondary"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>₹500</span>
                <span>₹{maxBill.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">
                {t("calc.roof_area")}
              </label>
              <input
                type="number"
                value={roofArea}
                onChange={(e) => setRoofArea(Math.max(100, Math.min(10000, Number(e.target.value))))}
                className="w-full px-5 py-4 rounded-xl border border-border bg-background text-foreground text-lg font-semibold focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition"
                placeholder="300"
                min={100}
                max={10000}
              />
              <input
                type="range"
                min={100}
                max={propertyType === "commercial" ? 5000 : 2000}
                step={50}
                value={roofArea}
                onChange={(e) => setRoofArea(Number(e.target.value))}
                className="w-full accent-secondary mt-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>100 sq ft</span>
                <span>{propertyType === "commercial" ? "5,000" : "2,000"} sq ft</span>
              </div>
            </div>

            {systemFromBill > maxSystemFromRoof && (
              <p className="text-xs text-destructive bg-destructive/10 rounded-lg px-4 py-2">
                {t("calc.roof_note")} {maxSystemFromRoof} {t("calc.roof_note2")}
              </p>
            )}
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Sun, labelKey: "calc.system_size", value: `${systemSizeKw} kW` },
                { icon: IndianRupee, labelKey: "calc.annual_savings", value: `₹${annualSavings.toLocaleString("en-IN")}` },
                { icon: Calculator, labelKey: "calc.payback", value: `~${paybackYears} yrs` },
                { icon: Leaf, labelKey: "calc.co2", value: `${co2Saved} tonnes` },
                { icon: TrendingUp, labelKey: "calc.lifetime", value: `₹${(lifetimeSavings / 100000).toFixed(1)}L` },
                { icon: BatteryCharging, labelKey: "calc.trees", value: `${treesEquivalent}/yr` },
              ].map((item) => (
                <div key={item.labelKey} className="bg-muted rounded-xl p-4">
                  <item.icon className="w-5 h-5 text-secondary mb-2" />
                  <p className="text-xs text-muted-foreground">{t(item.labelKey)}</p>
                  <p className="text-lg font-bold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-secondary/10 rounded-xl p-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("calc.system_cost")}</span>
                <span className="font-semibold text-foreground">₹{systemCost.toLocaleString("en-IN")}</span>
              </div>
              {subsidy > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-secondary">{t("calc.subsidy")}</span>
                  <span className="font-semibold text-secondary">- ₹{subsidy.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="border-t border-border pt-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{t("calc.you_pay")}</p>
                  <p className="text-xl font-bold text-foreground">₹{netCost.toLocaleString("en-IN")}</p>
                </div>
                <Link to="/contact" className="btn-accent text-xs px-5 py-2.5">
                  {t("calc.get_exact")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SolarCalculator;
