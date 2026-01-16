"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const outlineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const dot = dotRef.current;
        const outline = outlineRef.current;

        if (!dot || !outline) return;

        const handleMouseMove = (e: MouseEvent) => {
            requestAnimationFrame(() => {
                dot.style.left = `${e.clientX}px`;
                dot.style.top = `${e.clientY}px`;
                outline.animate(
                    {
                        left: `${e.clientX}px`,
                        top: `${e.clientY}px`,
                    },
                    { duration: 500, fill: "forwards" }
                );
            });
        };

        const handleMouseEnter = () => {
            outline.style.width = "60px";
            outline.style.height = "60px";
            outline.style.backgroundColor = "rgba(212, 242, 56, 0.1)";
        };

        const handleMouseLeave = () => {
            outline.style.width = "40px";
            outline.style.height = "40px";
            outline.style.backgroundColor = "transparent";
        };

        window.addEventListener("mousemove", handleMouseMove);

        // Apply hover effects to interactive elements
        const hoverTargets = document.querySelectorAll(
            ".hover-trigger, a, button, input, textarea, label, .service-item, .faq-item"
        );

        hoverTargets.forEach((el) => {
            el.addEventListener("mouseenter", handleMouseEnter);
            el.addEventListener("mouseleave", handleMouseLeave);
        });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            hoverTargets.forEach((el) => {
                el.removeEventListener("mouseenter", handleMouseEnter);
                el.removeEventListener("mouseleave", handleMouseLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="cursor-dot"></div>
            <div
                ref={outlineRef}
                className="cursor-outline flex items-center justify-center"
            >
                <span className="text-black font-bold text-xs opacity-0 play-text">
                    VIEW
                </span>
            </div>
        </>
    );
}
