import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function App() {
  return (
    <div className="app-container">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        navigation
        pagination={{ clickable: true }}
      >
        <SwiperSlide>
          <img src="https://picsum.photos/id/1015/400/300" alt="Slide 1" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1016/400/300" alt="Slide 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1018/400/300" alt="Slide 3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1020/400/300" alt="Slide 4" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1024/400/300" alt="Slide 5" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1025/400/300" alt="Slide 6" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}