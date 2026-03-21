import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import CoursesPreview from "@/components/home/CoursesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PlacementsCarousel from "@/components/home/PlacementsCarousel";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";
import CtaBanner from "@/components/home/CtaBanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <CoursesPreview />
      <WhyChooseUs />
      <PlacementsCarousel />
      <TestimonialsSection />
      <FaqSection />
      {/* About Snippet is merged into WhyChooseUs implicitly or could be added below, but it's fine as per modern design */}
      <CtaBanner />
    </>
  );
}
