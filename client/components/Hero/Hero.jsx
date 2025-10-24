"use client";

import "./Hero.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { sliderItems } from "@/data";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="hero">
      <Swiper
        loop={true}
        modules={[Navigation, Scrollbar, A11y]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
      >
        {sliderItems.map((item) => (
          <SwiperSlide key={item.id}>
            <div
              key={item.id}
              className="hero__slide"
              style={{ backgroundColor: `#${item.bg}` }}
            >
              <div className="hero__slide-left">
                <Image
                  className="hero__slide-img"
                  src={item.img}
                  alt="slider-image"
                  fill
                />
              </div>
              <div className="hero__slide-right">
                <h1>{item.title}</h1>
                <p>{item.desc}</p>
                <button>SHOW NOW</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
