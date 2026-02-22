import { Shield } from "lucide-react";
import ProductDetailPage from "@/components/ProductDetailPage";
import sec1 from "@/assets/products/security-1.jpg";

const HomeProtectionProduct = () => (
  <ProductDetailPage
    icon={Shield}
    labelKey="products.security"
    titleKey="products.protection"
    descKey="products.protection_desc"
    longDescKey="pd.sec.long"
    images={[sec1]}
    specs={[
      { labelKey: "pd.spec.type", valueKey: "pd.sec.spec_type_v" },
      { labelKey: "pd.spec.resolution", valueKey: "pd.sec.spec_res_v" },
      { labelKey: "pd.spec.storage", valueKey: "pd.sec.spec_stor_v" },
      { labelKey: "pd.spec.warranty", valueKey: "pd.sec.spec_war_v" },
    ]}
    variants={[
      { nameKey: "pd.sec.v1", priceKey: "pd.sec.v1_price", featuresKeys: ["pd.sec.v1_f1","pd.sec.v1_f2","pd.sec.v1_f3"] },
      { nameKey: "pd.sec.v2", priceKey: "pd.sec.v2_price", featuresKeys: ["pd.sec.v2_f1","pd.sec.v2_f2","pd.sec.v2_f3"] },
      { nameKey: "pd.sec.v3", priceKey: "pd.sec.v3_price", featuresKeys: ["pd.sec.v3_f1","pd.sec.v3_f2","pd.sec.v3_f3"] },
    ]}
    benefitsKeys={["pd.sec.b1","pd.sec.b2","pd.sec.b3","pd.sec.b4"]}
  />
);
export default HomeProtectionProduct;
