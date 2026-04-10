import React from "react";
import Hero from "../components/Hero";
import Service from "../components/Service";
import About from "../components/About";
import Download from "../components/Download";

export default function Home() {
  return (
    <div>
      <Hero />
      <div id="service">
        <Service />
      </div>
      <About />
      <Download />
    </div>
  );
}
