import { Box, Divider } from "@chakra-ui/react";
import React from "react";
import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/HeroSection";
import FeatureSection from "./components/FeatureSection";
import HowItWorksSection from "./components/HowItWorksSection";
import WhyBiinge from "./components/WhyBiinge";
import SuccessStories from "./components/SuccessStories";
import PerfectForAll from "./components/PerfectForAll";
import Footer from "./components/ui/Footer";

const Home = () => {
  return (
    <Box w={"full"} bg={"brand.white"}>
      <Navbar />
      <Divider />
      <HeroSection />
      <FeatureSection />
      <HowItWorksSection />
      <WhyBiinge />
      <SuccessStories />
      <PerfectForAll />
      <Footer />
    </Box>
  );
};

export default Home;
