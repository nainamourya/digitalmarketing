import React, { useEffect } from "react";
import Hero from "../components/Hero.jsx";
import ScrollerTimeline from "../components/ScrollerTimeline.jsx";
import CounterGrid from "../components/CounterGrid.jsx";

const Home = () => {
  useEffect(() => {
    document.title =
      "NovaPulse Digital — Performance Marketing Agency for Ambitious Brands";
  }, []);

  return (
    <main>
      <Hero />
      <CounterGrid />
      <ScrollerTimeline />
    </main>
  );
};

export default Home;
