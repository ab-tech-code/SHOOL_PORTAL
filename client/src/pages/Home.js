import React from "react";
import HeroSection from "../components/HeroSection";
import WelcomeSection from "../components/WelcomeSection";
import StatsSection from "../components/StatsSection";
import ArticlesSection from "../components/ArticlesSection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <StatsSection />
      <ArticlesSection />
      <Footer  />
    </>
  );
};

export default Home;
