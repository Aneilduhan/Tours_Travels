"use client";
import Image from "next/image";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation"

const slides = [
  {
    imageUrl:
      "https://images.unsplash.com/photo-1772639340183-150d399c2085?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGtlZGFybmF0aCUyMHRlbXBsZXxlbnwwfDB8MHx8fDA%3D",
    title: "Kedarnath",
    subTitle: "Uttarakhand, India",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWdyYXxlbnwwfHwwfHx8MA%3D%3D",
    title: "Taj Mahal",
    subTitle: "Agra, India",
  },
  {
    imageUrl:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWElMjBnYXRlfGVufDB8fDB8fHww",
    title: "India Gate",
    subTitle: "Delhi, India",
  },
  {
    imageUrl:
      "https://media.istockphoto.com/id/537988165/photo/varanasi.webp?a=1&b=1&s=612x612&w=0&k=20&c=12qNJSzaD01LG-v0C0VZhv6tp7HTLnGtBK-a0rvpRiw=",
    title: "Kashi",
    subTitle: "Uttar Pardesh, India",
  },
  {
    imageUrl:
      "https://media.istockphoto.com/id/504746394/photo/awsome-sikh-golden-temple-at-night-amritsar-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=SYWu36GX3_HgL2t17HxlI1qV-zb5xzArsxVVfYkxYL8=",
    title: "Golden Temple",
    subTitle: "Punjab, India",
  },
  {
    imageUrl:
      "https://images.unsplash.com/flagged/photo-1586176182329-f901b80d3bd0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHVzaGthcnxlbnwwfHwwfHx8MA%3D%3D",
    title: "Pushkar",
    subTitle: "Rajastan, India",
  },
];

export default function Slider() {
  return (
    <>
      <Swiper
        spaceBetween={50}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper relative"
      >
        {slides.map((placeObj, i) => (
          <SwiperSlide key={i}>
            <Image
              src={placeObj.imageUrl}
              alt={placeObj.title}
              width={600}
              quality={100}
              height={600}
              loading="lazy"
              className="w-full h-125 object-cover"
            />
            <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
            <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center text-center">
              <h2 className="sm:text-3xl md:text-8xl font-bold text-white text-center inline-flex items-center justify-center">
                {placeObj.title}
              </h2>
              <p className="text-4xl font-bold text-white text-center">
                {placeObj.subTitle}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
