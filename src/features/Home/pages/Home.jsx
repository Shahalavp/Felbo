import React from "react";
import Hero from "../components/Hero";
import Service from "../components/Service";
import About from "../components/About";
import Download from "../components/Download";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <div id="service">
        <Service />
      </div>
      <div id="about"> 
        <About /></div>
      <Download />
      <Contact/>
    </div>
  );
}
