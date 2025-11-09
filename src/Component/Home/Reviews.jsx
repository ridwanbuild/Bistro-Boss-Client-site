import React, { useEffect, useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import SectionTitle from "../Reuseable/SectionTitle";
import { FaQuoteLeft } from "react-icons/fa";

export default function Reviews() {
  const [review, setReview] = useState([]);

  useEffect(() => {
    fetch("https://bistro-boss-two-user.vercel.app/reviews")
      .then((res) => res.json())
      .then((data) => setReview(data))
      .catch((error) => {
        console.log("this is error from review page", error);
      });
  }, []);

  return (
    <>
      <div className="container lg:pb-10 m-auto px-3">

            <SectionTitle
            subHeading={'--- What Our Clients Say ---'}
            heading={'TESTIMONIALS'}
            >

            </SectionTitle>


        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          loop={review.length > 1}
          centeredSlides={true}
        autoplay={{
            delay:2500,
            disableOnInteraction: false
          }}
          pagination={{
            clickable: true,
          }}
         
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
          {review.map((item) => (
            <SwiperSlide key={item._id}>

              <div className="flex items-center space-y-3 justify-center flex-col">
                <p className="font-semibold text-3xl"> {item.name} </p>
                <p className="text-4xl"><FaQuoteLeft /></p>
                <p className="text-gray-800 text-sm text-center lg:max-w-3xl"> {item.details} </p>
                <p className="text-2xl"> {item.stars} </p>
              </div>

            </SwiperSlide>
          ))}
        </Swiper>



      </div>
    </>
  );
}
