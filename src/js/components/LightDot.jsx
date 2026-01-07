import React from "react";

function LightDot({ color, isActive, onClick }) {
  return (
    <div
      className={`light-dot light-${color} ${
        isActive ? "light-on" : ""
      }`}  // ^ className builds a string:  - "light-dot" = base style for all dots.    -"light-red"/"light-yellow"/... = base color style.
      //   - "light-on" is added only when isActive is true 
      
      onClick={onClick}
    />
  );
}

export default LightDot;