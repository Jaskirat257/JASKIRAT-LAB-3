//Author: Jaskirat
// Description: Lab-3

// Importing the single color box component
import ColorBox from "./ColorBox";

// This component shows all 25 boxes in a grid

export default function ColorBoxContainer({ colors }) {
  return (
    // This div holds all the boxes and is styled like a grid
    <div className="ColorBoxContainer" >
      {/* Loop through the colors array and create one box for each color */}
      {colors.map((color, index) => (
        <ColorBox key={index} // This helps React keep track of each box
         color={color} //It sets the starting color of the box
         palette={colors} // It gives the box access to all colors for random changes

          />
      ))}
    </div>
  );
}
