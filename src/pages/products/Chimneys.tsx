import { ChefHat } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import chimney1 from "@/assets/products/chimney-1.jpg";

const ChimneysProduct = () => (
  <ProductDetailPage
    icon={ChefHat}
    labelKey="products.appliances"
    titleKey="products.chimneys"
    descKey="products.chimneys_desc"
    longDescKey="pd.chim.long"
    images={[chimney1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.chim.spec_type_v" },
      { labelKey: "pd.spec.suction", valueKey: "pd.chim.spec_suc_v" },
      { labelKey: "pd.spec.filter", valueKey: "pd.chim.spec_filt_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.chim.spec_war_v" },
    ]}
    variants={[
      { nameKey: "pd.chim.v1", priceKey: "pd.chim.v1_price", featuresKeys: ["pd.chim.v1_f1","pd.chim.v1_f2","pd.chim.v1_f3"] },
      { nameKey: "pd.chim.v2", priceKey: "pd.chim.v2_price", featuresKeys: ["pd.chim.v2_f1","pd.chim.v2_f2","pd.chim.v2_f3"] },
    ]}
    benefitsKeys={["pd.chim.b1","pd.chim.b2","pd.chim.b3"]}
  />
);
export default ChimneysProduct;
