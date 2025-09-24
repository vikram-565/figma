import React from "react";
import "./App.css"; 
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import WhyJoinUs from "./WhyJoinUs";
import Testimonials from "./Testimonials";
import FAQSection from "./FAQSection";
import Footer from "./Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <WhyJoinUs />
      <Testimonials />
      <FAQSection />
      <Footer />
    </div>
  );
}

export default App;
