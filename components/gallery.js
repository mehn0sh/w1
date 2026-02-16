// components/Gallery.jsx
import React from "react";
import Masonry from "react-masonry-css";
import Image from "next/image";

// ۶ عکس برای ۳ ردیف
const photos = [
  { src: "/img/5.jpg", width: 1000, height: 1300 },
  { src: "/img/1.jpg", width: 800, height: 1200 },
  { src: "/img/3.jpg", width: 1200, height: 800 },
  { src: "/img/116.jpg", width: 900, height: 1400 },
  { src: "/img/21.jpg", width: 1400, height: 900 },
  { src: "/img/99.jpg", width: 1000, height: 1300 },
];

export default function Gallery() {
  const breakpointColumnsObj = {
    default: 2, // دسکتاپ: ۲ ستون
    700: 2, // تبلت: ۲ ستون
    500: 2, // موبایل: ۱ ستون
  };

  return (
    <div className="max-w-xl mx-auto p-4 lg:max-w-6xl">
      <div className="lg:hidden">
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex gap-4"
          columnClassName="flex flex-col gap-4"
        >
          {photos.map((photo, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg relative group"
              style={{ cursor: "pointer" }}
            >
              <Image
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={`Photo ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </Masonry>
      </div>
      <div>
        <div className="max-w-6xl mx-auto p-6 hidden lg:block">
          {/* Desktop */}
          <div className="hidden md:grid grid-cols-4 gap-6 auto-rows-[250px]">

            {/* C */}
            <div className="relative rounded-xl overflow-hidden">
              <Image src={photos[0]} fill alt="" className="object-cover" />
            </div>

            {/* D */}
            <div className="relative rounded-xl overflow-hidden">
              <Image src={photos[4]} fill alt="" className="object-cover" />
            </div>

            {/* B - tall */}
            <div className="relative row-span-2 rounded-xl overflow-hidden">
              <Image src={photos[1]} fill alt="" className="object-cover" />
            </div>
            <div className="relative row-span-2 rounded-xl overflow-hidden">
              <Image src={photos[2]} fill alt="" className="object-cover" />
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <Image src={photos[3]} fill alt="" className="object-cover" />
            </div>

            {/* F */}
            <div className="relative rounded-xl overflow-hidden">
              <Image src={photos[5]} fill alt="" className="object-cover" />
            </div>
          </div>

       
        </div>
      </div>
    </div>
  );
}
