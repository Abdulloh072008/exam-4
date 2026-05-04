import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import rectangle from "../../assets/img/Rectangle 72.png";
import rectangle1 from "../../assets/img/Rectangle 88.png";
import "swiper/css";
import "swiper/css/pagination";

export default function Swipers() {
  const images = [rectangle, rectangle1, rectangle, rectangle, rectangle, rectangle];

  return (
    <div className="py-10">
      <Swiper modules={[Autoplay, Pagination]} spaceBetween={20} slidesPerView={1.2} centeredSlides={true} loop={true} autoplay={{ delay: 2500, disableOnInteraction: false }} pagination={{ clickable: true }} breakpoints={{ 768: { slidesPerView: 1.5 } }}>
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            {({ isActive }) => (
              <img src={img} alt="house" className={`rounded-lg h-130 object-cover mx-auto transition-all duration-500 w-250 ${isActive ? "blur-0 opacity-100" : "blur-xs opacity-100"}`} />
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}