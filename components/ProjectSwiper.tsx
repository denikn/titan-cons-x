"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";

interface Project {
    title: string;
    location: string;
    type: string;
    size: string;
    image: string;
    href?: string;
}

interface ProjectSwiperProps {
    projects: Project[];
}

export default function ProjectSwiper({ projects }: ProjectSwiperProps) {
    return (
        <Swiper
            modules={[Navigation]}
            slidesPerView="auto"
            spaceBetween={30}
            grabCursor={true}
            navigation={{
                nextEl: ".next-btn",
                prevEl: ".prev-btn",
            }}
            className="projectSwiper pl-6 md:pl-12 pb-12"
        >
            {projects.map((project, index) => (
                <SwiperSlide
                    key={index}
                    className="!w-[85vw] md:!w-[600px] group cursor-none"
                >
                    {project.href ? (
                        <Link href={project.href} className="block">
                            <ProjectCard project={project} />
                        </Link>
                    ) : (
                        <ProjectCard project={project} />
                    )}
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

function ProjectCard({ project }: { project: Project }) {
    return (
        <>
            <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-none mb-6">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition duration-500 z-10"></div>
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute bottom-6 left-6 z-20">
                    <span className="text-[#D4F238] text-xs font-bold uppercase tracking-widest">
                        {project.location}
                    </span>
                </div>
            </div>
            <h3 className="text-3xl font-[family-name:var(--font-syne)] font-bold group-hover:text-[#D4F238] transition">
                {project.title}
            </h3>
            <p className="text-gray-500 mt-2">
                {project.type} • {project.size}
            </p>
        </>
    );
}
