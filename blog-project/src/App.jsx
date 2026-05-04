import React, { useState } from "react";
import blogPosts from "./blog";
import Article from "./components/Article";

export default function App() {
  const [posts, setPosts] = useState(blogPosts);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newPost = {
      id: posts.length + 1,
      title,
      content,
    };

    setPosts([newPost, ...posts]);

    setTitle("");
    setContent("");
  }

  function handleDelete(id) {
    const updatedPosts = posts.filter(post => post.id !== id);
    setPosts(updatedPosts);
  }

  return (
    <div style={{
      padding: "20px",
      fontFamily: "Arial",
      backgroundColor: "#f4f8ff",
      minHeight: "100vh"
    }}>
      
      {/* HEADER */}
      <h1 style={{ color: "#4a4aff" }}>Stephen's Blog 🚀</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{
        marginBottom: "20px",
        background: "#fff",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <textarea
          placeholder="Write your content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <button style={{
          backgroundColor: "#4a4aff",
          color: "white",
          padding: "10px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Add Post
        </button>
      </form>

      {/* POSTS */}
      {posts.map((post) => (
        <Article
          key={post.id}
          title={post.title}
          content={post.content}
          onDelete={() => handleDelete(post.id)}
        />
      ))}
    </div>
  );
}