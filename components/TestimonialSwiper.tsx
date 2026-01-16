"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft } from "@fortawesome/free-solid-svg-icons";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface Testimonial {
    quote: string;
    name: string;
    title: string;
    image: string;
}

interface TestimonialSwiperProps {
    testimonials: Testimonial[];
}

export default function TestimonialSwiper({
    testimonials,
}: TestimonialSwiperProps) {
    return (
        <Swiper
            modules={[Pagination, Autoplay, EffectFade]}
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ el: ".swiper-pagination", clickable: true }}
            className="testimonialSwiper relative"
        >
            {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                    <div className="flex flex-col items-center">
                        <FontAwesomeIcon
                            icon={faQuoteLeft}
                            className="text-6xl text-white/10 mb-8"
                        />
                        <h3 className="text-xl md:text-3xl font-[family-name:var(--font-syne)] leading-relaxed mb-10 text-white text-center">
                            &quot;{testimonial.quote}&quot;
                        </h3>
                        <div className="flex items-center gap-4">
                            <img
                                src={testimonial.image}
                                alt={testimonial.name}
                                className="w-14 h-14 rounded-full grayscale border-2 border-[#2a2a2a]"
                            />
                            <div className="text-left">
                                <p className="font-bold text-white text-lg">
                                    {testimonial.name}
                                </p>
                                <p className="text-xs text-[#D4F238] uppercase tracking-widest">
                                    {testimonial.title}
                                </p>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
            <div className="swiper-pagination !bottom-[-3rem]"></div>
        </Swiper>
    );
}
