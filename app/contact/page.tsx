"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBuilding,
    faPhone,
    faNewspaper,
    faArrowRight,
    faCircleNotch,
    faCheck,
} from "@fortawesome/free-solid-svg-icons";

import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import Marquee from "@/components/Marquee";
import SimpleFooter from "@/components/SimpleFooter";

export default function ContactPage() {
    const [formState, setFormState] = useState<"idle" | "sending" | "sent">(
        "idle"
    );

    const handleSubmit = () => {
        setFormState("sending");
        setTimeout(() => {
            setFormState("sent");
        }, 2000);
    };

    return (
        <>
            <Loader text1="TITAN" text2="CONTACT" />
            <CustomCursor />
            <Navbar variant="close" backHref="/" />

            {/* Hero Section */}
            <header className="relative h-[85vh] w-full flex flex-col justify-end pb-24 px-6 md:px-12 overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/50 z-10"></div>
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
                                COMMUNICATION CHANNEL
                            </span>
                            <h1 className="text-6xl md:text-9xl font-[family-name:var(--font-syne)] font-bold uppercase leading-none mb-2">
                                Initiate <br />
                                <span className="text-outline">Protocol</span>
                            </h1>
                        </div>
                        <div className="md:mb-4">
                            <p className="text-white max-w-sm text-sm leading-relaxed border-l-2 border-[#D4F238] pl-6">
                                Ready to define the skyline? Whether it&apos;s a mega-structure
                                or an industrial complex, our engineering team is ready to
                                analyze your feasibility.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Marquee */}
            <div className="bg-[#D4F238] text-black py-3 border-y border-black font-mono text-sm font-bold uppercase tracking-widest">
                <Marquee>
                    Start The Project • Request Consultation • Global Operations • Jakarta
                    • Singapore • Dubai • Shanghai • &nbsp;
                </Marquee>
            </div>

            {/* Channels Section */}
            <section className="py-24 px-6 md:px-12 bg-[#0f0f0f]">
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-12">
                        Channels
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/10">
                        <div className="group border-r border-b border-white/10 p-10 hover:bg-white/5 transition duration-500 relative">
                            <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition text-[#D4F238] text-2xl">
                                <FontAwesomeIcon icon={faBuilding} />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-4">Global HQ</h4>
                            <p className="text-sm text-gray-500 leading-relaxed font-mono">
                                Titan Tower, Level 42
                                <br />
                                SCBD Lot 28, Jakarta
                                <br />
                                Indonesia, 12190
                            </p>
                        </div>
                        <div className="group border-r border-b border-white/10 p-10 hover:bg-white/5 transition duration-500 relative">
                            <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition text-[#D4F238] text-2xl">
                                <FontAwesomeIcon icon={faPhone} />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-4">Direct Line</h4>
                            <p className="text-sm text-gray-500 leading-relaxed font-mono">
                                <a
                                    href="tel:+62215008888"
                                    className="block hover:text-[#D4F238] transition"
                                >
                                    +62 21 5500 8888
                                </a>
                                <a
                                    href="mailto:hello@titan.com"
                                    className="block hover:text-[#D4F238] transition"
                                >
                                    hello@titan.com
                                </a>
                            </p>
                        </div>
                        <div className="group border-r border-b border-white/10 p-10 hover:bg-white/5 transition duration-500 relative">
                            <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition text-[#D4F238] text-2xl">
                                <FontAwesomeIcon icon={faNewspaper} />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-4">
                                Media & Press
                            </h4>
                            <p className="text-sm text-gray-500 leading-relaxed font-mono">
                                For press inquiries and interview requests with our board.
                                <br />
                                <a
                                    href="mailto:press@titan.com"
                                    className="text-[#D4F238] hover:underline"
                                >
                                    press@titan.com
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="w-full h-[50vh] relative overflow-hidden border-y border-white/10 map-container bg-[#2a2a2a]">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.292723707036!2d106.806283314769!3d-6.225078995493777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1502695e7d1%3A0x633f34d756855365!2sSudirman%20Central%20Business%20District!5e0!3m2!1sen!2sid!4v1677654321098!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                <div className="absolute bottom-8 left-8 md:left-12 bg-black/80 backdrop-blur-md border border-white/20 p-4 rounded-sm pointer-events-none">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-[#D4F238] rounded-full animate-pulse"></div>
                        <span className="text-xs font-mono text-white tracking-widest">
                            COORDINATES: SCBD.LOT.28 // JKT.ID
                        </span>
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-24 px-6 md:px-12 bg-[#050505] relative">
                <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>

                <div className="max-w-4xl mx-auto relative z-10">
                    <h3 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-8">
                        Project Data Input
                    </h3>

                    <form className="space-y-12 bg-[#0f0f0f]/50 p-8 md:p-12 border border-white/10 backdrop-blur-sm">
                        <div className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="form-label">01. Identification</label>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="form-input text-lg"
                                    />
                                </div>
                                <div>
                                    <label className="form-label">02. Organization</label>
                                    <input
                                        type="text"
                                        placeholder="Company Name"
                                        className="form-input text-lg"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="form-label">03. Digital Contact</label>
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="form-input text-lg"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="form-label mb-4 block">04. Classification</label>
                            <div className="flex flex-wrap gap-3">
                                {["High Rise", "Industrial", "Civil Infra", "Green Energy", "Other"].map(
                                    (type) => (
                                        <div key={type} className="relative">
                                            <input
                                                type="radio"
                                                name="project_type"
                                                id={`type_${type.toLowerCase().replace(" ", "_")}`}
                                                className="project-type-input hidden"
                                            />
                                            <label
                                                htmlFor={`type_${type.toLowerCase().replace(" ", "_")}`}
                                                className="inline-block border border-white/20 px-6 py-3 text-sm font-bold uppercase tracking-wider cursor-pointer hover:border-[#D4F238] transition select-none"
                                            >
                                                {type}
                                            </label>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="form-label">05. Briefing</label>
                            <textarea
                                placeholder="Tell us about the scale, location, and vision..."
                                rows={4}
                                className="form-input text-lg resize-none"
                            ></textarea>
                        </div>

                        <div className="pt-4">
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={formState !== "idle"}
                                className={`w-full md:w-auto px-12 py-5 font-bold text-lg uppercase tracking-widest flex items-center justify-center gap-4 group transition duration-300 ${formState === "sent"
                                        ? "bg-green-500 text-white"
                                        : "bg-white text-black hover:bg-[#D4F238]"
                                    }`}
                            >
                                <span>
                                    {formState === "idle" && "Transmit Data"}
                                    {formState === "sending" && "Sending..."}
                                    {formState === "sent" && "Proposal Sent"}
                                </span>
                                {formState === "idle" && (
                                    <FontAwesomeIcon
                                        icon={faArrowRight}
                                        className="group-hover:translate-x-2 transition duration-300"
                                    />
                                )}
                                {formState === "sending" && (
                                    <FontAwesomeIcon icon={faCircleNotch} className="animate-spin" />
                                )}
                                {formState === "sent" && <FontAwesomeIcon icon={faCheck} />}
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            <SimpleFooter
                backgroundText="CONTACT"
                links={[
                    { label: "Home", href: "/" },
                    { label: "Projects", href: "/#projects" },
                ]}
            />
        </>
    );
}
