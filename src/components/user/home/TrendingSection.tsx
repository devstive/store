import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Navigation,
  Pagination,
  EffectCoverflow,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

import { Link } from "react-router";
import type { TrendingProduct } from "../../../types/user/home.types";

import trending1 from "../../../images/trending-1.jpeg";
import trending2 from "../../../images/trending-2.jpeg";
import trending3 from "../../../images/trending-3.jpeg";
import trending4 from "../../../images/trending-4.jpeg";

function TrendingSection() {
  const trendingProducts: TrendingProduct[] = [
    {
      id: 1,
      name: "Embroidered Lawn Suit",
      image: trending1,
      price: 8500,
      salePrice: 7200,
      path: "/products/1",
    },
    {
      id: 2,
      name: "Elegant 3-Piece Suit",
      image: trending2,
      price: 9200,
      path: "/products/2",
    },
    {
      id: 3,
      name: "Printed Summer Suit",
      image: trending3,
      price: 7800,
      salePrice: 6500,
      path: "/products/3",
    },
    {
      id: 4,
      name: "Festive Embroidered Outfit",
      image: trending4,
      price: 12500,
      path: "/products/4",
    },
  ];
  return (
    <section className="w-full bg-[#FAF8F5] px-6 py-16">
      <div className="mx-auto mb-10 max-w-7xl text-center">
        <h2 className="text-3xl font-medium tracking-wide text-[#202020] md:text-4xl">
          TRENDING NOW
        </h2>
        <p className="mt-3 text-sm text-[#777777] md:text-base">
          Discover the styles everyone is loving right now.
        </p>
      </div>

      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectCoverflow]}
        effect="coverflow"
        centeredSlides={true}
        grabCursor={true}
        slidesPerView={1.2}
        spaceBetween={20}
        coverflowEffect={{
          rotate: 25,
          stretch: 0,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
          reverseDirection: true,
        }}
        speed={1000}
        loop
        className="trending-swiper
    [&_.swiper-pagination-bullet]:!bg-[#A66D70]
    [&_.swiper-pagination-bullet]:opacity-40
    [&_.swiper-pagination-bullet-active]:!opacity-100
    [&_.swiper-button-next]:!text-[#A66D70]
    [&_.swiper-button-prev]:!text-[#A66D70]"
      >
        {trendingProducts.map((product) => (
          <SwiperSlide key={product.id} className="group/slide">
            <Link to={product.path} className="group block">
              <div className="relative h-[350px] overflow-hidden bg-[#F1EEEA] sm:h-[400px] lg:h-[460px] xl:h-[500px]">
                {product.salePrice && (
                  <span className="absolute left-3 top-3 bg-[#A66D70] px-3 py-1 text-xs text-white">
                    SALE
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-3 text-sm font-medium text-[#202020]">
                {product.name}
              </h3>

              <div className="mt-2 flex items-center gap-2">
                {product.salePrice ? (
                  <>
                    <span className="text-sm font-medium text-[#A66D70]">
                      Rs. {product.salePrice.toLocaleString("en-PK")}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                      Rs. {product.price.toLocaleString("en-PK")}
                    </span>
                  </>
                ) : (
                  <span className="text-sm font-medium text-[#202020]">
                    Rs. {product.price.toLocaleString("en-PK")}
                  </span>
                )}
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
export default TrendingSection;
