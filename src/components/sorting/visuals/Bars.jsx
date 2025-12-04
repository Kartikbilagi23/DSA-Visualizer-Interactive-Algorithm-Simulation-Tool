import React from 'react';

export const Bars = ({ array, highlight }) => {
  return (
    <div className="bars-container">
      {array.map((value, idx) => {
        const highlighted = highlight.includes(idx);

        return (
          <div key={idx} style={{ textAlign: "center" }}>
            <div
              className={`bar ${highlighted ? "bar-highlight" : ""}`}
              style={{
                height: `${value}px`,
              }}
            />
            <div style={{ marginTop: "5px", fontWeight: "600", fontSize: "14px" }}>
              {value}
            </div>
          </div>
        );
      })}
    </div>
  );
};
