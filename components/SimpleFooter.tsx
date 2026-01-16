import Link from "next/link";

interface SimpleFooterProps {
    backgroundText?: string;
    links?: { label: string; href: string }[];
}

export default function SimpleFooter({
    backgroundText = "TITAN",
    links = [
        { label: "Home", href: "/" },
        { label: "Projects", href: "/#projects" },
        { label: "Contact", href: "/contact" },
    ],
}: SimpleFooterProps) {
    return (
        <footer className="relative bg-black pt-24 pb-12 overflow-hidden border-t border-white/10 font-sans">
            <div className="max-w-[90rem] mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative z-20">
                    <div className="flex items-center gap-4">
                        <p className="text-xs text-gray-600 uppercase tracking-widest font-mono">
                            &copy; 2026 Titan Infrastructure.
                        </p>
                    </div>
                    <div className="flex gap-8 text-xs text-gray-600 uppercase tracking-widest font-mono">
                        {links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.href}
                                className="hover:text-white transition"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Background Text */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none select-none pointer-events-none opacity-[0.03] mix-blend-overlay">
                <h1 className="text-[23vw] font-[family-name:var(--font-syne)] font-black text-center text-white translate-y-[30%] tracking-tighter">
                    {backgroundText}
                </h1>
            </div>
        </footer>
    );
}
