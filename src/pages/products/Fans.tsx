import { Fan } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import fan1 from "@/assets/products/fan-1.jpg";

const FansProduct = () => (
  <ProductDetailPage
    icon={Fan}
    labelKey="products.appliances"
    titleKey="products.fans"
    descKey="products.fans_desc"
    longDescKey="pd.fan.long"
    images={[fan1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.fan.spec_type_v" },
      { labelKey: "pd.spec.wattage", valueKey: "pd.fan.spec_watt_v" },
      { labelKey: "pd.spec.speed", valueKey: "pd.fan.spec_speed_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.fan.spec_war_v" },
    ]}
    variants={[
      { nameKey: "pd.fan.v1", priceKey: "pd.fan.v1_price", featuresKeys: ["pd.fan.v1_f1","pd.fan.v1_f2","pd.fan.v1_f3"] },
      { nameKey: "pd.fan.v2", priceKey: "pd.fan.v2_price", featuresKeys: ["pd.fan.v2_f1","pd.fan.v2_f2","pd.fan.v2_f3"] },
    ]}
    benefitsKeys={["pd.fan.b1","pd.fan.b2","pd.fan.b3"]}
  />
);
export default FansProduct;
