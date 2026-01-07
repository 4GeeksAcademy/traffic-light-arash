import React from "react";
import LightDot from "./LightDot.jsx";

function TrafficLight({ activeColor, colors, onLightClick }) {
  return (
    <div className="traffic-wrapper">
      <div className="traffic-stick" />
      <div className="traffic-body">
        {colors.map(color => (
          <LightDot
            key={color}
            color={color}
            isActive={activeColor === color}
            onClick={() => onLightClick(color)}
          />
        ))}
      </div>
    </div>
  );
}

export default TrafficLight;