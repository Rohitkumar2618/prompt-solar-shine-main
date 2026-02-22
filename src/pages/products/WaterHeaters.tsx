import { Droplets } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import heater1 from "@/assets/products/heater-1.jpg";

const WaterHeatersProduct = () => (
  <ProductDetailPage
    icon={Droplets}
    labelKey="products.appliances"
    titleKey="products.heaters"
    descKey="products.heaters_desc"
    longDescKey="pd.heat.long"
    images={[heater1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.heat.spec_type_v" },
      { labelKey: "pd.spec.capacity", valueKey: "pd.heat.spec_cap_v" },
      { labelKey: "pd.spec.heating", valueKey: "pd.heat.spec_heat_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.heat.spec_war_v" },
    ]}
    variants={[
      { nameKey: "pd.heat.v1", priceKey: "pd.heat.v1_price", featuresKeys: ["pd.heat.v1_f1","pd.heat.v1_f2","pd.heat.v1_f3"] },
      { nameKey: "pd.heat.v2", priceKey: "pd.heat.v2_price", featuresKeys: ["pd.heat.v2_f1","pd.heat.v2_f2","pd.heat.v2_f3"] },
    ]}
    benefitsKeys={["pd.heat.b1","pd.heat.b2","pd.heat.b3"]}
  />
);
export default WaterHeatersProduct;
