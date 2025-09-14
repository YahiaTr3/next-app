import FeaturesSection from "@/components/home/heroSection/featuresSection";
import HeroSection from "@/components/home/heroSection/heroSectionBackground";
import Header from "@/components/shared/header";
import LoadingScreen from "@/components/shared/loadingScreen";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <FeaturesSection/>
    </>
  );
}
