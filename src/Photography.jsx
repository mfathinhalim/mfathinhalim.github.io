
"use client";

import { useState } from "react";

function Photography() {
  const photographys = [
    "/Fathins/sigma.jpg",
    "/Fathins/Fathin.jpg",
    "/Fathins/Fathin (7).jpg",
    "/Fathins/Fathin (5).png",
    "/Fathins/banner.jpg",
    "/Fathins/Fathin (2).png",
    "/Fathins/Fathin (3).png",
    "/Fathins/Fathin (6).png",
    "/Photography/image (3).jpg",
    "/Fathins/image-82.webp",
    "/Fathins/Fathin (1).png",
    "/Photography/image (5).jpg",
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  // Custom asymmetric gallery layout
  const patterns = [
    "col-span-1 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-2",
  ];

  return (
    <section id="gallery" className="relative w-full min-h-screen overflow-hidden py-24 px-5 md:px-12">

      {/* Header */}
      <div className="relative max-w-7xl mx-auto mb-5">

        <div className="flex flex-col md:flex-row md:items-end justify-center gap-8 text-zinc-600 dark:text-zinc-400">

          <div>
                  <h3
        data-aos="fade-up"
        data-aos-easing="linear"
        data-aos-duration={1000}
        className="text-5xl my-3 dark:text-white"
        style={{ fontWeight: "bold" }}
      >
        Gallery
      </h3>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}

{/* Gallery Grid */}
<div className="relative max-w-7xl mx-auto">

  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">

    {photographys.map((image, index) => {
      const layouts = [
        "col-span-1 md:col-span-2",
        "col-span-1",
        "col-span-1",
        "col-span-1",
        "col-span-1 md:col-span-2",
        "col-span-1",
        "col-span-1",
        "col-span-1",
      ];

      return (
        <div
          key={image}
          onClick={() => setSelectedImage(image)}
          className={`
            relative group overflow-hidden bg-[#181816]
            cursor-zoom-in
            ${layouts[index % layouts.length]}
          `}
        >
          <div className="relative w-full h-[220px] md:h-[300px] overflow-hidden">
            <img
              src={image}
              alt={`Photography ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-75"
            />
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-5 bg-gradient-to-t from-black/70 to-transparent">

            <span className="text-[10px] tracking-[0.3em] uppercase text-white/70">
              Photograph
            </span>

            <span className="font-serif italic text-xl text-white mt-1">
              No. {String(index + 1).padStart(2, "0")}
            </span>

          </div>
        </div>
      );
    })}

  </div>

</div>


      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-5 md:p-12"
          onClick={() => setSelectedImage(null)}
        >

          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-8 text-white text-4xl hover:text-[#c4a77d] transition-colors"
            aria-label="Close image"
          >
            ×
          </button>

          {/* Selected image */}
          <img
            src={selectedImage}
            alt="Selected photograph"
            className="max-w-full max-h-[85vh] object-contain animate-in fade-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          />

        </div>
      )}

    </section>
  );
}

export default Photography;
