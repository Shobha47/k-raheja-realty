import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/router";

function BroFormModal(props) {
  useEffect(() => {
    const modal = document.querySelector("#my-modal3");
    const modalBtn = document.querySelector(".modal-btn3");
    const modalBtn4 = document.querySelector(".modal-btn4");
    const closeBtn = document.querySelector(".close-bro3");

    // Events
    modalBtn.addEventListener("click", openModal);
    modalBtn4.addEventListener("click", openModal);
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

  //   const [project, setproject] = useState("");
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [mobileNumber, setbroMobile] = useState("");
  var project = props.proname;

  const [disable, setDisable] = useState(false);

  const [buttonText, setButtonText] = useState("Submit");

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
    };

    try {
      // Send the form data to the proxy API route
      const response = await fetch("/api/brochureproxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setname("");
        setemail("");
        setbroMobile("");
        console.log("Form data sent successfully!");
        window.open(
          props.brochureurl,
          "_blank" // <- This is what makes it open in a new window.
        );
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


   // try {
   //    // Send the form data to the proxy API route
   //    const response = await fetch("/api/brochureproxy", {
   //      method: "POST",
   //      headers: {
   //        "Content-Type": "application/json",
   //      },
   //      body: JSON.stringify(formData),
   //    });
    
   //    if (response.ok) {
   //      setname("");
   //      setemail("");
   //      setbroMobile("");
   //      console.log("Form data sent successfully!");
    
   //      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
   //      if (isMobile) {
   //        setTimeout(() => {
   //          window.open(props.brochureurl, "_blank");
   //        }, 100); // Delay helps prevent popup blocking
   //      } else {
   //        window.open(props.brochureurl, "_blank");
   //      }
    
   //      // Redirect current tab to thank you page
   //      window.location.href = "/thankyou";
   //    } else {
   //      console.error("Failed to send form data.");
   //      // Additional error handling or feedback for a failed form submission
   //    }
   //  } catch (error) {
   //    console.error("Failed to send form data.", error);
   //    // Error handling for fetch request failure
   //  }
    
  };

  return (
    <div id="my-modal3" className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <span className="close-modal close-bro3">&times;</span>
          <h4>Submit your details to Download the Brochure</h4>
        </div>
        <div className="modal-body">
          <div className="model-form">
            <form onSubmit={handleSubmit}>
              <div className="popup_form_field">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                  required
                />
              </div>
              <div className="popup_form_field">
                <label>Email Id</label>
                <input
                  type="email"
                  placeholder="Enter your email id"
                  value={email}
                  onChange={(e) => setemail(e.target.value)}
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
                  onChange={(e) => setbroMobile(e.target.value)}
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

export default BroFormModal;
