import { Shield } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import stab1 from "@/assets/products/stabilizer-1.jpg";

const StabilizersProduct = () => (
  <ProductDetailPage
    icon={Shield}
    labelKey="products.energy"
    titleKey="products.stabilizers"
    descKey="products.stabilizers_desc"
    longDescKey="pd.stab.long"
    images={[stab1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.stab.spec_type_v" },
      { labelKey: "pd.spec.capacity", valueKey: "pd.stab.spec_cap_v" },
      { labelKey: "pd.spec.input_range", valueKey: "pd.stab.spec_range_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.stab.spec_war_v" },
    ]}
    variants={[
      { nameKey: "pd.stab.v1", priceKey: "pd.stab.v1_price", featuresKeys: ["pd.stab.v1_f1","pd.stab.v1_f2","pd.stab.v1_f3"] },
      { nameKey: "pd.stab.v2", priceKey: "pd.stab.v2_price", featuresKeys: ["pd.stab.v2_f1","pd.stab.v2_f2","pd.stab.v2_f3"] },
    ]}
    benefitsKeys={["pd.stab.b1","pd.stab.b2","pd.stab.b3"]}
  />
);
export default StabilizersProduct;
