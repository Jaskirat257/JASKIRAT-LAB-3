//Author: Jaskirat
// Description: Lab-3
import React, { useState } from "react";
import "../App.css"; 

// This component shows one square that can change color when clicked
export default function ColorBox({ color, palette = [] }) {
  const [bgColor, setBgColor] = useState(color || "#cccccc");

 // This function runs when the box is clicked
  function changeColor() {
    if (!palette || palette.length === 0) return;

   // Pick a random color from the palette
    const randomIndex = Math.floor(Math.random() * palette.length);
    // Update the box to show the new color
    setBgColor(palette[randomIndex]);
  }

  return (
    // This is the actual box shown on the screen
    <div
      className="color-box" // CSS class for styling
      onClick={changeColor} //Change color when clicked
      style={{ backgroundColor: bgColor }} //Set the box's background color
      title="Click me to change color!" // Tooltip when we hover
    />
  );
}GIT 