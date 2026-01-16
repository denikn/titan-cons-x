"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faXmark } from "@fortawesome/free-solid-svg-icons";

interface NavbarProps {
    variant?: "home" | "back" | "close";
    backHref?: string;
    backLabel?: string;
}

export default function Navbar({
    variant = "home",
    backHref = "/",
    backLabel = "Back to Home",
}: NavbarProps) {
    return (
        <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white transition-all duration-300">
            <Link
                href="/"
                className="font-[family-name:var(--font-syne)] font-bold text-2xl tracking-tighter hover:text-[#D4F238] transition nav-link"
            >
                TITAN.
            </Link>

            {variant === "home" && (
                <>
                    <div className="hidden xl:flex gap-5 text-[11px] uppercase font-bold tracking-wider">
                        <a
                            href="#about"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            About
                        </a>
                        <a
                            href="#showreel"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            Showreel
                        </a>
                        <a
                            href="#process"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            Process
                        </a>
                        <a
                            href="#services"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            Services
                        </a>
                        <a
                            href="#sustainability"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            Green
                        </a>
                        <a
                            href="#awards"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            Awards
                        </a>
                        <a
                            href="#projects"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            Works
                        </a>
                        <a
                            href="#team"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            Team
                        </a>
                        <a
                            href="#faq"
                            className="nav-link hover:text-[#D4F238] transition duration-300"
                        >
                            FAQ
                        </a>
                    </div>
                    <Link
                        href="/contact"
                        className="hover-trigger border border-white/20 px-6 py-2 rounded-full uppercase text-xs tracking-widest hover:bg-white hover:text-black transition duration-300"
                    >
                        Get Quote
                    </Link>
                </>
            )}

            {variant === "back" && (
                <Link
                    href={backHref}
                    className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-[#D4F238] transition cursor-pointer hover-trigger"
                >
                    <FontAwesomeIcon
                        icon={faArrowLeft}
                        className="group-hover:-translate-x-1 transition"
                    />
                    {backLabel}
                </Link>
            )}

            {variant === "close" && (
                <Link
                    href={backHref}
                    className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-[#D4F238] transition cursor-pointer hover-trigger"
                >
                    <FontAwesomeIcon
                        icon={faXmark}
                        className="text-lg group-hover:rotate-90 transition duration-300"
                    />
                    Close
                </Link>
            )}
        </nav>
    );
}
