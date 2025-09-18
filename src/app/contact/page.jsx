import ContactForm from "@/components/ContactForm";
import ContactHeroSection from "@/components/ContactHeroSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Contact = () => {
  return (
    <div>
      <Navbar />
      <ContactHeroSection />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Contact;
