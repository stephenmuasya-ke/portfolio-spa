import React from "react";

function Header({ title }) {
  return (
    <header style={{ padding: "20px", background: "#222", color: "white" }}>
      <h1>📝 {title}</h1>
      <p>Welcome to my React blog</p>
    </header>
  );
}

export default Header;