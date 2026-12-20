import { useEffect } from "react";
import ContactHero from "../components/sections/contact/ContactHero";
import ContactForm from "../components/sections/contact/ContactForm";
import ContactInfo from "../components/sections/contact/ContactInfo";
import MetaPage from "../components/SEO/MetaPage";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us — Nexora";
  }, []);

  return (
    
    <>
      <MetaPage
         title="Contact | Nexora"
  description="Get in touch with the Nexora team for course inquiries, partnerships, or student support."
            canonical={`https://nexora-52j.pages.dev/contact`}
            lang="en"
            dir="ltr"
            locale="en_US"
          />
      <ContactHero />
      <ContactForm />
      <ContactInfo />
    </>
  );
}
