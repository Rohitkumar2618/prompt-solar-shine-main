import { Gauge } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import ups1 from "@/assets/products/ups-1.jpg";

const UPSProduct = () => (
  <ProductDetailPage
    icon={Gauge}
    labelKey="products.energy"
    titleKey="products.ups"
    descKey="products.ups_desc"
    longDescKey="pd.ups.long"
    images={[ups1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.ups.spec_type_v" },
      { labelKey: "pd.spec.capacity", valueKey: "pd.ups.spec_cap_v" },
      { labelKey: "pd.spec.switchover", valueKey: "pd.ups.spec_switch_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.ups.spec_war_v" },
      { labelKey: "pd.spec.brand", valueKey: "pd.ups.spec_brand_v" },
    ]}
    variants={[
      { nameKey: "pd.ups.v1", priceKey: "pd.ups.v1_price", featuresKeys: ["pd.ups.v1_f1","pd.ups.v1_f2","pd.ups.v1_f3"] },
      { nameKey: "pd.ups.v2", priceKey: "pd.ups.v2_price", featuresKeys: ["pd.ups.v2_f1","pd.ups.v2_f2","pd.ups.v2_f3"] },
    ]}
    benefitsKeys={["pd.ups.b1","pd.ups.b2","pd.ups.b3"]}
  />
);
export default UPSProduct;
