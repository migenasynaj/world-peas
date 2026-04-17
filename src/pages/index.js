import * as React from "react"

import Navbar from "../components/navbar";
import Hero from "../components/hero";
import ImageSection from "../components/imageSection";
import InfoSection from "../components/infoSection";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ImageSection />
      <InfoSection />
    </div>
  );
}