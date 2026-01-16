"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGlobe,
    faMicrochip,
    faHeartPulse,
    faSackDollar,
    faGraduationCap,
    faRocket,
    faLocationDot,
} from "@fortawesome/free-solid-svg-icons";

import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import Marquee from "@/components/Marquee";
import SimpleFooter from "@/components/SimpleFooter";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const benefits = [
    {
        icon: faGlobe,
        title: "Global Mobility",
        desc: "Opportunities to rotate between our megaprojects in Jakarta, Singapore, Shanghai, and Dubai.",
    },
    {
        icon: faMicrochip,
        title: "Tech-First Gear",
        desc: "Access to high-end workstations, latest BIM software, and VR/AR visualization labs.",
    },
    {
        icon: faHeartPulse,
        title: "Premium Health",
        desc: "Comprehensive insurance covering you and your family, plus regular on-site health checkups.",
    },
    {
        icon: faSackDollar,
        title: "Project Bonuses",
        desc: "Significant performance bonuses awarded upon successful project milestones and safety records.",
    },
    {
        icon: faGraduationCap,
        title: "Continuous Learning",
        desc: "Full sponsorship for professional certifications (PMP, LEED, K3) and advanced degrees.",
    },
    {
        icon: faRocket,
        title: "Fast-Track Career",
        desc: "Merit-based promotion system. We have Site Managers aged 28 leading 500+ workforce.",
    },
];

const jobs = [
    {
        id: "#ENG-084",
        title: "Senior Structural Engineer",
        dept: "Structural Div.",
        location: "Jakarta",
        status: "Active",
    },
    {
        id: "#PM-021",
        title: "Project Manager (High Rise)",
        dept: "Project Mgmt",
        location: "Surabaya",
        status: "Active",
    },
    {
        id: "#DIG-102",
        title: "BIM Specialist (Revit/Tekla)",
        dept: "Digital Twin",
        location: "Remote/HQ",
        status: "Urgent",
    },
    {
        id: "#HSE-009",
        title: "Site Safety Manager",
        dept: "HSE Division",
        location: "Bali",
        status: "Active",
    },
];

export default function CareerPage() {
    const heroTitleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (heroTitleRef.current) {
            gsap.from(heroTitleRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 2.5,
                ease: "power3.out",
            });
        }
    }, []);

    return (
        <>
            <Loader text1="TITAN" text2="CAREER" />
            <CustomCursor />
            <Navbar variant="back" backHref="/" backLabel="Back to Home" />

            {/* Hero Section */}
            <header className="relative h-[85vh] w-full flex flex-col justify-end pb-24 px-6 md:px-12 overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover grayscale opacity-60"
                    >
                        <source
                            src="https://www.pexels.com/download/video/5567711/"
                            type="video/mp4"
                        />
                    </video>
                </div>

                <div className="relative z-20 max-w-7xl mx-auto w-full">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                        <div>
                            <span className="text-[#D4F238] font-mono text-sm mb-4 block tracking-widest bg-black/50 inline-block px-2 backdrop-blur">
                                RECRUITMENT PROTOCOL V.24
                            </span>
                            <h1
                                ref={heroTitleRef}
                                className="text-6xl md:text-9xl font-[family-name:var(--font-syne)] font-bold uppercase leading-none mb-2"
                            >
                                Construct <br />
                                <span className="text-outline">Your Legacy</span>
                            </h1>
                        </div>
                        <div className="md:mb-4">
                            <p className="text-white max-w-sm text-sm leading-relaxed border-l-2 border-[#D4F238] pl-6">
                                We don&apos;t look for employees. We look for outliers.
                                Engineers, architects, and visionaries ready to define the
                                infrastructure of the next century.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Marquee */}
            <div className="bg-[#D4F238] text-black py-3 border-y border-black font-mono text-sm font-bold uppercase tracking-widest">
                <Marquee>
                    Build The Future • Join The Vanguard • Engineer The Impossible •
                    Radical Safety • Brutal Precision • Global Scale • &nbsp;
                </Marquee>
            </div>

            {/* Manifesto Section */}
            <section className="py-24 px-6 md:px-12 bg-[#050505] relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-6">
                            The Manifesto
                        </h3>
                        <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-syne)] font-bold leading-tight">
                            Why the best engineers <br />
                            choose Titan.
                        </h2>
                    </div>
                    <div className="prose prose-invert prose-lg text-gray-400">
                        <p>
                            Traditional construction is slow, wasteful, and resistant to
                            change. At Titan, we operate differently. We function more like a
                            technology company that builds skyscrapers than a traditional
                            contractor.
                        </p>
                        <p>
                            We value{" "}
                            <strong className="text-white">
                                raw truth over polite fiction
                            </strong>
                            . In engineering, a small lie causes a catastrophe. We equip our
                            teams with the most advanced BIM tools, AI-driven logistics, and a
                            culture that rewards bold problem-solving.
                        </p>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-24 px-6 md:px-12 bg-[#0f0f0f] border-t border-white/10">
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-12">
                        The Arsenal (Benefits)
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/10">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="group border-r border-b border-white/10 p-10 hover:bg-white/5 transition duration-500 relative"
                            >
                                <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition text-[#D4F238] text-2xl">
                                    <FontAwesomeIcon icon={benefit.icon} />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-4">
                                    {benefit.title}
                                </h4>
                                <p className="text-sm text-gray-500 leading-relaxed font-mono">
                                    {benefit.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 px-6 md:px-12 bg-black">
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-16">
                        The Process
                    </h3>

                    <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="absolute top-8 left-0 w-full h-[1px] bg-white/20 hidden md:block"></div>

                        {[
                            {
                                num: "01",
                                title: "Application",
                                desc: "Submit your CV and portfolio. Show us your toughest project.",
                            },
                            {
                                num: "02",
                                title: "Tech Screening",
                                desc: "Online assessment. Logic, structural calculation, and spatial reasoning.",
                            },
                            {
                                num: "03",
                                title: "Site Case Study",
                                desc: "On-site or virtual problem solving with our Chief Engineers.",
                            },
                            {
                                num: "04",
                                title: "The Offer",
                                desc: "Welcome to the vanguard. Gear up.",
                            },
                        ].map((step, index) => (
                            <div key={index} className="relative group">
                                <div className="w-16 h-16 bg-[#0f0f0f] border border-white/20 rounded-full flex items-center justify-center text-xl font-bold font-mono mb-6 relative z-10 group-hover:border-[#D4F238] group-hover:text-[#D4F238] transition duration-300">
                                    {step.num}
                                </div>
                                <h4 className="text-lg font-bold text-white mb-2">
                                    {step.title}
                                </h4>
                                <p className="text-sm text-gray-500 font-mono">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Jobs Section */}
            <section className="py-24 px-6 md:px-12 bg-[#0f0f0f]" id="jobs">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <h2 className="text-4xl font-[family-name:var(--font-syne)] font-bold mb-2">
                                Active Deployments
                            </h2>
                            <p className="text-gray-500 font-mono text-sm">
                                CURRENT OPENINGS: 08
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 border border-[#D4F238] text-[#D4F238] text-xs font-bold uppercase tracking-widest bg-[#D4F238]/10">
                                All
                            </button>
                            <button className="px-4 py-2 border border-white/20 text-gray-400 text-xs font-bold uppercase tracking-widest hover:border-white hover:text-white transition">
                                Engineering
                            </button>
                            <button className="px-4 py-2 border border-white/20 text-gray-400 text-xs font-bold uppercase tracking-widest hover:border-white hover:text-white transition">
                                Site Ops
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-4 border-b border-white/20 pb-4 text-xs font-mono text-gray-500 uppercase tracking-widest px-4">
                        <div className="col-span-1 hidden md:block">ID</div>
                        <div className="col-span-5 md:col-span-4">Role</div>
                        <div className="hidden md:block md:col-span-3">Department</div>
                        <div className="col-span-4 md:col-span-2">Location</div>
                        <div className="col-span-3 md:col-span-2 text-right">Status</div>
                    </div>

                    <div className="divide-y divide-white/10">
                        {jobs.map((job, index) => (
                            <a
                                key={index}
                                href={`mailto:hr@titan.com?subject=${job.title}`}
                                className="grid grid-cols-12 gap-4 py-6 px-4 items-center group hover:bg-white/5 transition duration-300"
                            >
                                <div className="col-span-1 hidden md:block text-gray-600 font-mono text-xs">
                                    {job.id}
                                </div>
                                <div className="col-span-5 md:col-span-4">
                                    <h3 className="text-lg font-bold text-white group-hover:text-[#D4F238] transition group-hover:translate-x-2">
                                        {job.title}
                                    </h3>
                                </div>
                                <div className="hidden md:block md:col-span-3 text-sm text-gray-400 font-mono">
                                    {job.dept}
                                </div>
                                <div className="col-span-4 md:col-span-2 text-sm text-gray-400 font-mono">
                                    <FontAwesomeIcon
                                        icon={faLocationDot}
                                        className="text-[#D4F238] mr-2"
                                    />
                                    {job.location}
                                </div>
                                <div className="col-span-3 md:col-span-2 text-right">
                                    <span
                                        className={`text-[10px] border px-2 py-1 rounded uppercase tracking-widest ${job.status === "Urgent"
                                                ? "border-orange-500 text-orange-500"
                                                : "border-green-500 text-green-500"
                                            }`}
                                    >
                                        {job.status}
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Academy Section */}
            <section className="py-24 px-6 md:px-12 bg-black border-t border-white/10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-[#D4F238] font-mono text-xs mb-4 block tracking-widest">
                            FOR STUDENTS & GRADUATES
                        </span>
                        <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-syne)] font-bold leading-tight mb-6">
                            The Titan <br />
                            Academy.
                        </h2>
                        <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
                            A 6-month intensive mentorship program where you don&apos;t fetch
                            coffee—you calculate loads, inspect sites, and shadow Project
                            Directors.
                        </p>
                        <div className="flex gap-4 flex-wrap">
                            <a
                                href="mailto:intern@titan.com"
                                className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-[#D4F238] transition"
                            >
                                Apply for Intake
                            </a>
                            <a
                                href="#"
                                className="px-8 py-3 border border-white/20 rounded-full font-bold uppercase text-xs tracking-widest hover:border-white transition"
                            >
                                Download Syllabus
                            </a>
                        </div>
                    </div>
                    <div className="relative h-[400px] border border-white/10 rounded-xl overflow-hidden group">
                        <img
                            src="https://www.mysunderland.co.uk/image/34849/HICSA-Watertight-news/original.jpg?m=1737634589367"
                            alt="Academy"
                            className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-105 transition duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                        <div className="absolute bottom-6 left-6">
                            <p className="text-[#D4F238] font-mono text-xs">
                                INTAKE: BATCH 2026
                            </p>
                            <p className="text-white font-bold">
                                Registration Opens: June 1st
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <SimpleFooter
                backgroundText="JOIN US"
                links={[
                    { label: "Home", href: "/" },
                    { label: "Projects", href: "/#projects" },
                    { label: "Contact", href: "/contact" },
                ]}
            />
        </>
    );
}
