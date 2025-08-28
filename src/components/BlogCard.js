import React from "react";

function BlogCard({ title, description }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      margin: "10px",
      borderRadius: "8px"
    }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default BlogCard;
