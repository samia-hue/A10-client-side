import React from 'react';
import img1 from '../assets/img1.jpeg';
import img2 from '../assets/img2.jpeg';
import img3 from '../assets/img3.jpeg';
import img4 from '../assets/img4.jpeg';
import img5 from '../assets/img5.jpeg';

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';


const Hero = () => {

    const slides = [
        {img:img1, text:"Bring Nature to Your Home"},
        {img:img2, text:"Bring Nature to Your Home"},
        {img:img3, text:"Bring Nature to Your Home"},
        {img:img4, text:"Bring Nature to Your Home"},
        {img:img5, text:"Bring Nature to Your Home"}
    ]


    return (
        <div>
            <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 2500 }}
      loop={true}
      spaceBetween={30}
      centeredSlides={true}
    >
      {slides.map((s, i) => (
        <SwiperSlide key={i}>
          <div className="relative">
            <img
              src={s.img}
              alt={`slide-${i}`}
              className="w-full h-[70vh] object-cover"
            />
            <h2 className="absolute bottom-10 left-10 text-4xl text-white font-bold drop-shadow-lg">
              {s.text}
            </h2>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
        </div>
    );
};

export default Hero;