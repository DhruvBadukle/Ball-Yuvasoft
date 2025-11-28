import React, { useState } from "react";

function App() {
  const [balls, setBalls] = useState([true, true, true, true]);

  const handleClick = (index) => {
    const newBalls = [...balls];
    newBalls[index] = !newBalls[index];
    setBalls(newBalls);
  };

  const letters = ["A", "B", "C", "D"];
  const Rletters = ["E", "F", "G", "H"];

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div
        style={{
          flex: 1,
          border: "4px solid blue",
        }}
      >
        {balls.map(
          (isLeft, index) =>
            isLeft && (
              <div
                key={index}
                onClick={() => handleClick(index)}
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  backgroundColor: "red",
                  margin: "10px",
                }}
              >{letters[index]}
              </div>
            )
        )}
      </div>
      <div
        style={{
          flex: 1,
          border: "4px solid black"
        }}
      >
        {balls.map(
          (isLeft, index) =>
            !isLeft && (
              <div
                key={index}
                onClick={() => handleClick(index)}
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  backgroundColor: "red",
                  margin: "10px",
                }}
              >{Rletters[index]}
              </div>
            )
        )}
      </div>
      

    </div>
    
  );
}

export default App;