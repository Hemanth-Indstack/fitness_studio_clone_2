import Navbar from "./components/Navbar";
import HeroGallery from "./components/HeroGallery";
import CtaBanner from "./components/CtaBanner";
import GalleryGrid from "./components/GalleryGrid";
import ContactInfo from "./components/ContactInfo";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-neutral-900 overflow-x-hidden">
      <Navbar />
      <main>
        <HeroGallery />
        <CtaBanner />
        <GalleryGrid />
        <ContactInfo />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
