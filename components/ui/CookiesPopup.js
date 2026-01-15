import { useState, useEffect } from "react";

const CookiesPopup = () => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    // Check if the user has already accepted the cookies
    const cookiesAccepted = localStorage.getItem("cookiesAccepted");
    if (cookiesAccepted === "true") {
      setAccepted(true);
    }else {
      setAccepted(false);
    }
  }, []);

  const acceptCookies = () => {
    setAccepted(true);

    // Set the cookies with a new expiration time of 180 days
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 180);

    localStorage.setItem("cookiesAccepted", "true", {
      expires: expirationDate.toUTCString(),
    });
  };

  if (accepted) {
    return null; // If cookies are already accepted, don't render the popup
  }

  return (
    <div className="cookies-popup">
      <p>This website uses cookies to enhance your experience.</p>
      <button onClick={acceptCookies}>Accept</button>
    </div>
  );
};

export default CookiesPopup;
