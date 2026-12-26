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



import {Link} from "react-router";

import type { HomeCategory } from "../../../types/user/home.types";
import newArrivals from "../../../images/new-arrivals.jpeg";
import readyToWear from "../../../images/ready-to-wear.jpeg";
import seasonalEdit from "../../../images/seasonal-edit.jpeg";
import tehwaarEKhaas from "../../../images/tehwaar-e-khaas.jpeg";

const categories: HomeCategory[] = [
    {
        id:1,
    title:"NEW ARRIVALS",
    image:newArrivals,
    alt:"Latest women's fashion collection",
    path:"/new-arrivals",
    },
    {
        id:2,
        title:"READY TO WEAR",
        image:readyToWear,
        alt:"Elegant ready to wear women's outfits",
        path:"/ready-to-wear",
    },
    {

        id:3,
        title:"SEASONAL EDIT",
        image:seasonalEdit,
        alt:"Women's seasonal fashion collection",
        path:"/seasonal-edit",
    },
    {

        id:4,
        title:"TEHWAAR-E-KHAAS",
        image:tehwaarEKhaas,
        alt:"Traditional festive women's outfits",
        path:"/tehwaar-e-khaas",
    },

];

function CategoriesSection () {
    
    return (

        <section className="w-full bg-[#FAF8F5] px-6 py-16">

            <div className="mx-auto mb-10 max-w-7xl text-center">
                <h2 className="text-3xl font-medium tracking-wide text-[#202020] md:text-4xl">
                    EXPLORE OUR COLLECTIONS
                </h2>

                <p className="mt-3 text-sm text-[#777777] md:text-base">
                    Discover styles made for every occasion.
                </p>    

            </div>



            <Swiper  className="categories-swiper
            [&_.swiper-pagination-bullet]:!bg-[#A66D70]
            [&_.swiper-pagination-bullet]:opacity-40
            [&_.swiper-pagination-bullet-active]:!opacity-100
            [&_.swiper-button-next]:!text-[#A66D70]
            [&_.swiper-button-prev]:!text-[#A66D70]
            "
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
                slideShadows: true,
            }}
            breakpoints={{
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            }}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
                delay: 2000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            }}
            speed={1000}
            loop
            >
                {categories.map((category) => (
                    <SwiperSlide key={category.id} className="group/slide">
                         <Link to={category.path}>
                                <div className="relative h-[350px] overflow-hidden sm:h-[400px]
                                 lg:h-[460px] xl:h-[500px]">
                                <img src={category.image} 
                                     alt={category.alt} 
                                     className="h-full w-full object-cover transition-transform 
                                     duration-1000 ease-[cubic-bezier(0.2,0.7,0.3,1)] group-hover/slide:scale-110"
                                     />
            
                                     <div className="absolute inset-0 bg-gradient-to-t from-black/70
                                      via-black/10 to-transparent" />
                
                                     <h3 className="absolute bottom-8 left-6 text-xl font-medium 
                                     tracking-[0.2em] text-white">
                                        {category.title}
                                    </h3>
                            </div>
                            </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
                
        </section>

    );
}
export default CategoriesSection;