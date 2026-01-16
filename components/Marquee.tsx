interface MarqueeProps {
    children: React.ReactNode;
    className?: string;
    speed?: "normal" | "slow";
}

export default function Marquee({
    children,
    className = "",
    speed = "normal",
}: MarqueeProps) {
    const animationClass =
        speed === "slow" ? "animate-marquee-slow" : "animate-marquee";

    return (
        <div className={`overflow-hidden whitespace-nowrap ${className}`}>
            <div className={`inline-block ${animationClass}`}>{children}</div>
            <div className={`inline-block ${animationClass}`} aria-hidden="true">
                {children}
            </div>
        </div>
    );
}
