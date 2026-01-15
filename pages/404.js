import Link from "next/link";
export default function Custom404() {
  return (
    <div>
      <div className="page_main">
        <div className="section sec404">
          <div className="container">
            <h1>404</h1>
            <h2>
              Hi, you have reached to an
              <br />
              unknown location on our website.
            </h2>
            <h3>
              Please click on these important links of our website to know more
              about us
            </h3>
            <div className="project_btn_container">
              <div className="project_btn">
                <Link href="/" data-fancybox="Awards">
                  <span>Home</span>
                </Link>
              </div>
              <div className="project_btn">
                <Link href="/about-us-k-raheja-realty">
                  <span>About Us</span>
                </Link>
              </div>
              <div className="project_btn">
                <Link
                  href="/residential-ongoing-projects"
                  target="_blank"
                  rel="nofollow"
                >
                  <span>Residential Projects</span>
                </Link>
              </div>
              <div className="project_btn">
                <Link
                  href="/commercial-ongoing-projects"
                  target="_blank"
                  rel="nofollow"
                >
                  <span>Commercial Projects</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
