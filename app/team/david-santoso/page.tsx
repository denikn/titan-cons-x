"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCertificate } from "@fortawesome/free-solid-svg-icons";

import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import SimpleFooter from "@/components/SimpleFooter";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function DavidSantosoPage() {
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
            <Loader text1="PERSONNEL" text2="DATA" />
            <CustomCursor />
            <Navbar variant="back" backHref="/#team" backLabel="Back to Team" />

            {/* Hero Section */}
            <header className="relative h-[85vh] w-full flex flex-col justify-end pb-24 px-6 md:px-12 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
                    <img
                        src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2670&auto=format&fit=crop"
                        alt="David Santoso"
                        className="w-full h-full object-cover object-top parallax-img scale-110 grayscale hover:grayscale-0 transition duration-1000"
                    />
                </div>

                <div className="relative z-20 max-w-7xl mx-auto w-full">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                        <div>
                            <span className="text-[#D4F238] font-mono text-sm mb-4 block tracking-widest">
                                ID: ENG-003 // ENGINEERING BOARD
                            </span>
                            <h1 className="text-5xl md:text-8xl font-[family-name:var(--font-syne)] font-bold uppercase leading-none">
                                David <br />
                                <span className="text-gray-500">Santoso</span>
                            </h1>
                        </div>
                        <div className="mb-2">
                            <p className="text-white max-w-md text-sm leading-relaxed border-l border-white/30 pl-4">
                                &quot;Engineering is about solving problems that others say are impossible. Every constraint is an opportunity.&quot;
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Stats Section */}
            <section className="border-y border-white/10 bg-[#0f0f0f]">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
                    {[
                        { label: "Role", value: "Chief Engineer" },
                        { label: "Education", value: "Ph.D Structural Eng." },
                        { label: "Experience", value: "22 Years" },
                        { label: "Status", value: "Active", isActive: true },
                    ].map((stat, index) => (
                        <div
                            key={index}
                            className="p-6 md:p-10 group hover:bg-white/5 transition duration-500"
                        >
                            <span className="block text-gray-500 text-xs uppercase tracking-widest mb-2 font-mono">
                                {stat.label}
                            </span>
                            <span
                                className={`block text-xl font-bold transition flex items-center gap-2 ${stat.isActive
                                    ? "text-[#D4F238] group-hover:text-white"
                                    : "text-white group-hover:text-[#D4F238]"
                                    }`}
                            >
                                {stat.isActive && (
                                    <span className="w-2 h-2 bg-[#D4F238] rounded-full animate-pulse"></span>
                                )}
                                {stat.value}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-24 px-6 md:px-12 relative">
                <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-4">
                        <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4 sticky top-32">
                            The Expertise
                        </h3>
                    </div>
                    <div className="lg:col-span-8">
                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-syne)] font-bold leading-tight mb-8">
                            Master of seismic <br />
                            engineering solutions.
                        </h2>
                        <div className="prose prose-invert prose-lg text-gray-400">
                            <p>
                                David Santoso earned his doctorate from Tokyo Institute of
                                Technology, specializing in earthquake-resistant structures. He
                                spent a decade in Japan perfecting base isolation systems before
                                bringing his expertise back to Indonesia.
                            </p>
                            <p>
                                His innovations in{" "}
                                <span className="text-white">hybrid damping systems</span> have
                                been adopted as industry standards across Southeast Asia. Under
                                his guidance, every Titan high-rise exceeds seismic safety codes
                                by a minimum of 200%.
                            </p>
                        </div>
                        <div className="mt-12 grid grid-cols-2 gap-8">
                            <div>
                                <div
                                    ref={(el) => {
                                        counterRefs.current[0] = el;
                                    }}
                                    data-target="78"
                                    className="text-4xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]"
                                >
                                    0
                                </div>
                                <p className="text-xs text-gray-500 uppercase mt-2">
                                    Structures Engineered
                                </p>
                            </div>
                            <div>
                                <div
                                    ref={(el) => {
                                        counterRefs.current[1] = el;
                                    }}
                                    data-target="0"
                                    className="text-4xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]"
                                >
                                    0
                                </div>
                                <p className="text-xs text-gray-500 uppercase mt-2">
                                    Structural Failures
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Width Image */}
            <section className="w-full h-[50vh] md:h-[70vh] overflow-hidden relative group">
                <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop"
                    alt="Construction Site"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition duration-500"></div>
                <div className="absolute bottom-12 right-12 bg-black/50 backdrop-blur-md px-6 py-3 border border-white/10 rounded-full">
                    <span className="text-xs font-mono text-[#D4F238]">
                        SITE INSPECTION: FOUNDATION WORKS
                    </span>
                </div>
            </section>

            {/* Competencies Section */}
            <section className="py-24 px-6 md:px-12 bg-[#0f0f0f]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-4 order-2 lg:order-1">
                        <div className="bg-black border border-white/10 p-8 rounded-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-20">
                                <FontAwesomeIcon
                                    icon={faCertificate}
                                    className="text-6xl text-white"
                                />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-6">
                                Affiliations
                            </h4>
                            <ul className="space-y-4 text-sm text-gray-400 font-mono">
                                <li className="flex items-center gap-3">
                                    <FontAwesomeIcon icon={faCheck} className="text-[#D4F238]" />
                                    Structural Engineers Association
                                </li>
                                <li className="flex items-center gap-3">
                                    <FontAwesomeIcon icon={faCheck} className="text-[#D4F238]" />
                                    Japan Society of Seismic
                                </li>
                                <li className="flex items-center gap-3">
                                    <FontAwesomeIcon icon={faCheck} className="text-[#D4F238]" />
                                    Professional Engineer (PE)
                                </li>
                            </ul>
                            <div className="mt-8 pt-8 border-t border-white/10">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/d/d5/JohnHancocksSignature.svg"
                                    alt="Signature"
                                    className="h-12 w-auto invert opacity-50"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-8 order-1 lg:order-2">
                        <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
                            Core Competencies
                        </h3>
                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-syne)] font-bold leading-tight mb-8">
                            Structural Engineering <br />& Innovation.
                        </h2>
                        <ul className="space-y-8 border-l border-white/10 pl-8">
                            {[
                                {
                                    title: "Seismic Engineering",
                                    desc: "World-class expertise in base isolation, tuned mass dampers, and viscous energy dissipation systems.",
                                },
                                {
                                    title: "Deep Foundation Systems",
                                    desc: "Pioneered innovative bored pile techniques for soft soil conditions common in Indonesian reclaimed land.",
                                },
                                {
                                    title: "BIM Integration",
                                    desc: "Champion of 5D BIM implementation for structural engineering, enabling real-time clash detection.",
                                },
                            ].map((item, index) => (
                                <li key={index} className="relative group">
                                    <span
                                        className={`absolute -left-[37px] top-1 w-4 h-4 bg-[#0f0f0f] border rounded-full transition ${index === 0
                                            ? "border-[#D4F238] group-hover:bg-[#D4F238]"
                                            : "border-gray-600 group-hover:border-[#D4F238]"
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

            {/* Projects Led Section */}
            <section className="py-24 px-6 md:px-12 bg-black">
                <div className="max-w-7xl mx-auto mb-12 flex justify-between items-end">
                    <h2 className="text-4xl font-[family-name:var(--font-syne)] font-bold">
                        Projects Engineered
                    </h2>
                    <span className="text-xs font-mono text-[#D4F238]">
                        SELECTED WORKS
                    </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto h-auto md:h-[600px]">
                    <div className="md:row-span-2 md:col-span-2 group overflow-hidden relative cursor-pointer">
                        <Link href="/projects/obsidian-tower" className="block w-full h-full">
                            <img
                                src="https://cdn.britannica.com/37/135437-050-A12461CC/Burj-Khalifa-world-Sheikh-Khalifah-ibn-Zayid-2010.jpg"
                                alt="The Obsidian Tower"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                            />
                            <div className="absolute bottom-0 left-0 p-8 z-10">
                                <h3 className="text-3xl font-bold text-white mb-1">
                                    The Obsidian Tower
                                </h3>
                                <p className="text-[#D4F238] text-xs font-mono">LEAD STRUCTURAL ENGINEER</p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition"></div>
                        </Link>
                    </div>
                    <div className="group overflow-hidden relative cursor-pointer">
                        <Link href="/projects/shanghai-station" className="block w-full h-full">
                            <img
                                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop"
                                alt="Shanghai Station"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                            />
                            <div className="absolute bottom-0 left-0 p-6 z-10">
                                <h3 className="text-xl font-bold text-white mb-1">Shanghai Station</h3>
                                <p className="text-[#D4F238] text-xs font-mono">SEISMIC CONSULTANT</p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition"></div>
                        </Link>
                    </div>
                    <div className="group overflow-hidden relative cursor-pointer">
                        <Link href="/projects/nexus-hub" className="block w-full h-full">
                            <img
                                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop"
                                alt="Nexus Hub"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                            />
                            <div className="absolute bottom-0 left-0 p-6 z-10">
                                <h3 className="text-xl font-bold text-white mb-1">Nexus Hub</h3>
                                <p className="text-[#D4F238] text-xs font-mono">FOUNDATION ENGINEER</p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition"></div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Next Profile Section */}
            <section className="h-[50vh] relative group overflow-hidden border-t border-white/20">
                <Link href="/team/michael-chen" className="block w-full h-full relative hover-trigger">
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2670&auto=format&fit=crop"
                            alt="Michael Chen"
                            className="w-full h-full object-cover object-top opacity-30 group-hover:opacity-60 group-hover:scale-105 transition duration-700 grayscale"
                        />
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center">
                        <p className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
                            Next Profile
                        </p>
                        <h2 className="text-5xl md:text-8xl font-[family-name:var(--font-syne)] font-bold uppercase text-outline group-hover:text-white transition duration-500">
                            Michael <br />
                            Chen
                        </h2>
                        <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition translate-y-4 group-hover:translate-y-0">
                            <span className="text-sm font-bold uppercase tracking-widest">
                                View Profile
                            </span>
                            <span>→</span>
                        </div>
                    </div>
                </Link>
            </section>

            <SimpleFooter
                backgroundText="ENGINEER"
                links={[
                    { label: "Home", href: "/" },
                    { label: "Team", href: "/#team" },
                    { label: "Contact", href: "/contact" },
                ]}
            />
        </>
    );
}
