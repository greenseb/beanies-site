import { About } from "./components/About";
import { BookingForm } from "./components/BookingForm";
import { useState } from "react";
import { ComingSoon } from "./components/ComingSoon";
import { isUnlocked } from "./components/ComingSoon/unlock";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PriceList } from "./components/PriceList";
import { SkipLink } from "./components/SkipLink";
import { StickyBookingBar } from "./components/StickyBookingBar";
import { flags } from "./content/flags";

export function App() {
  const [unlocked, setUnlocked] = useState(isUnlocked);

  if (flags.comingSoon && !unlocked) return <ComingSoon onUnlock={() => setUnlocked(true)} />;

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <PriceList />
        <Gallery />
        <About />
        {flags.bookingForm && <BookingForm />}
      </main>
      <Footer />
      {flags.bookingForm && flags.floatingBookingButton && <StickyBookingBar />}
    </>
  );
}
