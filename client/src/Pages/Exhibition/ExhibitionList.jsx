// src/pages/ExhibitionList.jsx
import { Link } from "react-router-dom";
import exhibitions from "../../Data/Exhibition";

const ExhibitionList = () => {
  return (
    <div className=" dark:from-gray-900 dark:to-gray-800 min-h-screen py-10 px-4 sm:px-8 lg:px-16">
      <div className="max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 dark:text-white mb-12">
          🌿 Upcoming Exhibitions
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {exhibitions.map((exhibition) => (
            <div
              key={exhibition.id}
              className="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={exhibition.image}
                alt={exhibition.title}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300"
              />

              <div className="p-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  {exhibition.date}
                </p>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 line-clamp-2">
                  {exhibition.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 line-clamp-3">
                  {exhibition.excerpt}
                </p>

                <div className="mt-6">
                  <Link
                    to={`/exhibitions/${exhibition.slug}`}
                    className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExhibitionList;
