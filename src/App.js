import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Team from "./components/Team";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Work from "./components/Work";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SocialButtons from "./components/SocialButtons";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Team />
      <Services />
      <Gallery />
      <Work />
      <WhyChooseUs />
      <Contact />
      <Footer />
      <SocialButtons />
    </div>
  );
}

export default App;
