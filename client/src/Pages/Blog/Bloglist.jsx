// src/pages/BlogList.jsx
import blogs from "../../Data/blogs";
import BlogCard from "./BlogCard";

const BlogList = () => {
  return (
    <div className="dark:bg-gray-900 py-12 px-6 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800 dark:text-white">Latest Blogs</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default BlogList;
