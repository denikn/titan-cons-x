"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface LoaderProps {
    text1?: string;
    text2?: string;
}

export default function Loader({ text1 = "TITAN", text2 = "INFRA" }: LoaderProps) {
    const loaderRef = useRef<HTMLDivElement>(null);
    const text1Ref = useRef<HTMLSpanElement>(null);
    const text2Ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const tl = gsap.timeline();

        tl.to([text1Ref.current, text2Ref.current], {
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
        })
            .to([text1Ref.current, text2Ref.current], {
                y: -100,
                duration: 0.8,
                delay: 0.5,
                ease: "power4.in",
            })
            .to(loaderRef.current, {
                y: "-100%",
                duration: 1,
                ease: "power4.inOut",
            });

        // Failsafe: if loader doesn't disappear in 3 seconds
        const timeout = setTimeout(() => {
            if (loaderRef.current) {
                loaderRef.current.style.transform = "translateY(-100%)";
                loaderRef.current.style.transition = "transform 1s ease-in-out";
            }
        }, 3000);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <div ref={loaderRef} className="loader">
            <div className="text-4xl md:text-6xl font-[family-name:var(--font-syne)] font-bold tracking-tighter text-white">
                <span className="inline-block overflow-hidden h-16 md:h-20">
                    <span
                        ref={text1Ref}
                        className="loader-text inline-block translate-y-full"
                    >
                        {text1}
                    </span>
                </span>
                <span className="inline-block overflow-hidden h-16 md:h-20">
                    <span
                        ref={text2Ref}
                        className="loader-text text-[#D4F238] inline-block translate-y-full"
                    >
                        {text2}
                    </span>
                </span>
            </div>
        </div>
    );
}
