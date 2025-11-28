import React from "react";

export default function UnitToggle({ unit, onToggle }) {
  const isC = unit === "metric";
  return (
    <button className="unitBtn" onClick={onToggle} type="button">
      <span className={`pill ${isC ? "active" : ""}`}>°C</span>
      <span className={`pill ${!isC ? "active" : ""}`}>°F</span>
    </button>
  );
}
