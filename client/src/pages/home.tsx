import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Menu } from "@/components/menu";
import { Promos } from "@/components/promos";
import { WhyChooseUs } from "@/components/why-choose-us";
import { OrderSection } from "@/components/order-section";
import { Location } from "@/components/location";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Promos />
        <Menu />
        <WhyChooseUs />
        <OrderSection />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
