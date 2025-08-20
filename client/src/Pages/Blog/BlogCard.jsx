// src/components/BlogCard.jsx
import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition hover:shadow-xl">
      <img src={blog.image} alt={blog.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">{blog.date}</p>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{blog.title}</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">{blog.excerpt}</p>
        <Link
          to={`/blog/${blog.slug}`}
          className="inline-block mt-4 text-green-700 dark:text-blue-400 underline text-sm hover:text-green-900 dark:hover:text-blue-300"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
