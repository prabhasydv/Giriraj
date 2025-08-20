import { useState, useEffect } from "react";

export default function Hero() {
  const slides = [
    {
      image: "https://www.girirajflexipack.com/wp-content/uploads/2024/11/3-3.jpg",
      title: "Fast, Reliable and Secure",
      description: "We deliver top-notch packaging solutions with unmatched speed and safety.",
    },
    {
      image: "https://www.girirajflexipack.com/wp-content/uploads/2024/11/5.jpeg",
      title: "Custom Packaging for Every Need",
      description: "Tailor-made designs to protect and promote your products perfectly.",
    },
    {
      image: "https://www.girirajflexipack.com/wp-content/uploads/2024/11/1-3.jpg",
      title: "Sustainable & Eco-Friendly",
      description: "Go green with our recyclable and eco-conscious packaging solutions.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // start fade-out
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setFade(true); // fade-in new content
      }, 500); // matches fade-out duration
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative">
      {/* Container */}
      <div className="mx-auto w-full max-w-[90rem] px-5 py-16 md:px-10 md:py-24 lg:py-32">
        {/* Component */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-20 lg:grid-cols-2">
          {/* Text Content */}
          <div
            className={`max-w-[800px] lg:max-w-[900px] transition-opacity duration-500 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
          >
            <h1 className="mb-3 pb-4 text-4xl font-bold text-green-700 md:text-6xl lg:text-7xl">
              {slides[currentSlide].title}
            </h1>
            <p className="mb-6 max-w-[600px] lg:max-w-[700px] text-xl md:mb-10 lg:text-2xl">
              {slides[currentSlide].description}
            </p>
            <div className="flex items-center">
              <a
                href="#"
                className="mr-5 inline-block rounded-full bg-[#c9fd02] px-6 py-4 text-center font-bold text-black transition hover:border-black hover:bg-white md:mr-6 lg:mr-8 lg:px-8 lg:py-5 lg:text-lg"
              >
                Let's Talk
              </a>
              <a
                href="#"
                className="flex max-w-full flex-row rounded-full border border-solid border-[#636262] px-6 py-4 font-bold lg:px-8 lg:py-5 lg:text-lg"
              >
                <p>View Showreel</p>
              </a>
            </div>
          </div>

          {/* Image Content */}
          <div
            className={`transition-opacity duration-500 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slides[currentSlide].image}
              alt=""
              className="mx-auto inline-block h-full w-full max-w-[800px] lg:max-w-[900px] rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
