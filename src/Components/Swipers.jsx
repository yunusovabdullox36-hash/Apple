import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

const Swipers = () => {
  return (
    <div className="w-[85%] mx-auto pt-15">
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="mySwiper rounded-2xl overflow-hidden shadow-xl"
      >

        {/* Slide 1 */}
        <SwiperSlide>
          <div className="w-full h-[420px]">
            <img
              src="https://samtronixguyana.com/cdn/shop/collections/iphone_16_series_1.jpg?v=1737119087"
              alt="iphone"
              className="w-full h-full object-cover"
            />
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="w-full h-[420px]">
            <img
              src="https://www.unlockbase.com/blog/wp-content/165.webp"
              alt="iphone"
              className="w-full h-full object-cover"
            />
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="w-full h-[420px]">
            <img
              src="https://www.lifewire.com/thmb/Bp6CsdMX0yqBhTlvWofWjJRAHl8=/1500x0/filters:no_upscale():max_bytes(200000):strip_icc()/iphone-16-4feff89d0733450dabd224ebe6e784c7.png"
              alt="iphone"
              className="w-full h-full object-cover"
            />
          </div>
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide>
          <div className="w-full h-[420px]">
            <img
              src="https://cubeonline.pk/cdn/shop/collections/desktop_banner.jpg?v=1741246478"
              alt="iphone"
              className="w-full h-full object-cover"
            />
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Swipers;
