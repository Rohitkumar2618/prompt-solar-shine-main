import { Sun } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import solar1 from "@/assets/products/solar-1.jpg";
import solar3 from "@/assets/products/solar-3.jpg";

const SolarSystemsProduct = () => (
  <ProductDetailPage
    icon={Sun}
    labelKey="products.energy"
    titleKey="products.solar"
    descKey="products.solar_desc"
    longDescKey="pd.solar.long"
    images={[solar1, solar3]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.solar.spec_type_v" },
      { labelKey: "pd.spec.capacity", valueKey: "pd.solar.spec_cap_v" },
      { labelKey: "pd.spec.efficiency", valueKey: "pd.solar.spec_eff_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.solar.spec_war_v" },
      { labelKey: "pd.spec.brand", valueKey: "pd.solar.spec_brand_v" },
    ]}
    variants={[
      { nameKey: "pd.solar.v1", priceKey: "pd.solar.v1_price", featuresKeys: ["pd.solar.v1_f1","pd.solar.v1_f2","pd.solar.v1_f3","pd.solar.v1_f4"] },
      { nameKey: "pd.solar.v2", priceKey: "pd.solar.v2_price", featuresKeys: ["pd.solar.v2_f1","pd.solar.v2_f2","pd.solar.v2_f3","pd.solar.v2_f4"] },
      { nameKey: "pd.solar.v3", priceKey: "pd.solar.v3_price", featuresKeys: ["pd.solar.v3_f1","pd.solar.v3_f2","pd.solar.v3_f3","pd.solar.v3_f4"] },
    ]}
    benefitsKeys={["pd.solar.b1","pd.solar.b2","pd.solar.b3","pd.solar.b4","pd.solar.b5"]}
  />
);
export default SolarSystemsProduct;
