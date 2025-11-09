import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import Slide1 from "../../assets/home/slide1.jpg";
import Slide2 from "../../assets/home/slide2.jpg";
import Slide3 from "../../assets/home/slide3.jpg";
import Slide4 from "../../assets/home/slide4.jpg";
import Slide5 from "../../assets/home/slide5.jpg";

// import required modules
import { Pagination, Autoplay } from "swiper/modules";
import SectionTitle from "../Reuseable/SectionTitle";

export default function OrderOnlineSlider() {
  return (
    <>
      <div className="py-10 max-w-4xl m-auto px-3">

        <SectionTitle
          subHeading={"--- From 11:00am to 10:00pm ---"}
          heading={"ORDER ONLINE"}
          
        ></SectionTitle>


        <Swiper
          slidesPerView={3}
          spaceBetween={5}
          loop={true}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper "
        >
          <SwiperSlide className="">
            <img className="w-full  " src={Slide1} alt="" />
          </SwiperSlide>

          <SwiperSlide>
            <img className="w-full " src={Slide2} alt="" />
          </SwiperSlide>

          <SwiperSlide>
            <img className="w-full " src={Slide3} alt="" />
          </SwiperSlide>

          <SwiperSlide>
            <img className="w-full " src={Slide4} alt="" />
          </SwiperSlide>

          <SwiperSlide>
            <img className="w-full " src={Slide5} alt="" />
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
}
