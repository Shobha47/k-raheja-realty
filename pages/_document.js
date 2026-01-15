import { Html, Head, Main, NextScript } from "next/document";
import Script from 'next/script';

export default function Document() {

    function addBreadcrumbJsonLd() {
    return {
      __html: `{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.krahejarealty.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Residential Projects",
            "item": "https://www.krahejarealty.com/residential-ongoing-projects"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Blogs",
            "item": "https://www.krahejarealty.com/blogs"
          }
        ]
      }`,
    };
  }

  
  function addProductJsonLd() {
    return {
      __html: `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "K Raheja Realty",
  "alternateName": "K Raheja",
  "url": "https://www.krahejarealty.com/",
  "logo": "https://www.krahejarealty.com/img/logo.png",
  "contactPoint": [{
    "@type": "ContactPoint",
    "telephone": "+91 22 26006946",
    "contactType": "sales",
    "areaServed": "IN",
    "availableLanguage": ["en","Hindi"]
  },{
    "@type": "ContactPoint",
    "telephone": "+91 22 61313131",
    "contactType": "sales",
    "areaServed": "IN",
    "availableLanguage": ["en","Hindi"]
  },{
    "@type": "ContactPoint",
    "telephone": "+91 9324907521",
    "contactType": "sales",
    "areaServed": "IN",
    "availableLanguage": ["en","Hindi"]
  }],
  "sameAs": [
    "https://www.facebook.com/krahejarealty/",
    "https://www.linkedin.com/company/k-raheja-constructions/",
    "https://www.instagram.com/krahejarealty/",
    "https://www.youtube.com/@KRahejaRealty",
    "https://en.wikipedia.org/wiki/K._Raheja_Realty"
  ]
}`,
    };
  }
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />

        <link rel="preload" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&display=swap" as="style" type="text/css" crossOrigin="anonymous" />

        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/img/logo.png" />
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PLBKP5K');
`,
          }}
        />
          
        <script
          id="json-ld-script"
          type="application/ld+json"
          dangerouslySetInnerHTML={addProductJsonLd()}
          key="product-jsonld"
        />

        <script
          id="breadcrumb-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={addBreadcrumbJsonLd()}
        />
            
      </Head>
      <body>
            {/*<noscript
          dangerouslySetInnerHTML={{
            __html: <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PLBKP5K"
            height="0"
            width="0"
            style="display:none;visibility:hidden"
          ></iframe>,
          }}
        ></noscript>*/}

          <noscript
              dangerouslySetInnerHTML={{
                __html: `<iframe
                  src="https://www.googletagmanager.com/ns.html?id=GTM-PLBKP5K"
                  height="0"
                  width="0"
                  style="display:none;visibility:hidden"
                ></iframe>`,
              }}
            />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
