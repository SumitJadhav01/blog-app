import React from "react";
import BlogCard from "../components/BlogCard";

function Home() {
  const blogs = [
    { id: 1, title: "React Basics", description: "Learn the basics of React.js" },
    { id: 2, title: "React Routing", description: "Implement routing using react-router-dom" },
    { id: 3, title: "Reusable Components", description: "Build scalable apps with reusable components" },
  ];

  return (
    <div>
      <h2>Welcome to My Blog</h2>
      {blogs.map((blog) => (
        <BlogCard key={blog.id} title={blog.title} description={blog.description} />
      ))}
    </div>
  );
}

export default Home;
