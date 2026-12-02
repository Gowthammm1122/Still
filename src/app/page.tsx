import HeroSection from "@/components/sections/home/Hero";
import HeroSecTwo from "@/components/sections/home/HeroSecTwo";
import HomeSecTwo from "@/components/sections/home/HomeSecTwo";
import HomeSecThree from "@/components/sections/home/HomeSecThree";
import FormModal from "@/components/sections/home/FormModal";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HeroSecTwo />
      <HomeSecTwo />
      <HomeSecThree />
      <FormModal />
    </>
  );
}
