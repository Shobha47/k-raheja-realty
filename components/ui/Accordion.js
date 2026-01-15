import { useState } from "react";

function Accordion(props) {
  const [isActive, setIsActive] = useState(false);
  return (
    <div className="accordion-item">
      <div className="accordion-title" onClick={() => setIsActive(!isActive)}>
        <div className="circle">{isActive ? "-" : "+"}</div>
        <div className="acc-title">
          <h3>{props.titleac}</h3>
        </div>
      </div>
      {isActive && (
        <div className="accordion-content">
          {props.contentac}
        </div>
      )}
    </div>
  );
}

export default Accordion;
