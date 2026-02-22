import { Battery } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import bat1 from "@/assets/products/battery-1.jpg";

const BatteriesProduct = () => (
  <ProductDetailPage
    icon={Battery}
    labelKey="products.energy"
    titleKey="products.batteries"
    descKey="products.batteries_desc"
    longDescKey="pd.bat.long"
    images={[bat1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.bat.spec_type_v" },
      { labelKey: "pd.spec.capacity", valueKey: "pd.bat.spec_cap_v" },
      { labelKey: "pd.spec.lifecycle", valueKey: "pd.bat.spec_life_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.bat.spec_war_v" },
      { labelKey: "pd.spec.brand", valueKey: "pd.bat.spec_brand_v" },
    ]}
    variants={[
      { nameKey: "pd.bat.v1", priceKey: "pd.bat.v1_price", featuresKeys: ["pd.bat.v1_f1","pd.bat.v1_f2","pd.bat.v1_f3"] },
      { nameKey: "pd.bat.v2", priceKey: "pd.bat.v2_price", featuresKeys: ["pd.bat.v2_f1","pd.bat.v2_f2","pd.bat.v2_f3"] },
      { nameKey: "pd.bat.v3", priceKey: "pd.bat.v3_price", featuresKeys: ["pd.bat.v3_f1","pd.bat.v3_f2","pd.bat.v3_f3"] },
    ]}
    benefitsKeys={["pd.bat.b1","pd.bat.b2","pd.bat.b3","pd.bat.b4"]}
  />
);
export default BatteriesProduct;
