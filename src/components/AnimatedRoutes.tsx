import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Index from "@/pages/Index";
import SolarSolutions from "@/pages/SolarSolutions";
import ResidentialSolar from "@/pages/ResidentialSolar";
import CommercialSolar from "@/pages/CommercialSolar";
import HousingSocieties from "@/pages/HousingSocieties";
import Products from "@/pages/Products";
import Blog from "@/pages/Blog";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import SolarSystemsProduct from "@/pages/products/SolarSystems";
import InvertersProduct from "@/pages/products/Inverters";
import BatteriesProduct from "@/pages/products/Batteries";
import UPSProduct from "@/pages/products/UPS";
import StabilizersProduct from "@/pages/products/Stabilizers";
import FansProduct from "@/pages/products/Fans";
import WaterHeatersProduct from "@/pages/products/WaterHeaters";
import ChimneysProduct from "@/pages/products/Chimneys";
import PurifiersProduct from "@/pages/products/Purifiers";
import HomeProtectionProduct from "@/pages/products/HomeProtection";

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/solar-solutions" element={<SolarSolutions />} />
          <Route path="/residential-solar" element={<ResidentialSolar />} />
          <Route path="/commercial-solar" element={<CommercialSolar />} />
          <Route path="/housing-societies" element={<HousingSocieties />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/solar-systems" element={<SolarSystemsProduct />} />
          <Route path="/products/inverters" element={<InvertersProduct />} />
          <Route path="/products/batteries" element={<BatteriesProduct />} />
          <Route path="/products/ups" element={<UPSProduct />} />
          <Route path="/products/stabilizers" element={<StabilizersProduct />} />
          <Route path="/products/fans" element={<FansProduct />} />
          <Route path="/products/water-heaters" element={<WaterHeatersProduct />} />
          <Route path="/products/chimneys" element={<ChimneysProduct />} />
          <Route path="/products/purifiers" element={<PurifiersProduct />} />
          <Route path="/products/home-protection" element={<HomeProtectionProduct />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
