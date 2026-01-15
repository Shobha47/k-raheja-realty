import ContactForm from "@/components/ui/ContactForm";
import { useEffect } from "react";
import { useRouter } from "next/router";

const ContactPage = () => {
  const router = useRouter();

  useEffect(() => {
    // Check if session cookie exists
    if (!document.cookie.includes("qstr")) {
      let qstr = "";

      // Check if UTM parameters exist in the query object
      if (router.query && Object.keys(router.query).length !== 0) {
        qstr = Object.entries(router.query)
          .map(([key, value]) => `${key}=${value}`)
          .join("&");
      } else {
        qstr = "source=Organic&subsource=Organic";
      }

      // Save the UTM parameters in the session cookie
      document.cookie = `qstr=${encodeURIComponent(qstr)}; path=/`;
    }
  }, [router.query]);

  return (
    <div>
      <h1>Contact Us</h1>
      <ContactForm />
    </div>
  );
};

export default ContactPage;
