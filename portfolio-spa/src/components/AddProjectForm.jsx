import { useState } from "react";

function AddProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description) return; // basic validation

    addProject({ title, description });

    setTitle("");
    setDescription("");
  };

  return (
  <div style={{
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }}>
    <h3>Add Project</h3>

    <input
      style={{ marginRight: "10px", padding: "8px" }}
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <input
      style={{ marginRight: "10px", padding: "8px" }}
      placeholder="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />

    <button
      style={{
        padding: "8px 12px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
      onClick={() => {
        addProject({ title, description });
        setTitle("");
        setDescription("");
      }}
    >
      Add
    </button>
  </div>
);
}

export default AddProjectForm;