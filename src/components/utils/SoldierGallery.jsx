import React, { useState } from "react";

function SoldierGallery() {
  const images = [
    { src: "image/s1.png", name: "Image 1" },
    { src: "image/s2.png", name: "Image 2" },
    { src: "image/s3.png", name: "Image 3" },
    { src: "image/s4.png", name: "Image 4" },
    { src: "image/s5.png", name: "Image 5" },
  ];

  const [fullscreenImage, setFullscreenImage] = useState(null);

  return (
    <>
      {/* Responsive grid gallery */}
      <div data-aos="fade-up" data-aos-delay="100" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map(({ src, name }, i) => (
          <div
            data-aos="fade-up"
            data-aos-delay={100 * (i + 1)} 
            key={i}
            className="relative cursor-pointer border-4 border-white overflow-hidden"
            onClick={() => setFullscreenImage(src)}
          >
            <img
              src={src}
              alt={name}
              className="w-full h-[450px] object-cover transition-transform duration-300 ease-in-out hover:scale-110"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.6)] flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-lg font-semibold tracking-wide select-none">
                View Image
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen modal */}
      {fullscreenImage && (
        <div
          onClick={() => setFullscreenImage(null)}
          className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex items-center justify-center z-50 cursor-zoom-out"
        >
          <img
            src={fullscreenImage}
            alt="Fullscreen"
            className="max-w-full max-h-full"
          />
        </div>
      )}
    </>
  );
}

export default SoldierGallery;
