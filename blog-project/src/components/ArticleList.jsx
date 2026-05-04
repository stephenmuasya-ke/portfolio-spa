import React from "react";
import Article from "./Article";

function ArticleList({ posts }) {
  return (
    <section style={{ padding: "20px" }}>
      <h2>Latest Posts</h2>

      {posts.map((post) => (
        <Article
  key={post.id}
  title={post.title}
  content={post.content}
/>
      ))}
    </section>
  );
}

export default ArticleList;