// import InnerImageBanner from "@/components/ui/InnerImageBanner";
import Link from "next/link";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Head from "next/head";
import ContactForm from "@/components/ui/ContactForm";

function ContactUs() {
  return (
    <div className="page_main">
      <Head>
        <title>
          K Raheja - Best Builders & Developers in Mumbai
        </title>
        <meta
          name="description"
          content="K Raheja Realty is one of the leading builders in Mumbai, India which offers a range of luxuries project. Contact us today."
        />
        <link rel="canonical" href="https://www.krahejarealty.com/contact-us" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="K Raheja - Best Builders & Developers in Mumbai" />
        <meta
          property="og:description"
          content="K Raheja Realty is one of the leading builders in Mumbai, India which offers a range of luxuries project. Contact us today."
        />
        <meta
          property="og:url"
          content="https://www.krahejarealty.com/contact-us"
        />
        <meta property="og:site_name" content="K Raheja Realty" />
        <meta
          property="article:publisher"
          content="https://www.facebook.com/krahejarealty"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:label1" content="Est. reading time" />
        <meta name="twitter:data1" content="1 minute" />
      </Head>
      {/* <InnerImageBanner
        imgurl="/img/contact/banner.jpg"
        maintitle=""
        subtitle=""
      /> */}
      <div className="effectless_banner">
        <img src="/img/contact/banner.webp" alt="contact us" />
      </div>
      <div className="section contact_section pc">
        <div className="container">
          <h1 className="contacth1">Contact Us</h1>
        </div>
        <div className="container_inner contact-flex">
          <div className="contact_details">
            <div className="contact_row">
              <h3>
                Mumbai <span>Office</span>
              </h3>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/address.png" alt="address" />
              </div>
              <div className="contact_txt">
                <h3>K Raheja Realty</h3>
                <p>
                  Construction&nbsp;House&nbsp;&#39;B&#39;, 2nd&nbsp;Floor,
                  Opp.&nbsp;Khar&nbsp;Telephone&nbsp;Exchange, 623,
                  <br />
                  Linking&nbsp;Road, Khar&nbsp;(West), Mumbai
                  400&nbsp;052.&nbsp;INDIA
                </p>
                <Link
                  href="https://goo.gl/maps/pZGTh1gWGiLnJ4az5"
                  target="_blank"
                  rel="noreferrer"
                >
                  <h4>19°4&#39;2.5032&#34;N 72°50&#39;0.0204&#34;E</h4>
                </Link>
              </div>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/call.png" alt="call us" />
              </div>
              <div className="contact_txt">
                <h3>Call Us</h3>
                <p>
                  <a href="tel:+919324802546">+91 9324802546</a> |{" "}
                  <a href="tel:+912261313131">+91 22 61313131</a>
                </p>
              </div>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/fax.png" alt="fax" />
              </div>
              <div className="contact_txt">
                <h3>FAX</h3>
                <p>
                  <a>+91 22 26006946</a>
                </p>
              </div>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/email.png" alt="email" />
              </div>
              <div className="contact_txt">
                <h3>Email Us</h3>
                <p>
                  <a href="mailto: sales@krahejarealty.com">sales@krahejarealty.com</a>
                </p>
              </div>
            </div>
          </div>
          <div className="contact_map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d120669.36186565636!2d72.833339!3d19.067362!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c90e3749f5e3%3A0x178311216da107b7!2sK%20Raheja%20Realty%20P.%20Ltd.!5e0!3m2!1sen!2sus!4v1678353502732!5m2!1sen!2sus"
              width="100%"
              height="600px"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        <div className="container_inner contact-flex contact-flex-reverse">
          <div className="contact_map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d121048.59603401343!2d73.882905!3d18.539355!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0fcf63a95e3%3A0x222873eac2d6c87d!2sK%20Raheja%20Constructions!5e0!3m2!1sen!2sus!4v1678353560631!5m2!1sen!2sus"
              width="100%"
              height="600px"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="contact_details">
            <div className="contact_row">
              <h3>
                Pune <span>Office</span>
              </h3>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/address.png" alt="address2" />
              </div>
              <div className="contact_txt">
                <h3>K Raheja Realty</h3>
                <p>
                  Raheja Chambers, 361/1, Bund Garden Road, Pune 411001. INDIA.
                </p>
                <Link
                  href="https://goo.gl/maps/qaZVE2VhSb5RMNrq7"
                  target="_blank"
                  rel="noreferrer"
                >
                  <h4>18°32&#39;21.678&#34;N 73°52&#39;58.458&#34;E</h4>
                </Link>
              </div>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/call.png" alt="call2" />
              </div>
              <div className="contact_txt">
                <h3>Call Us</h3>
                <p>
                  <a href="tel:+919373304689">+91 93733 04689</a> |{" "}
                  <a href="tel:+9102026165511">+91 020 26165511</a> |{" "}
                  <a href="tel:+9102026166514">+91 020 26166514</a>
                </p>
              </div>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/fax.png" alt="fax2" />
              </div>
              <div className="contact_txt">
                <h3>FAX</h3>
                <p>
                  <a>+91 020 26164102</a>
                </p>
              </div>
            </div>
            <div className="contact_row">
              <div className="contact_icon">
                <img src="/img/contact/icon/email.png" alt="email2" />
              </div>
              <div className="contact_txt">
                <h3>Email Us</h3>
                <p>
                  <a href="mailto: pune@krahejarealty.com">pune@krahejarealty.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section contact_section mob">
        <div className="container">
          <h1 className="contacth1">Contact Us</h1>
        </div>
        <Tabs>
          <TabList>
            <Tab>Mumbai Office</Tab>
            <Tab>Pune Office</Tab>
          </TabList>
          <TabPanel>
            <div className="container_inner contact-flex">
              <div className="contact_details">
                <div className="contact_row">
                  <h3>Mumbai Office</h3>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/address.png" alt="address3" />
                  </div>
                  <div className="contact_txt">
                    <h3>K Raheja Realty</h3>
                    <p>
                      Construction&nbsp;House&nbsp;&#39;B&#39;, 2nd&nbsp;Floor,
                      Opp.&nbsp;Khar&nbsp;Telephone&nbsp;Exchange, 623,
                      <br />
                      Linking&nbsp;Road, Khar&nbsp;(West), Mumbai
                      400&nbsp;052.&nbsp;INDIA
                    </p>
                    <Link
                      href="https://goo.gl/maps/pZGTh1gWGiLnJ4az5"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h4>19°4&#39;2.5032&#34;N 72°50&#39;0.0204&#34;E</h4>
                    </Link>
                  </div>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/call.png" alt="call3" />
                  </div>
                  <div className="contact_txt">
                    <h3>Call Us</h3>
                    <p>
                      <a href="tel:+919324802546">+91 9324802546</a> |{" "}
                      <a href="tel:+912261313131">+91 22 61313131</a>
                    </p>
                  </div>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/fax.png" alt="fax3" />
                  </div>
                  <div className="contact_txt">
                    <h3>FAX</h3>
                    <p>
                      <a>+91 22 26006946</a>
                    </p>
                  </div>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/email.png" alt="email3" />
                  </div>
                  <div className="contact_txt">
                    <h3>Email Us</h3>
                    <p>
                      <a href="mailto: sales@krahejarealty.com">sales@krahejarealty.com</a>
                    </p>
                  </div>
                </div>
              </div>
              <div className="contact_map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d120669.36186565636!2d72.833339!3d19.067362!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c90e3749f5e3%3A0x178311216da107b7!2sK%20Raheja%20Realty%20P.%20Ltd.!5e0!3m2!1sen!2sus!4v1678353502732!5m2!1sen!2sus"
                  width="100%"
                  height="600px"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </TabPanel>
          <TabPanel>
            <div className="container_inner contact-flex contact-flex-reverse">
              <div className="contact_map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d121048.59603401343!2d73.882905!3d18.539355!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c0fcf63a95e3%3A0x222873eac2d6c87d!2sK%20Raheja%20Constructions!5e0!3m2!1sen!2sus!4v1678353560631!5m2!1sen!2sus"
                  width="100%"
                  height="600px"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="contact_details">
                <div className="contact_row">
                  <h3>Pune Office</h3>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/address.png" alt="address4" />
                  </div>
                  <div className="contact_txt">
                    <h3>K Raheja Realty</h3>
                    <p>
                      Raheja Chambers, 361/1, Bund Garden Road, Pune 411001.
                      INDIA.
                    </p>
                    <Link
                      href="https://goo.gl/maps/qaZVE2VhSb5RMNrq7"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <h4>18°32&#39;21.678&#34;N 73°52&#39;58.458&#34;E</h4>
                    </Link>
                  </div>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/call.png" alt="call4" />
                  </div>
                  <div className="contact_txt">
                    <h3>Call Us</h3>
                    <p>
                      <a href="tel:+919373304689">+91 93733 04689</a> |{" "}
                      <a href="tel:+9102026165511">+91 020 26165511</a> |{" "}
                      <a href="tel:+9102026166514">+91 020 26166514</a>
                    </p>
                  </div>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/fax.png" alt="fax4" />
                  </div>
                  <div className="contact_txt">
                    <h3>FAX</h3>
                    <p>
                      <a>+91 020 26164102</a>
                    </p>
                  </div>
                </div>
                <div className="contact_row">
                  <div className="contact_icon">
                    <img src="/img/contact/icon/email.png" alt="email4" />
                  </div>
                  <div className="contact_txt">
                    <h3>Email Us</h3>
                    <p>
                      <a href="mailto: pune@krahejarealty.com">pune@krahejarealty.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabPanel>
        </Tabs>
      </div>
      <div className="section contact-page-form-sec">
        <div className="container">
          <h2>
            Get In Touch
            <br />
            <span>Write to us for quick response</span>
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
