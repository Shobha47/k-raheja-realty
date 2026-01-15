import { useEffect } from "react";

const BrochureModal = () => {
  useEffect(() => {
    const modal = document.querySelector("#my-modal");
    const modalBtn = document.querySelector("#modal-btn");
    const closeBtn = document.querySelector("#broch-close");

    // Events
    modalBtn.addEventListener("click", openModal);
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

  return (
    <div id="my-modal" className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <span className="close" id="broch-close">
            &times;
          </span>
          <h3>PLEASE FILL THE DETAILS BELOW</h3>
        </div>
        <div className="modal-body">
          <div className="model-form">
            <h3>Sandeep Raheja</h3>
            <p>
              Sandeep Raheja has been leading the K. Raheja Realty group for
              over 25 years. He holds a degree in Architecture from The Academy
              of Architecture, Mumbai. He leads K. Raheja Realty by managing the
              group&#39;s operations, expansions, and strategy, while also
              actively engaging in the Raheja Group&#39;s innumerable
              philanthropic initiatives.
            </p>
            <p>
              Under his leadership, the company has transformed itself into a
              real estate powerhouse with a responsible business ethos. He has
              built residential townships in and around Mumbai and played an
              integral role in shaping Mumbai&#39;s skyline. His pioneering
              foresight was responsible for making the Raheja Group, one of the
              first developers in India, to foray into the commercial sector by
              successfully launching Infiniti Malls at Andheri (West) and Malad
              (West).{" "}
            </p>
            <p>
              The Infiniti Mall at Andheri (West) is a landmark development in
              Mumbai giving an elevated experience of shopping, entertainment,
              food and games. The Infiniti Mall at Malad (West) is one of the
              most elite destinations in the western suburbs for people of all
              age groups looking for a truly international standard shopping and
              leisure experience. It is the only mall in India with an indoor
              360-degree roller coaster ride.
            </p>
            <p>
              Sandeep Raheja also spearheaded Raheja Group&#39;s initiation into
              the luxury hospitality segment with projects that include The
              Conrad, Pune; the grandeur of the Carlton; the worldliness of The
              Ramada Plaza; lean luxe hotels like The Retreat Hotel & Convention
              Centre, Mumbai; and the exclusivity of J.W. Marriott and Courtyard
              by Marriott. Sandeep Raheja&#39;s vision has elevated the
              standards, and is redefining the sophistication of the Indian
              hospitality industry, with a focus on luxury and not just meeting
              basic needs. He has developed some of India&#39;s most magnificent
              hotel spaces that offer a classic fusion of warm Indian
              hospitality and world-class services in India.{" "}
            </p>
            <p>
              Each hospitality development is located in an idyllic setting that
              makes global travelers feel at home, while they offer a blissful
              escape for the locals who are off for a vacation. Immaculate
              service ensures that the stay is smooth and stress-free with the
              thoughtful amenities of the hotel. The approach of each K. Raheja
              Realty group luxury hotel toward global travelers is holistic and
              focuses on offering a lifestyle, that in any way does not
              compromise with their purpose of visit, health, or leisure. It is
              all about inspiring discovery, productivity, and relaxation while
              offering a home-like experience. Moreover, they let you enjoy
              sumptuous & exquisite local and international cuisines with the
              freshest seasonal produce.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrochureModal;
