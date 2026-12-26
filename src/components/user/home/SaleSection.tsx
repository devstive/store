import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Navigation,
  Pagination,
  EffectCreative,
} from "swiper/modules";
import "swiper/css/effect-creative";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


import { Link } from "react-router";
import type { SaleProduct } from "../../../types/user/home.types";

import saleBanner from "../../../images/sale-banner.jpeg";
import saleProduct1 from "../../../images/sale-product-1.jpeg";
import saleProduct2 from "../../../images/sale-product-2.jpeg";
import saleProduct3 from "../../../images/sale-product-3.jpeg";
import saleProduct4 from "../../../images/sale-product-4.jpeg";




function SaleSection() {
    const saleProducts: SaleProduct[] = [
  {
    id: 1,
    name: "Luxury Embroidered Suit",
    image: saleProduct1,
    price: 12000,
    salePrice: 8999,
    path: "/products/1",
  },
  {
    id: 2,
    name: "Lawn Suit",
    image: saleProduct2,
    price: 7000,
    salePrice: 6500,
    path: "/products/2",
  },
  {
    id: 3,
    name: "Elegant 3-Piece Suit",
    image: saleProduct3,
    price: 13000,
    salePrice: 9999,
    path: "/products/3",
  },
  {
    id: 4,
    name: "Festive Embroidered Outfit",
    image: saleProduct4,
    price: 15000,
    salePrice: 11999,
    path: "/products/4",
  },

];
  return (
    <section className="w-full bg-[#FAF8F5] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative h-[350px] overflow-hidden sm:h-[450px] lg:h-[550px]">
          <img
            src={saleBanner}
            alt="Special Sale"
            className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="max-w-xl px-5 text-center text-white">
              <p className="mb-3 text-sm tracking-[0.3em]">
                LIMITED TIME OFFER
              </p>

              <h2 className="text-4xl font-semibold tracking-wide sm:text-5xl lg:text-7xl">
                SALE IS LIVE
              </h2>

              <p className="mt-4 text-sm sm:text-base">
                Discover exclusive styles at special prices.
              </p>

              <Link
                to="/products"
                className="mt-7 inline-block bg-white px-8 py-3 text-sm font-medium tracking-wider text-[#202020] transition-colors duration-300 hover:bg-[#A66D70] hover:text-white"
              >
                SHOP SALE
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-14">
    <div className="mb-8 text-center">
        <h2 className="text-3xl font-medium tracking-wide text-[#202020]">
            EXCLUSIVE SALE
        </h2>
        <p className="mt-3 text-sm text-[#777777]">
            Shop your favorite styles at special prices.
        </p>
    </div>

    <Swiper
    modules={[Autoplay, Navigation, Pagination, EffectCreative]}
    effect="creative"
    creativeEffect={{
    limitProgress: 2,
    prev: {
        shadow: true,
        translate: ["-130%", 0, -600],
        rotate: [0, 0, -25],
        scale: 0.65,
        opacity: 0.5,
    },
    next: {
        shadow: true,
        translate: ["130%", 0, -600],
        rotate: [0, 0, 25],
        scale: 0.65,
        opacity: 0.5,
    },
}}
    slidesPerView={1}
    centeredSlides
    grabCursor
    navigation
    pagination={{ clickable: true }}
    autoplay={{
        delay: 2000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    }}
    speed={1200}
    loop
    className="sale-swiper mx-auto max-w-md
        [&_.swiper-pagination-bullet]:!bg-[#A66D70]
        [&_.swiper-pagination-bullet]:opacity-40
        [&_.swiper-pagination-bullet-active]:!opacity-100
        [&_.swiper-button-next]:!text-[#A66D70]
        [&_.swiper-button-prev]:!text-[#A66D70]"
>
        {saleProducts.map((product) => (
    <SwiperSlide key={product.id}>
        <Link
            to={product.path}
            className="group block"
        >
                <div className="relative h-[350px] overflow-hidden bg-[#F1EEEA] sm:h-[400px] lg:h-[460px] xl:h-[500px]">
                    <span className="absolute left-3 top-3 z-10 bg-[#A66D70] px-3 py-1 text-xs text-white">
                        SALE
                    </span>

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
                    <span className="text-sm font-medium text-[#A66D70]">
                        Rs. {product.salePrice.toLocaleString("en-PK")}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                        Rs. {product.price.toLocaleString("en-PK")}
                    </span>
                </div>
            </Link>
                </SwiperSlide>
        ))}
    </Swiper>
</div>
      </div>
    </section>
  );
}

export default SaleSection;
