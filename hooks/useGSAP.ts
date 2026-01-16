"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Register GSAP plugins
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

export function useHeroAnimation() {
    const heroTitleRef = useRef<HTMLHeadingElement[]>([]);
    const heroSubRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ delay: 2 });

        if (heroTitleRef.current.length > 0) {
            tl.to(heroTitleRef.current, {
                y: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: "power4.out",
            });
        }

        if (heroSubRef.current) {
            tl.to(
                heroSubRef.current,
                {
                    opacity: 1,
                    duration: 1,
                    ease: "power2.out",
                },
                "-=0.8"
            );
        }
    }, []);

    return { heroTitleRef, heroSubRef };
}

export function useRevealAnimation() {
    const revealRefs = useRef<HTMLElement[]>([]);

    useEffect(() => {
        revealRefs.current.forEach((el) => {
            if (el) {
                gsap.from(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                });
            }
        });
    }, []);

    const addToRefs = (el: HTMLElement | null) => {
        if (el && !revealRefs.current.includes(el)) {
            revealRefs.current.push(el);
        }
    };

    return { addToRefs };
}

export function useCounterAnimation() {
    const counterRefs = useRef<HTMLDivElement[]>([]);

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

    const addToCounterRefs = (el: HTMLDivElement | null) => {
        if (el && !counterRefs.current.includes(el)) {
            counterRefs.current.push(el);
        }
    };

    return { addToCounterRefs };
}

export function useParallax() {
    const parallaxRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (parallaxRef.current) {
            gsap.to(parallaxRef.current, {
                scrollTrigger: {
                    trigger: "header",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
                y: 200,
            });
        }
    }, []);

    return { parallaxRef };
}

export function useSmoothScroll() {
    useEffect(() => {
        const handleNavClick = (e: Event) => {
            const target = e.currentTarget as HTMLAnchorElement;
            const targetId = target.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    e.preventDefault();
                    gsap.to(window, {
                        duration: 1.5,
                        scrollTo: { y: targetSection, offsetY: 80 },
                        ease: "power4.inOut",
                    });
                }
            }
        };

        const navLinks = document.querySelectorAll(".nav-link");
        navLinks.forEach((link) => {
            link.addEventListener("click", handleNavClick);
        });

        return () => {
            navLinks.forEach((link) => {
                link.removeEventListener("click", handleNavClick);
            });
        };
    }, []);
}
