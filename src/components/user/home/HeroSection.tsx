import {Link} from "react-router";


function HeroSection () {
    return(
        <section className="relative isolate min-h-[650px] overflow-hidden lg:min-h-[750px]">
            <video 
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
            autoPlay
            loop 
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
             poster="/images/hero-poster.jpg">
            <source  src="/images/hero-6mb.webm" type="video/webm" />
            </video>

            <div
            className="absolute inset-0 bg-black/50 z-10"
            >  {/*ye div overlay wala hai */}

            </div>
            <div 
            className="relative z-20 flex min-h-[650px] w-full  mx-auto 
            flex-col items-start justify-center px-6 text-white sm:px-10 lg:min-h-[750px] lg:px-16"
            >  {/*ye div hero ke text ka hai */}
                <p
                className="text-[#A66D70] text-xs uppercase font-semibold tracking-[0.3em] "
                >NEW SEASON — NEW YOU</p>
                <h1
                className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl"
                >
                    STYLE THAT SPEAKS. CONFIDENCE THAT LASTS.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  Discover timeless fashion pieces designed to make every moment yours.
                </p>

                <Link
                to="/products"
                className="mt-8 inline-flex items-center justify-center bg-[#A66D70] px-8 py-4 
                font-semibold tracking-wider text-white transition-colors hover:bg-[#202020]
                focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
                >
                Explore Collection
                </Link>
            </div>  
        </section>
    );
}
export default HeroSection
