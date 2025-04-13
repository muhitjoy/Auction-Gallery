import React, { useEffect, useState } from "react";
import Blog from "../Blog/Blog";

const Blogs = ({ handleAddToCart, handleTotalBids, handleNewTodo, handleDisabled, disableId }) => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);

  return (
    <div className="all-blogs">
      <Blog
        blogs={blogs}
        handleAddToCart={handleAddToCart}
        handleTotalBids={handleTotalBids}
        handleNewTodo={handleNewTodo}
        handleDisabled={handleDisabled}
        disableId={disableId}
      />
    </div>
  );
};

export default Blogs;
