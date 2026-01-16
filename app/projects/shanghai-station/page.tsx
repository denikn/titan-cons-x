"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import SimpleFooter from "@/components/SimpleFooter";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function ShanghaiStationPage() {
    const counterRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        counterRefs.current.forEach((counter) => {
            if (counter) {
                const target = parseInt(counter.getAttribute("data-target") || "0");
                gsap.to(counter, {
                    scrollTrigger: {
                        trigger: counter,
                        start: "top 85%",
                        once: true,
                    },
                    innerText: target,
                    duration: 2,
                    snap: { innerText: 1 },
                    ease: "power2.out",
                });
            }
        });
    }, []);

    return (
        <>
            <Loader text1="PROJECT" text2="LOADED" />
            <CustomCursor />
            <Navbar variant="back" backHref="/" backLabel="Back to Home" />

            {/* Hero Section */}
            <header className="relative h-[80vh] w-full flex flex-col justify-end pb-24 px-6 md:px-12 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
                    <img
                        src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2670&auto=format&fit=crop"
                        alt="Shanghai High-Speed Rail Station"
                        className="w-full h-full object-cover parallax-img scale-110"
                    />
                </div>

                <div className="relative z-20 max-w-7xl mx-auto w-full">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                        <div>
                            <span className="text-[#D4F238] font-mono text-sm mb-4 block">
                                PROJECT #105
                            </span>
                            <h1 className="text-5xl md:text-8xl font-[family-name:var(--font-syne)] font-bold uppercase leading-none">
                                Shanghai <br />
                                <span className="text-gray-500">Station</span>
                            </h1>
                        </div>
                        <div className="mb-2">
                            <p className="text-white max-w-md text-sm leading-relaxed border-l border-white/30 pl-4">
                                A futuristic high-speed rail terminus serving as the southern
                                gateway for the Shanghai-Hangzhou corridor, accommodating
                                500,000 passengers daily.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Stats Section */}
            <section className="border-y border-white/10 bg-[#0f0f0f]">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
                    {[
                        { label: "Client", value: "China Rail Corp" },
                        { label: "Location", value: "Shanghai, CN" },
                        { label: "Capacity", value: "500K Daily" },
                        { label: "Completion", value: "2025" },
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className="p-6 md:p-10 group hover:bg-white/5 transition duration-500"
                        >
                            <span className="block text-gray-500 text-xs uppercase tracking-widest mb-2 font-mono">
                                {stat.label}
                            </span>
                            <span className="block text-xl font-bold text-white group-hover:text-[#D4F238] transition">
                                {stat.value}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Challenge Section */}
            <section className="py-24 px-6 md:px-12 relative">
                <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-4">
                        <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4 sticky top-32">
                            The Challenge
                        </h3>
                    </div>
                    <div className="lg:col-span-8">
                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-syne)] font-bold leading-tight mb-8">
                            Building the future of <br />
                            rail transportation.
                        </h2>
                        <div className="prose prose-invert prose-lg text-gray-400">
                            <p>
                                The Shanghai South Station project required creating a
                                multi-modal transportation hub capable of handling half a
                                million passengers daily while seamlessly integrating with
                                Metro, bus, and autonomous vehicle networks.
                            </p>
                            <p>
                                Our team designed a{" "}
                                <span className="text-white">flowing roof structure</span>{" "}
                                spanning 280 meters without internal supports, inspired by
                                traditional Chinese wave motifs. The station&apos;s{" "}
                                <span className="text-white">
                                    AI-powered crowd management system
                                </span>{" "}
                                dynamically adjusts signage, lighting, and climate control based
                                on real-time passenger density.
                            </p>
                        </div>
                        <div className="mt-12 grid grid-cols-2 gap-8">
                            <div>
                                <div
                                    ref={(el) => {
                                        counterRefs.current[0] = el;
                                    }}
                                    data-target="280"
                                    className="text-4xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]"
                                >
                                    0
                                </div>
                                <p className="text-xs text-gray-500 uppercase mt-2">
                                    Meter Roof Span
                                </p>
                            </div>
                            <div>
                                <div
                                    ref={(el) => {
                                        counterRefs.current[1] = el;
                                    }}
                                    data-target="24"
                                    className="text-4xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]"
                                >
                                    0
                                </div>
                                <p className="text-xs text-gray-500 uppercase mt-2">
                                    Rail Platforms
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Width Image */}
            <section className="w-full h-[60vh] md:h-[80vh] overflow-hidden relative">
                <img
                    src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2670&auto=format&fit=crop"
                    alt="Station Interior"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
                />
                <div className="absolute bottom-12 left-12 bg-black/50 backdrop-blur-md px-6 py-3 border border-white/10 rounded-full">
                    <span className="text-xs font-mono text-[#D4F238]">
                        PHASE 04: SYSTEMS INTEGRATION
                    </span>
                </div>
            </section>

            {/* Execution Section */}
            <section className="py-24 px-6 md:px-12 bg-[#0f0f0f]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-4 order-2 lg:order-1">
                        <img
                            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1000&auto=format&fit=crop"
                            alt="Rail Platform"
                            className="w-full h-[500px] object-cover rounded-sm grayscale hover:grayscale-0 transition duration-500"
                        />
                        <div className="mt-4 text-xs font-mono text-gray-500 flex justify-between">
                            <span>FIG 2.1 - PLATFORM DESIGN</span>
                            <span>CRH CERTIFIED</span>
                        </div>
                    </div>
                    <div className="lg:col-span-8 order-1 lg:order-2">
                        <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
                            The Execution
                        </h3>
                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-syne)] font-bold leading-tight mb-8">
                            Speed, scale, and <br />
                            technological integration.
                        </h2>
                        <ul className="space-y-8 border-l border-white/10 pl-8">
                            {[
                                {
                                    title: "Parametric Steel Roof",
                                    desc: "Advanced computational modeling created the flowing roof form using 15,000 unique steel nodes.",
                                },
                                {
                                    title: "Seismic Isolation Base",
                                    desc: "The entire station rests on 800 isolator bearings, protecting against earthquakes up to magnitude 8.0.",
                                },
                                {
                                    title: "Zero-Emission Systems",
                                    desc: "Fully electric operations with 40,000 sqm of building-integrated photovoltaics generating 15MW peak.",
                                },
                            ].map((item, index) => (
                                <li key={index} className="relative">
                                    <span
                                        className={`absolute -left-[37px] top-1 w-4 h-4 bg-[#0f0f0f] border rounded-full ${index === 0 ? "border-[#D4F238]" : "border-gray-600"
                                            }`}
                                    ></span>
                                    <h4 className="text-xl font-bold text-white mb-2">
                                        {item.title}
                                    </h4>
                                    <p className="text-gray-400">{item.desc}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-24 px-6 md:px-12 bg-black">
                <div className="max-w-7xl mx-auto mb-12 flex justify-between items-end">
                    <h2 className="text-4xl font-[family-name:var(--font-syne)] font-bold">
                        Project Gallery
                    </h2>
                    <span className="text-xs font-mono text-[#D4F238]">15 IMAGES</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto h-auto md:h-[800px]">
                    <div className="md:row-span-2 group overflow-hidden relative cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop"
                            alt="Gallery 1"
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                        />
                    </div>
                    <div className="group overflow-hidden relative cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=800&auto=format&fit=crop"
                            alt="Gallery 2"
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                        />
                    </div>
                    <div className="group overflow-hidden relative cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1527684651001-731c474bbb5a?q=80&w=800&auto=format&fit=crop"
                            alt="Gallery 3"
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                        />
                    </div>
                    <div className="md:col-span-2 group overflow-hidden relative cursor-pointer">
                        <img
                            src="https://images.unsplash.com/photo-1517732306149-e8f829eb588a?q=80&w=1200&auto=format&fit=crop"
                            alt="Gallery 4"
                            className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                        />
                    </div>
                </div>
            </section>

            {/* Next Project Section */}
            <section className="h-[60vh] relative group overflow-hidden border-t border-white/20">
                <Link href="/projects/obsidian-tower" className="block w-full h-full relative hover-trigger">
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://cdn.britannica.com/37/135437-050-A12461CC/Burj-Khalifa-world-Sheikh-Khalifah-ibn-Zayid-2010.jpg"
                            alt="The Obsidian Tower"
                            className="w-full h-full object-cover opacity-30 group-hover:opacity-60 group-hover:scale-105 transition duration-700"
                        />
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center">
                        <p className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
                            Next Project
                        </p>
                        <h2 className="text-5xl md:text-9xl font-[family-name:var(--font-syne)] font-bold uppercase text-outline group-hover:text-white transition duration-500">
                            Obsidian Tower
                        </h2>
                        <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition translate-y-4 group-hover:translate-y-0">
                            <span className="text-sm font-bold uppercase tracking-widest">
                                View Case Study
                            </span>
                            <span>→</span>
                        </div>
                    </div>
                </Link>
            </section>

            <SimpleFooter
                backgroundText="SHANGHAI"
                links={[
                    { label: "Home", href: "/" },
                    { label: "Projects", href: "/#projects" },
                    { label: "Contact", href: "/contact" },
                ]}
            />
        </>
    );
}
