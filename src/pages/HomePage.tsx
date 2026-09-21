import SEOHead from '../components/seo/SEOHead';
import { localBusinessSchema, websiteSchema, buildBreadcrumbSchema } from '../components/seo/schemas';
import HeroSection from './home/HeroSection';
import QuickBooking from './home/QuickBooking';
import WelcomeSection from './home/WelcomeSection';
import WhyChooseSection from './home/WhyChooseSection';
import RoomsPreview from './home/RoomsPreview';
import GalleryPreview from './home/GalleryPreview';
import RestaurantPreview from './home/RestaurantPreview';
import TreksPreview from './home/TreksPreview';
import AttractionsPreview from './home/AttractionsPreview';
import TestimonialsSection from './home/TestimonialsSection';
import HappyCustomersPreview from './home/HappyCustomersPreview';
import HostsSection from './home/HostsSection';
import RulesSection from './home/RulesSection';
import AmenitiesPreview from './home/AmenitiesPreview';
import LocationSection from './home/LocationSection';
import CtaSection from './home/CtaSection';
import SocialMediaSection from '../components/ui/SocialMediaSection';

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Hansuli Homestay - Best Hotel & Homestay in Sari Village, Chopta | Ukhimath, Rudraprayag, Uttarakhand"
        description="Hansuli Homestay offers affordable rooms from ₹1,400/night in Sari Village near Chopta, Ukhimath, Rudraprayag. 9 room types, home-cooked Garhwali meals, guided treks to Deoria Tal, Tungnath & Chandrashila. Family-run since 2015. Book on WhatsApp!"
        path="/"
        image="/home/hero-background.jpg"
        structuredData={[
          localBusinessSchema,
          websiteSchema,
          buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
        ]}
      />
      <HeroSection />
      <QuickBooking />
      <WelcomeSection />
      <WhyChooseSection />
      <RoomsPreview />
      <RestaurantPreview />
      <TreksPreview />
      <GalleryPreview />
      <AttractionsPreview />
      <TestimonialsSection />
      <HappyCustomersPreview />
      <HostsSection />
      <SocialMediaSection />
      <AmenitiesPreview />
      <RulesSection />
      <LocationSection />
      <CtaSection />
    </>
  );
}
