import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

function MainFooter() {
  const [newsletterName, setnewsname] = useState("");
  const [newsletterEmail, setnewsemail] = useState("");
  const [disable, setDisable] = useState(false);

  const router = useRouter();

  const [buttonText, setButtonText] = useState("Subscribe");
  // Retrieve UTM parameters from the router query object
  const { source, subsource } = router.query;

  const handleNewsSubmit = async (e) => {
    e.preventDefault();
    setDisable(true);
    setButtonText("Please wait");
    const formData = {
      newsletterName,
      newsletterEmail,
    };

    try {
      // Send the form data to the proxy API route
      const response = await fetch("/api/newsproxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setnewsname("");
        setnewsemail("");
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
    <div className="footer">
      <div className="container">
        <div className="container_inner">
          <div className="footer_content">
            <div className="footer-menu">
              <Link href="/">Home</Link>
              <Link href="/about-us-k-raheja-realty">About Us</Link>
              <Link href="/residential-ongoing-projects">
                Residential Projects
              </Link>
              <Link href="/commercial-ongoing-projects">
                Commercial Projects
              </Link>
              <Link href="/testimonials">Testimonials</Link>
              <Link href="/contact-us">Contact</Link>
              <Link href="/blogs">Blogs</Link>
            </div>
            <div className="footer-menu">
              <Link href="/retail">Retail</Link>
              <Link href="/hospitality">Hospitality</Link>
              <Link href="/nri-guidelines">NRI Guidelines</Link>
              <Link href="/buying-property">Buying Property</Link>
              <Link href="/social-responsibility">Social Responsibility</Link>
              <Link href="/tax-benefits">Tax Benefits</Link>
              <Link href="/awards-media">Awards & Media</Link>
              <Link href="/site-map">Site Map</Link>
            </div>
            <div className="newsletter-title"></div>
            <div className="newsletter-form">
              <div className="footer_name_title">
                <h3>Newsletter Sign Up</h3>
              </div>
              <div className="newsletter_form_inner">
                <form onSubmit={handleNewsSubmit}>
                  <div className="footer_field2">
                    <label className="footer__form-field">
                      <span className="input-label">Name</span>
                      <input
                        type="text"
                        value={newsletterName}
                        onChange={(e) => setnewsname(e.target.value)}
                        className="footer__form-input input-field"
                        minLength="3"
                        required
                      />
                    </label>
                  </div>
                  <div className="footer_field2">
                    <label className="footer__form-field">
                      <span className="input-label">Email</span>
                      <input
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => setnewsemail(e.target.value)}
                        className="footer__form-input input-field"
                        minLength="3"
                        required
                      />
                    </label>
                    <div className="footer__subscribe-button">
                      <button type="submit" disabled={disable}>
                        <span className="icon-right">
                          <FontAwesomeIcon icon={faArrowRight} />
                        </span>
                        <span>{buttonText}</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="footer-contact">
              <div className="footer_numbers">
                <div className="footer_name_title">
                  <h3>Get In Touch</h3>
                </div>
                <div className="footer_add">
                  <p>
                    Construction House &#39;B&#39;, 2nd Floor
                    <br />
                    Opp. Khar Telephone Exchange
                    <br />
                    623, Linking Road, Khar (West)
                    <br />
                    Mumbai - 400052
                  </p>
                  <Link
                    href="https://goo.gl/maps/pZGTh1gWGiLnJ4az5"
                    target="_blank"
                    rel="noreferrer"
                    className="hoverlink"
                  >
                    <h4 className="loc-pin">
                      <Image src="/img/placeholder.png" alt="location" width={16} height={16}/>{" "}
                      19°4&#39;2.5032&#34;N 72°50&#39;0.0204&#34;E
                    </h4>
                  </Link>
                  <p>
                    <a href="mailto:sales@krahejarealty.com">
                      sales@krahejarealty.com
                    </a>
                    <br />
                    <Image src="/img/telephone.png" alt="contact us" width={25} height={25}/>{" "}
                    <a href="tel:+919324802546">+91&nbsp;9324802546</a> |{" "}
                    <a href="tel:02261313131">+91&nbsp;22&nbsp;61313131</a> |{" "}
                  </p>
                </div>
              </div>
            </div>
            <div className="footer_social">
              <div className="footer_logo">
                <Image src="/img/newlogo.png" alt="K Raheja Realty" width={300} height={57} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"/>
              </div>
              <ul className="footer_social_list">
                <li>
                  <Link
                    href="https://www.facebook.com/krahejarealty/"
                    target="_blank"
                    rel="nofollow"
                  >
                    <FontAwesomeIcon icon={faFacebook} />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.instagram.com/krahejarealty/"
                    target="_blank"
                    rel="nofollow"
                  >
                    <FontAwesomeIcon icon={faInstagram} />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.linkedin.com/company/k-raheja-constructions/"
                    target="_blank"
                    rel="nofollow"
                  >
                    <FontAwesomeIcon icon={faLinkedin} />
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://www.youtube.com/@KRahejaRealty/"
                    target="_blank"
                    rel="nofollow"
                  >
                    <FontAwesomeIcon icon={faYoutube} />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="footer_social">
              <p>
                Related Searches:{" "}
                <Link href="/2-bhk-flat-in-mumbai">2 BHK Flats in Mumbai</Link>{" "}
                | <Link href="/flats-in-malad">Flats in Malad</Link> |{" "}
                <Link href="/luxury-apartments-in-mumbai">
                  Luxury Apartments in Mumbai
                </Link>{" "}
                |{" "}
                <Link href="/raheja-interface-heights-malad-west">
                  3 BHK Flats in Malad West
                </Link>{" "}
                |{" "}
                <Link href="/raheja-residency-malad-east">
                  2 BHK Flats in Malad East
                </Link>
              </p>
            </div>
            <div className="footer_bottom">
              <div className="footer_copy">
                <p>
                  © 2025 | K&nbsp;Raheja&nbsp;Realty |{" "}
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </p>
              </div>
              <div className="privacy">
                <p>
                  Powered by <Link href="https://webtechneeq.com/" target="_blank">
                    Web Techneeq
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainFooter;
