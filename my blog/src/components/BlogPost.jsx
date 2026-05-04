function BlogPost({ post }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <small>{post.date}</small>
    </div>
  );
}

export default BlogPost;