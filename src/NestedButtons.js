import { useState } from "react";

export default function NestedButtons() {
  const [message, setMessage] = useState("");

  const handleOuterClick = () => {
    setMessage("Outer button clicked!");
  };

  const handleInnerClick = (event) => {
    event.stopPropagation(); // Prevents event bubbling to outer button
    setMessage("Inner button clicked!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleOuterClick} data-testid="outer-btn">
        Outer Button
        <button
          onClick={handleInnerClick}
          data-testid="inner-btn"
          style={{ marginLeft: "10px" }}
          >
          Inner Button
        </button>
      </button>
      <p data-testid="message">{message}</p>
    </div>
  );
}
