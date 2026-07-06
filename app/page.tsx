import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { FeaturedMeals } from "@/components/sections/FeaturedMeals";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PopularMenu } from "@/components/sections/PopularMenu";
import { Testimonials } from "@/components/sections/Testimonials";
import { Location } from "@/components/sections/Location";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedMeals />
        <WhyChooseUs />
        <PopularMenu />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </>
  );
}
