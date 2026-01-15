import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/router";
import CountryDropdown from "./CountryList";

function FormModal() {
  useEffect(() => {
    const modal = document.querySelector("#my-modal");
    const modalBtn = document.querySelector(".modal-btn");
    const modalBtn2 = document.querySelector(".modal-btn2");
    const closeBtn = document.querySelector(".close-bro");

    // Events
    modalBtn.addEventListener("click", openModal);
    modalBtn2.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    window.addEventListener("click", outsideClick);

    // Open
    function openModal() {
      modal.style.display = "block";
    }

    // Close
    function closeModal() {
      modal.style.display = "none";
    }

    // Close If Outside Click
    function outsideClick(e) {
      if (e.target == modal) {
        modal.style.display = "none";
      }
    }
  }, []);

  const [project, setProject] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  const [disable, setDisable] = useState(false);

  const [buttonText, setButtonText] = useState("Submit");

  const handleCountryChange = (event) => {
    setCountry(event.target.value);
  };

  const handleProjectChange = (event) => {
    setProject(event.target.value);
  };

  const router = useRouter();

  // Retrieve UTM parameters from the router query object
  const { source, subsource } = router.query;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setDisable(true);
    setButtonText("Please wait...");
    const formData = {
      project,
      name,
      email,
      mobileNumber,
      country,
      city,
    };

    try {
      // Send the form data to the proxy API route
      const response = await fetch("/api/proxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setProject("");
        setName("");
        setEmail("");
        setMobileNumber("");
        setCountry("");
        setCity("");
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
    <div id="my-modal" className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <span className="close-modal close-bro">&times;</span>
          <h3>GET IN TOUCH</h3>
        </div>
        <div className="modal-body">
          <div className="model-form">
            <form onSubmit={handleSubmit}>
              <div className="popup_form_field">
                <label>Select Project</label>
                <select
                  id="myProject"
                  onChange={handleProjectChange}
                  value={project}
                  required
                >
                  <option value={""}>Select...</option>
                  <option value={"Raheja Classique"}>
                    Raheja Classique, Andheri West
                  </option>
                  <option value={"Interface Heights"}>
                    Raheja Interface Heights, Malad West
                  </option>
                  <option value={"Raheja Residency"}>
                    Raheja Residency, Malad East
                  </option>
                  <option value={"Raheja Gardens"}>Raheja Gardens, Pune</option>
                </select>
              </div>
              <div className="popup_form_field">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="popup_form_field">
                <label>Email Id</label>
                <input
                  type="email"
                  placeholder="Enter your email id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="popup_form_field">
                <label>Contact No</label>
                <input
                  type="tel"
                  placeholder="Enter your mobile no"
                  pattern="[+-]?\d+(?:[.,]\d+)?"
                  maxLength={10}
                  title="Only numbers allowed."
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  required
                />
              </div>
              <div className="popup_form_field">
                <label>Country</label>
                <CountryDropdown
                  onChange={handleCountryChange}
                  value={country}
                />
              </div>
              <div className="popup_form_field">
                <label>City</label>
                <input
                  type="text"
                  placeholder="Enter your City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div className="popup_form_btn">
                <button type="submit" disabled={disable}>
                  {buttonText}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormModal;
