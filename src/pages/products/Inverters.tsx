import { Zap } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import inv1 from "@/assets/products/inverter-1.jpg";
import inv2 from "@/assets/products/inverter-2.jpg";

const InvertersProduct = () => (
  <ProductDetailPage
    icon={Zap}
    labelKey="products.energy"
    titleKey="products.inverters"
    descKey="products.inverters_desc"
    longDescKey="pd.inv.long"
    images={[inv1, inv2]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.inv.spec_type_v" },
      { labelKey: "pd.spec.capacity", valueKey: "pd.inv.spec_cap_v" },
      { labelKey: "pd.spec.efficiency", valueKey: "pd.inv.spec_eff_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.inv.spec_war_v" },
      { labelKey: "pd.spec.brand", valueKey: "pd.inv.spec_brand_v" },
    ]}
    variants={[
      { nameKey: "pd.inv.v1", priceKey: "pd.inv.v1_price", featuresKeys: ["pd.inv.v1_f1","pd.inv.v1_f2","pd.inv.v1_f3"] },
      { nameKey: "pd.inv.v2", priceKey: "pd.inv.v2_price", featuresKeys: ["pd.inv.v2_f1","pd.inv.v2_f2","pd.inv.v2_f3"] },
      { nameKey: "pd.inv.v3", priceKey: "pd.inv.v3_price", featuresKeys: ["pd.inv.v3_f1","pd.inv.v3_f2","pd.inv.v3_f3"] },
    ]}
    benefitsKeys={["pd.inv.b1","pd.inv.b2","pd.inv.b3","pd.inv.b4"]}
  />
);
export default InvertersProduct;
