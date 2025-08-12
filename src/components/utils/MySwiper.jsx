import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Scrollbar, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function MySwiper() {
  return (
    <div data-aos="zoom-in" data-aos-delay="400" className="max-w-7xl mx-auto px-4 mt-[40px]">
      <Swiper
        slidesPerView={1}
        slidesPerGroup={1}
        grabCursor={true}
        keyboard={{ enabled: true }}
        breakpoints={{
          480: { slidesPerView: 1, slidesPerGroup: 1 },
          769: { slidesPerView: 2, slidesPerGroup: 2 },
          1024: { slidesPerView: 3, slidesPerGroup: 3 },
        }}
        scrollbar={{ draggable: true }}
        // navigation={true}
        pagination={{ clickable: true }}
        modules={[Keyboard, Scrollbar, Navigation, Pagination]}
        className="mySwiper"
      >
        {[
          "p1.png",
          "p2.png",
          "p3.png",
          "p4.png",
          "p5.png",
          "p6.png",
          "p7.png",
          "p8.png",
          "p9.png",
        ].map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={`image/${img}`}
              alt={`Slide ${i + 1}`}
              className="w-full h-[480px] shadow-m object-cover"
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
