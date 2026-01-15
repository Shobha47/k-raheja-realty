import { useState, useEffect, useRef } from "react";
import styles from "components/SlidingPopup.module.css";

const SlidingPopup = () => {
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  // const [showProgress, setShowProgress] = useState(false);

  useEffect(() => {
    // Show the popup after 4 seconds
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 4000);

    // Hide the popup after 9 seconds (4 seconds + 5 seconds)
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 17000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      // Start playing the video when it becomes visible
      videoRef.current.play();
    }
  }, [isVisible]);

  // Show the circular progress circle after 4 seconds
  // const progressTimer = setTimeout(() => {
  //   setShowProgress(true);
  // }, 4000);

  // // Hide the progress circle after 10 seconds
  // const hideProgressTimer = setTimeout(() => {
  //   setShowProgress(false);
  // }, 10000);

  return (
    <div className={`${styles.popup} ${isVisible ? styles.visible : ""}`}>
      {/* {showProgress && (
        <div className={styles.progressCircle}>
          <div className={styles.progressCircleFill}></div>
        </div>
      )} */}
      <video
        ref={videoRef}
        src="/video/christmas-video.mp4" // Replace with the path to your video file
        autoPlay // Start playing the video automatically
        muted // Mute the video to prevent audio playback
        loop // Make the video loop continuously
        playsInline // Ensure compatibility with iOS devices
        controls={false} // Disable user controls
        width="100%" // Set the video width as needed
        height="auto" // Set the video height as needed
        className="pc-video"
      ></video>
      <video
        ref={videoRef}
        src="/video/christmas-video-m.mp4" // Replace with the path to your video file
        autoPlay // Start playing the video automatically
        muted // Mute the video to prevent audio playback
        loop // Make the video loop continuously
        playsInline // Ensure compatibility with iOS devices
        controls={false} // Disable user controls
        width="100%" // Set the video width as needed
        height="auto" // Set the video height as needed
        className="mob-video"
      ></video>
    </div>
  );
};

export default SlidingPopup;
