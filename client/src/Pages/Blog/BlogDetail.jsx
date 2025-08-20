// src/pages/BlogDetails.jsx
import { useParams, Link } from "react-router-dom";
import blogs from "../../Data/blogs";

const BlogDetails = () => {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="text-center p-6 min-h-screen dark:bg-gray-900 flex flex-col items-center justify-center">
        <h2 className="text-xl text-gray-700 dark:text-gray-300 font-semibold">❌ Blog not found.</h2>
        <Link
          to="/blogs"
          className="mt-4 text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300"
        >
          ← Back to Blog List
        </Link>
      </div>
    );
  }

  return (
    <div className=" dark:bg-gray-900 min-h-screen py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
        <img src={blog.image} alt={blog.title} className="rounded-xl mb-6 w-full h-64 object-cover" />
        <p className="text-sm text-gray-500 dark:text-gray-400">{blog.date} | By {blog.author}</p>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mt-2">{blog.title}</h1>
        <p className="text-sm text-blue-700 dark:text-blue-300 pt-1">Category: {blog.category}</p>
        <div className="mt-6 text-gray-800 dark:text-gray-300 leading-relaxed space-y-4">
          {blog.content.split("\n").map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
        <Link
          to="/blogs"
          className="mt-10 inline-block text-green-700 dark:text-blue-400 underline text-sm hover:text-green-900 dark:hover:text-blue-300"
        >
          ← Back to Blogs
        </Link>
      </div>
    </div>
  );
};

export default BlogDetails;
