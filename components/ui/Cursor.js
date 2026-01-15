import AnimatedCursor from "react-animated-cursor";
import dynamic from "next/dynamic";

function Cursor() {
  const AnimatedCursor = dynamic(() => import("react-animated-cursor"), {
    ssr: false,
  });
  return (
    <AnimatedCursor
      innerSize={10}
      outerSize={50}
      color="230, 32, 37"
      outerAlpha={0.2}
      innerScale={0.7}
      outerScale={3}
      trailingSpeed={20}
      clickables={[
        "a",
        'input[type="text"]',
        'input[type="email"]',
        'input[type="number"]',
        'input[type="submit"]',
        'input[type="image"]',
        "label[for]",
        "select",
        "textarea",
        "button",
        ".link",
      ]}
    />
  );
}

export default Cursor;
