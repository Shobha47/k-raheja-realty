import { useState } from "react";
import { useRouter } from "next/router";

const ContactForm = () => {
  const [name, setNameContact] = useState("");
  const [email, setEmailContact] = useState("");
  const [mobileNumber, setMobileNumberContact] = useState("");
  const [query, setQueryContact] = useState("");

  const router = useRouter();

  // Retrieve UTM parameters from the router query object
  const { source, subsource } = router.query;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name,
      email,
      mobileNumber,
      query,
      source,
      subsource,
    };
    try {
      // Send the form data to the webhook URL
      const response = await fetch("/api/contactproxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Handle the response from the webhook if needed
      if (response.ok) {
        setNameContact("");
        setEmailContact("");
        setMobileNumberContact("");
        setQueryContact("");
        console.log("Form data sent successfully!");
        window.location.href = "/thankyou";
        // Additional code or feedback for a successful form submission
      } else {
        console.error("Failed to send form data.");
        // Additional error handling or feedback for a failed form submission
      }
    } catch (error) {
      console.error("Failed to send form data.", error);
      // Error handling for fetch request failure
    }
  };

  return (
    <div className="contact-page-form-main">
      <form onSubmit={handleSubmit}>
        <div className="form-col">
          <input
            type="text"
            value={name}
            onChange={(e) => setNameContact(e.target.value)}
            placeholder="Full Name"
            required
          />
        </div>
        <div className="form-col">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmailContact(e.target.value)}
            placeholder="Email Id"
            required
          />
        </div>
        <div className="form-col">
          <input
            type="tel"
            value={mobileNumber}
            onChange={(e) => setMobileNumberContact(e.target.value)}
            placeholder="Contact No"
            required
          />
        </div>
        <div className="form-col">
          <textarea
            value={query}
            onChange={(e) => setQueryContact(e.target.value)}
            placeholder="Message"
            required
          />
        </div>
        <div className="submitform-row">
          <button type="submit" className="Submitform">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
