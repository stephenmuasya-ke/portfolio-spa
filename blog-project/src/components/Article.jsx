import React from "react";

export default function Article({ title, content, onDelete }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "15px",
      margin: "10px 0",
      borderRadius: "10px",
      backgroundColor: "#ffffff",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ color: "#333" }}>{title}</h3>
      <p>{content}</p>

      <button
        onClick={onDelete}
        style={{
          backgroundColor: "#ff4d4d",
          color: "white",
          border: "none",
          padding: "8px",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Delete 
      </button>
    </div>
  );
}