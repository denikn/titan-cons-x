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

export default function MichaelChenPage() {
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
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2670&auto=format&fit=crop"
                        alt="Michael Chen"
                        className="w-full h-full object-cover object-top parallax-img scale-110 grayscale hover:grayscale-0 transition duration-1000"
                    />
                </div>

                <div className="relative z-20 max-w-7xl mx-auto w-full">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                        <div>
                            <span className="text-[#D4F238] font-mono text-sm mb-4 block tracking-widest">
                                ID: PM-004 // PROJECT MANAGEMENT
                            </span>
                            <h1 className="text-5xl md:text-8xl font-[family-name:var(--font-syne)] font-bold uppercase leading-none">
                                Michael <br />
                                <span className="text-gray-500">Chen</span>
                            </h1>
                        </div>
                        <div className="mb-2">
                            <p className="text-white max-w-md text-sm leading-relaxed border-l border-white/30 pl-4">
                                &quot;A project delayed is a promise broken. We deliver on time, every time, without compromise.&quot;
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Stats Section */}
            <section className="border-y border-white/10 bg-[#0f0f0f]">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
                    {[
                        { label: "Role", value: "Project Director" },
                        { label: "Education", value: "MBA Stanford GSB" },
                        { label: "Experience", value: "15 Years" },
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
                            The Method
                        </h3>
                    </div>
                    <div className="lg:col-span-8">
                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-syne)] font-bold leading-tight mb-8">
                            Orchestrating complexity <br />
                            into precision delivery.
                        </h2>
                        <div className="prose prose-invert prose-lg text-gray-400">
                            <p>
                                Michael Chen cut his teeth on Singapore&apos;s Marina Bay Sands
                                project before joining Titan. His approach to megaproject
                                management combines military-grade logistics with Silicon
                                Valley-style agile methodologies.
                            </p>
                            <p>
                                He pioneered Titan&apos;s{" "}
                                <span className="text-white">Real-Time Project Dashboard</span>,
                                a proprietary system that tracks over 500 variables across
                                multiple sites, enabling predictive delay mitigation before
                                issues materialize.
                            </p>
                        </div>
                        <div className="mt-12 grid grid-cols-2 gap-8">
                            <div>
                                <div
                                    ref={(el) => {
                                        counterRefs.current[0] = el;
                                    }}
                                    data-target="35"
                                    className="text-4xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]"
                                >
                                    0
                                </div>
                                <p className="text-xs text-gray-500 uppercase mt-2">
                                    Projects Delivered
                                </p>
                            </div>
                            <div>
                                <div
                                    ref={(el) => {
                                        counterRefs.current[1] = el;
                                    }}
                                    data-target="98"
                                    className="text-4xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]"
                                >
                                    0
                                </div>
                                <p className="text-xs text-gray-500 uppercase mt-2">
                                    On-Time Rate %
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Width Image */}
            <section className="w-full h-[50vh] md:h-[70vh] overflow-hidden relative group">
                <img
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop"
                    alt="Project Management"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition duration-500"></div>
                <div className="absolute bottom-12 right-12 bg-black/50 backdrop-blur-md px-6 py-3 border border-white/10 rounded-full">
                    <span className="text-xs font-mono text-[#D4F238]">
                        COORDINATION: MULTI-SITE SYNC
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
                                Certifications
                            </h4>
                            <ul className="space-y-4 text-sm text-gray-400 font-mono">
                                <li className="flex items-center gap-3">
                                    <FontAwesomeIcon icon={faCheck} className="text-[#D4F238]" />
                                    PMP (Project Management Pro)
                                </li>
                                <li className="flex items-center gap-3">
                                    <FontAwesomeIcon icon={faCheck} className="text-[#D4F238]" />
                                    PRINCE2 Practitioner
                                </li>
                                <li className="flex items-center gap-3">
                                    <FontAwesomeIcon icon={faCheck} className="text-[#D4F238]" />
                                    Six Sigma Black Belt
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
                            Project Leadership <br />& Operational Excellence.
                        </h2>
                        <ul className="space-y-8 border-l border-white/10 pl-8">
                            {[
                                {
                                    title: "Megaproject Coordination",
                                    desc: "Expert in managing simultaneous workstreams involving 1000+ workers across multiple contractors.",
                                },
                                {
                                    title: "Risk Mitigation",
                                    desc: "Developed predictive analytics models that identify potential delays 30 days before critical path impact.",
                                },
                                {
                                    title: "Stakeholder Management",
                                    desc: "Skilled negotiator with experience managing government relations, community engagement, and investor communications.",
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
                        Projects Directed
                    </h2>
                    <span className="text-xs font-mono text-[#D4F238]">
                        SELECTED WORKS
                    </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto h-auto md:h-[600px]">
                    <div className="md:row-span-2 md:col-span-2 group overflow-hidden relative cursor-pointer">
                        <Link href="/projects/nexus-hub" className="block w-full h-full">
                            <img
                                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop"
                                alt="Nexus Hub"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                            />
                            <div className="absolute bottom-0 left-0 p-8 z-10">
                                <h3 className="text-3xl font-bold text-white mb-1">
                                    Nexus Logistics Hub
                                </h3>
                                <p className="text-[#D4F238] text-xs font-mono">PROJECT DIRECTOR</p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition"></div>
                        </Link>
                    </div>
                    <div className="group overflow-hidden relative cursor-pointer">
                        <Link href="/projects/uluwatu-resort" className="block w-full h-full">
                            <img
                                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop"
                                alt="Uluwatu Cliff Resort"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                            />
                            <div className="absolute bottom-0 left-0 p-6 z-10">
                                <h3 className="text-xl font-bold text-white mb-1">Uluwatu Cliff</h3>
                                <p className="text-[#D4F238] text-xs font-mono">DELIVERY MANAGER</p>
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
                                <p className="text-[#D4F238] text-xs font-mono">SITE COORDINATOR</p>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition"></div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Next Profile Section */}
            <section className="h-[50vh] relative group overflow-hidden border-t border-white/20">
                <Link href="/team/hendra-wijaya" className="block w-full h-full relative hover-trigger">
                    <div className="absolute inset-0 z-0">
                        <img
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2670&auto=format&fit=crop"
                            alt="Ir. Hendra Wijaya"
                            className="w-full h-full object-cover object-top opacity-30 group-hover:opacity-60 group-hover:scale-105 transition duration-700 grayscale"
                        />
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center">
                        <p className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
                            Next Profile
                        </p>
                        <h2 className="text-5xl md:text-8xl font-[family-name:var(--font-syne)] font-bold uppercase text-outline group-hover:text-white transition duration-500">
                            Ir. Hendra <br />
                            Wijaya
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
                backgroundText="DIRECTOR"
                links={[
                    { label: "Home", href: "/" },
                    { label: "Team", href: "/#team" },
                    { label: "Contact", href: "/contact" },
                ]}
            />
        </>
    );
}
