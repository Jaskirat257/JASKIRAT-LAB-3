//Author: Jaskirat
// Description: Lab-3

// Importing the list of colors from the data file
import colors from "./data/data"
// Importing the component that shows all the color boxes
import ColorBoxesContainer from './Components/ColorBoxesContainer';
// Importing the individual color box component
import ColorBox from './Components/ColorBox';
// Importing the CSS file to style the app
import './App.css';
export default function App() {
  return (
    <div className="App">
      {/* Title for displaying at the top of the page */}
      <h1> Jaskirat Lab 3 / 5*5 color grid</h1>
       {/* Showing the grid of color boxes and giving it the colors to use */}
      <ColorBoxesContainer colors={colors}/>
      <p className="hint">Click any square to  change its color randomly</p>
    </div>
  );
}