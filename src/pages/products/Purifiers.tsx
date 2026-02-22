import { Droplets } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import purifier1 from "@/assets/products/purifier-1.jpg";

const PurifiersProduct = () => (
  <ProductDetailPage
    icon={Droplets}
    labelKey="products.appliances"
    titleKey="products.purifiers"
    descKey="products.purifiers_desc"
    longDescKey="pd.pur.long"
    images={[purifier1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.pur.spec_type_v" },
      { labelKey: "pd.spec.capacity", valueKey: "pd.pur.spec_cap_v" },
      { labelKey: "pd.spec.stages", valueKey: "pd.pur.spec_stages_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.pur.spec_war_v" },
    ]}
    variants={[
      { nameKey: "pd.pur.v1", priceKey: "pd.pur.v1_price", featuresKeys: ["pd.pur.v1_f1","pd.pur.v1_f2","pd.pur.v1_f3"] },
      { nameKey: "pd.pur.v2", priceKey: "pd.pur.v2_price", featuresKeys: ["pd.pur.v2_f1","pd.pur.v2_f2","pd.pur.v2_f3"] },
    ]}
    benefitsKeys={["pd.pur.b1","pd.pur.b2","pd.pur.b3"]}
  />
);
export default PurifiersProduct;
