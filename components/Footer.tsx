import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRight,
    faCertificate,
    faLeaf,
} from "@fortawesome/free-solid-svg-icons";
import {
    faLinkedinIn,
    faInstagram,
    faTwitter,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
    return (
        <footer className="relative bg-black pt-32 pb-0 overflow-hidden border-t border-white/10 font-sans">
            <div className="max-w-[90rem] mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
                    {/* Logo & Newsletter */}
                    <div className="lg:col-span-4 space-y-8">
                        <div>
                            <h2 className="text-5xl font-[family-name:var(--font-syne)] font-bold tracking-tighter text-white mb-4">
                                TITAN.
                            </h2>
                            <p className="text-gray-400 max-w-sm leading-relaxed text-sm">
                                Engineering the future through bold brutalist design and
                                precision construction. Defining the skyline of tomorrow.
                            </p>
                        </div>
                        <div className="max-w-sm">
                            <label className="text-xs font-bold text-white uppercase tracking-widest mb-2 block">
                                Engineering Journal
                            </label>
                            <div className="relative group">
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-[#D4F238] focus:ring-1 focus:ring-[#D4F238] transition duration-300 placeholder-gray-600 font-mono text-sm"
                                />
                                <button
                                    type="button"
                                    className="absolute right-2 top-2 p-1.5 text-gray-400 hover:text-[#D4F238] transition"
                                >
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </button>
                            </div>
                            <p className="text-[10px] text-gray-600 mt-2">
                                Join 12,000+ engineers. No spam, strictly brutalism.
                            </p>
                        </div>
                        <div className="inline-flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md mt-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4F238] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4F238]"></span>
                            </span>
                            <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                                Systems Operational
                            </span>
                        </div>
                    </div>

                    {/* Expertise */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest border-l-2 border-[#D4F238] pl-3">
                            Expertise
                        </h4>
                        <ul className="space-y-4 text-sm text-gray-500 font-medium">
                            <li>High-Rise Build</li>
                            <li>Civil Infrastructure</li>
                            <li>Deep Foundation</li>
                            <li>MEP Engineering</li>
                            <li>BIM Modelling</li>
                        </ul>
                    </div>

                    {/* Sectors */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest border-l-2 border-gray-700 pl-3">
                            Sectors
                        </h4>
                        <ul className="space-y-4 text-sm text-gray-500 font-medium">
                            <li>Commercial</li>
                            <li>Industrial</li>
                            <li>Government</li>
                            <li>Energy & Power</li>
                            <li>Data Centers</li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest border-l-2 border-gray-700 pl-3">
                            Company
                        </h4>
                        <ul className="space-y-4 text-sm text-gray-500 font-medium">
                            <li>
                                <a
                                    href="#about"
                                    className="hover:text-white transition-colors duration-200"
                                >
                                    About Titan
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#team"
                                    className="hover:text-white transition-colors duration-200"
                                >
                                    Leadership
                                </a>
                            </li>
                            <li>
                                <Link
                                    href="/career"
                                    className="hover:text-white transition-colors duration-200 flex items-center gap-2"
                                >
                                    Careers{" "}
                                    <span className="text-[9px] bg-[#D4F238] text-black px-1.5 rounded font-bold">
                                        HIRING
                                    </span>
                                </Link>
                            </li>
                            <li>Investor Relations</li>
                            <li>Sustainability</li>
                        </ul>
                    </div>

                    {/* Global HQ */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest border-l-2 border-gray-700 pl-3">
                            Global HQ
                        </h4>
                        <address className="text-sm text-gray-500 not-italic mb-6 leading-relaxed">
                            Titan Tower, Level 42
                            <br />
                            SCBD Lot 28, Jakarta
                            <br />
                            Indonesia, 12190
                        </address>
                        <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">
                            Connect
                        </h4>
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#D4F238] hover:text-black transition"
                            >
                                <FontAwesomeIcon icon={faLinkedinIn} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#D4F238] hover:text-black transition"
                            >
                                <FontAwesomeIcon icon={faInstagram} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#D4F238] hover:text-black transition"
                            >
                                <FontAwesomeIcon icon={faTwitter} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Certifications */}
                <div className="border-t border-white/10 py-8 mb-8">
                    <div className="flex flex-wrap gap-8 items-center text-gray-600 text-xs font-mono uppercase tracking-widest">
                        <span>Certifications:</span>
                        <span className="flex items-center gap-2">
                            <FontAwesomeIcon
                                icon={faCertificate}
                                className="text-[#D4F238]/50"
                            />{" "}
                            ISO 9001:2015
                        </span>
                        <span className="flex items-center gap-2">
                            <FontAwesomeIcon
                                icon={faCertificate}
                                className="text-[#D4F238]/50"
                            />{" "}
                            ISO 14001:2015
                        </span>
                        <span className="flex items-center gap-2">
                            <FontAwesomeIcon
                                icon={faCertificate}
                                className="text-[#D4F238]/50"
                            />{" "}
                            ISO 45001:2018
                        </span>
                        <span className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faLeaf} className="text-[#D4F238]/50" />{" "}
                            GBCI GREENSHIP
                        </span>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/10 py-8 flex flex-col md:flex-row justify-between items-center gap-4 relative z-20 bg-black/50 backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                        <p className="text-xs text-gray-600 uppercase tracking-widest font-mono">
                            &copy; 2026 Titan Infrastructure.
                        </p>
                        <span className="hidden md:block text-gray-700">|</span>
                        <p className="hidden md:block text-[10px] text-gray-700 font-mono">
                            Build v2.4.0
                        </p>
                    </div>
                    <div className="flex gap-8 text-xs text-gray-600 uppercase tracking-widest font-mono">
                        <a href="#" className="hover:text-white transition">
                            Privacy Policy
                        </a>
                        <a href="#" className="hover:text-white transition">
                            Cookie Settings
                        </a>
                        <a href="#" className="hover:text-white transition">
                            Sitemap
                        </a>
                    </div>
                </div>
            </div>

            {/* Background Text */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none select-none pointer-events-none opacity-[0.03] mix-blend-overlay">
                <h1 className="text-[23vw] font-[family-name:var(--font-syne)] font-black text-center text-white translate-y-[30%] tracking-tighter">
                    TITAN
                </h1>
            </div>
        </footer>
    );
}
