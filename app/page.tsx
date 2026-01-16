"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowDown,
  faArrowLeft,
  faArrowRight,
  faCrosshairs,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import {
  faHouzz,
  faDhl,
  faUnity,
  faAirbnb,
  faUber,
  faConnectdevelop,
  faFedex,
} from "@fortawesome/free-brands-svg-icons";

import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import Marquee from "@/components/Marquee";
import FAQ from "@/components/FAQ";
import ProjectSwiper from "@/components/ProjectSwiper";
import TestimonialSwiper from "@/components/TestimonialSwiper";
import Footer from "@/components/Footer";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

const projects = [
  {
    title: "The Obsidian Tower",
    location: "Jakarta CBD",
    type: "Commercial",
    size: "45.000m²",
    image:
      "https://cdn.britannica.com/37/135437-050-A12461CC/Burj-Khalifa-world-Sheikh-Khalifah-ibn-Zayid-2010.jpg",
    href: "/projects/obsidian-tower",
  },
  {
    title: "Nexus Logistics Hub",
    location: "Surabaya",
    type: "Industrial",
    size: "12 Hectares",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop",
    href: "/projects/nexus-hub",
  },
  {
    title: "Uluwatu Cliff Resort",
    location: "Bali",
    type: "Hospitality",
    size: "5 Star",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
    href: "/projects/uluwatu-resort",
  },
  {
    title: "Shanghai Train Station",
    location: "Shanghai",
    type: "Transportation",
    size: "500K Daily",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2000&auto=format&fit=crop",
    href: "/projects/shanghai-station",
  },
];

const testimonials = [
  {
    quote:
      "Titan didn't just build our headquarters; they engineered a landmark. Their attention to structural detail and modern aesthetics is unmatched in the region.",
    name: "Alexander Hartono",
    title: "CEO, TechSpace",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote:
      "Executing a 12-hectare industrial complex in under 16 months seemed impossible. Titan's modular planning and 24/7 precision made it reality.",
    name: "Sarah Jenkins",
    title: "Director, Nexus Logistics",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote:
      "We needed a partner who understood sustainable high-rise requirements for the new government district. Titan exceeded all LEED Platinum standards.",
    name: "Ir. Budi Santoso",
    title: "Head of City Planning",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
  },
];

const faqItems = [
  {
    question: "What is your typical project timeline?",
    answer:
      "Timeline depends on scale. A typical commercial high-rise takes 18-24 months, while industrial complexes can be delivered in 12-16 months using our rapid assembly methods.",
  },
  {
    question: "Do you handle international projects?",
    answer:
      "Yes. While our HQ is in Jakarta, Titan Infrastructure operates across Southeast Asia, including projects in Singapore, Malaysia, and Vietnam.",
  },
  {
    question: "Are you ISO certified?",
    answer:
      "Absolutely. We hold ISO 9001:2015 (Quality), ISO 14001:2015 (Environment), and ISO 45001:2018 (Occupational Health and Safety) certifications.",
  },
];

const blueprintImages = [
  "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop",
  "https://www.indokoei.co.id/wp-content/uploads/2023/02/construction-site-night-compressed.jpg",
];

export default function Home() {
  const [activeBlueprintIndex, setActiveBlueprintIndex] = useState(0);
  const heroTitleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const heroSubRef = useRef<HTMLParagraphElement>(null);
  const counterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Hero animation after loader
    const tl = gsap.timeline({ delay: 2.5 });

    heroTitleRefs.current.forEach((ref) => {
      if (ref) {
        tl.to(ref, { y: 0, duration: 1.2, ease: "power4.out" }, "-=1");
      }
    });

    if (heroSubRef.current) {
      tl.to(
        heroSubRef.current,
        { opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.8"
      );
    }

    // Counter animations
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

    // Smooth scroll for nav links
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

  return (
    <>
      <Loader />
      <CustomCursor />
      <Navbar variant="home" />

      {/* Hero Section */}
      <header
        id="home"
        className="relative h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2670&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover parallax-img"
          />
        </div>
        <div className="relative z-10 text-center">
          <div className="overflow-hidden mb-2">
            <h1
              ref={(el) => {
                heroTitleRefs.current[0] = el;
              }}
              className="hero-title text-5xl md:text-8xl lg:text-9xl font-[family-name:var(--font-syne)] font-bold uppercase leading-none translate-y-full"
            >
              Constructing
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              ref={(el) => {
                heroTitleRefs.current[1] = el;
              }}
              className="hero-title text-5xl md:text-8xl lg:text-9xl font-[family-name:var(--font-syne)] font-bold uppercase leading-none text-[#D4F238] translate-y-full"
            >
              Tomorrow
            </h1>
          </div>
          <p
            ref={heroSubRef}
            className="hero-sub mt-8 max-w-lg mx-auto text-gray-400 text-sm md:text-base opacity-0"
          >
            Pioneering sustainable infrastructure and high-rise developments
            with brutal precision and futuristic engineering.
          </p>
        </div>
        <div className="absolute bottom-10 right-6 text-2xl text-[#D4F238] animate-bounce">
          <FontAwesomeIcon icon={faArrowDown} />
        </div>
      </header>

      {/* Marquee Banner */}
      <div className="bg-[#D4F238] text-black py-4 border-y border-black">
        <Marquee className="font-[family-name:var(--font-syne)] font-bold text-4xl uppercase tracking-tighter">
          Engineering • Architecture • Planning • Development • Sustainability •
          Innovation • Precision • &nbsp;
        </Marquee>
      </div>

      {/* About Section */}
      <section
        id="about"
        className="py-24 px-6 md:px-12 relative border-b border-white/10"
      >
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-w-8xl mx-auto">
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
              Who We Are
            </h2>
            <h3 className="text-4xl md:text-5xl font-[family-name:var(--font-syne)] font-bold leading-tight">
              Beyond <br />
              Concrete & Steel.
            </h3>
          </div>
          <div className="md:col-span-8 flex flex-col gap-8">
            <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
              Titan Infrastructure is not just a construction company. We are a
              collective of engineers, architects, and visionaries. We believe
              that the built environment shapes human behavior, and we take that
              responsibility seriously.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-white/10">
              <div>
                <div
                  ref={(el) => {
                    counterRefs.current[0] = el;
                  }}
                  data-target="150"
                  className="text-4xl font-[family-name:var(--font-syne)] font-bold text-white"
                >
                  0
                </div>
                <div className="text-xs text-gray-500 uppercase mt-2">
                  Projects
                </div>
              </div>
              <div>
                <div
                  ref={(el) => {
                    counterRefs.current[1] = el;
                  }}
                  data-target="32"
                  className="text-4xl font-[family-name:var(--font-syne)] font-bold text-white"
                >
                  0
                </div>
                <div className="text-xs text-gray-500 uppercase mt-2">
                  Awards
                </div>
              </div>
              <div>
                <div
                  ref={(el) => {
                    counterRefs.current[2] = el;
                  }}
                  data-target="500"
                  className="text-4xl font-[family-name:var(--font-syne)] font-bold text-white"
                >
                  0
                </div>
                <div className="text-xs text-gray-500 uppercase mt-2">Team</div>
              </div>
              <div>
                <div className="text-4xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]">
                  100%
                </div>
                <div className="text-xs text-gray-500 uppercase mt-2">
                  Safety
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showreel Section */}
      <section
        id="showreel"
        className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden group video-section"
      >
        <div className="absolute inset-0 z-30 cursor-none video-cursor-area"></div>
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition duration-700"
          >
            <source
              src="https://assets.mixkit.co/videos/4010/4010-720.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
          <h2 className="text-6xl md:text-9xl font-[family-name:var(--font-syne)] font-bold text-outline uppercase opacity-40 mix-blend-overlay">
            Showreel
          </h2>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 px-6 md:px-12 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-16">
            The Blueprint
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="relative border-l border-white/20 pl-8 md:pl-16 space-y-16">
              {[
                {
                  title: "01. Discovery & Feasibility",
                  desc: "Analisis mendalam, studi lokasi, dan pemodelan finansial untuk memastikan viabilitas proyek sebelum tiang pancang pertama ditanam.",
                },
                {
                  title: "02. Design & Engineering",
                  desc: "Kolaborasi arsitek dan insinyur menggunakan teknologi BIM Level 3. Simulasi stres lingkungan dalam digital twin structure.",
                },
                {
                  title: "03. Construction & Execution",
                  desc: "Eksekusi presisi dengan metode konstruksi ramping (lean). Meminimalkan limbah dan memaksimalkan kecepatan dengan protokol Zero Accident.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative group blueprint-trigger cursor-pointer"
                  onMouseEnter={() => setActiveBlueprintIndex(index)}
                >
                  <span
                    className={`absolute -left-[39px] md:-left-[71px] top-2 w-5 h-5 bg-black border-2 rounded-full transition duration-300 ${activeBlueprintIndex === index
                      ? "border-[#D4F238] bg-[#D4F238]"
                      : "border-gray-600 group-hover:border-[#D4F238] group-hover:bg-[#D4F238]"
                      }`}
                  ></span>
                  <h3 className="text-3xl font-[family-name:var(--font-syne)] font-bold mb-4 group-hover:text-[#D4F238] transition">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 max-w-sm leading-relaxed transition group-hover:text-white">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative h-[400px] md:h-[500px] w-full border border-white/10 rounded-xl overflow-hidden hidden lg:block sticky top-24">
              <div className="absolute inset-0 z-20 pointer-events-none p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="text-[10px] font-mono text-[#D4F238] bg-black/50 px-2 py-1 border border-[#D4F238]/30">
                    SYS.MONITORING.V2
                  </div>
                  <FontAwesomeIcon
                    icon={faCrosshairs}
                    className="text-[#D4F238] animate-spin-slow"
                  />
                </div>
                <div className="flex justify-between items-end">
                  <div className="w-16 h-16 border-l-2 border-b-2 border-[#D4F238]/50"></div>
                  <div className="text-right">
                    <div className="text-4xl font-[family-name:var(--font-syne)] font-bold text-white/20">
                      0{activeBlueprintIndex + 1}
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-[#D4F238]/10 to-transparent h-[20%] w-full animate-scan pointer-events-none"></div>
              {blueprintImages.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-700 ${activeBlueprintIndex === index ? "opacity-100" : "opacity-0"
                    }`}
                >
                  <div
                    className={`absolute inset-0 mix-blend-overlay z-10 ${index === 0
                      ? "bg-blue-900/20"
                      : index === 1
                        ? "bg-[#D4F238]/10"
                        : "bg-red-900/20"
                      }`}
                  ></div>
                  <img
                    src={img}
                    alt={`Blueprint ${index + 1}`}
                    className="w-full h-full object-cover grayscale brightness-75 contrast-125"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 md:px-12 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-12">
            Our Expertise
          </h2>
          <div className="space-y-0">
            {[
              {
                num: "01",
                title: "Commercial High Rise",
                tag: "Design & Build",
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop",
              },
              {
                num: "02",
                title: "Industrial Complex",
                tag: "EPC Contract",
                img: "https://images.unsplash.com/photo-1558227691-41ea78d1f631?q=80&w=600&auto=format&fit=crop",
              },
              {
                num: "03",
                title: "Civil Infrastructure",
                tag: "Gov Projects",
                img: "https://www.ppmcore.com/wp-content/uploads/2024/02/civil-infrastructure.jpg",
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`service-item group relative border-t ${index === 2 ? "border-b" : ""
                  } border-white/10 py-12 cursor-pointer hover:bg-white/5`}
              >
                <div className="flex flex-col md:flex-row justify-between items-center relative z-10">
                  <span className="text-gray-500 font-mono text-sm">
                    {service.num}/
                  </span>
                  <h3 className="text-3xl md:text-6xl font-[family-name:var(--font-syne)] font-bold uppercase text-gray-400 group-hover:text-white group-hover:translate-x-4 transition-all">
                    {service.title}
                  </h3>
                  <span className="text-xs uppercase border border-white/20 px-3 py-1 rounded-full text-gray-400 opacity-0 group-hover:opacity-100 transition">
                    {service.tag}
                  </span>
                </div>
                <img
                  src={service.img}
                  alt={service.title}
                  className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[250px] object-cover opacity-0 group-hover:opacity-40 rotate-6 transition duration-500 pointer-events-none rounded-lg"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section
        id="sustainability"
        className="py-32 px-6 md:px-12 bg-white text-[#050505] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-4">
              Sustainability
            </h2>
            <h3 className="text-5xl md:text-7xl font-[family-name:var(--font-syne)] font-bold mb-6 leading-none">
              Net Zero <br />
              <span className="text-outline-dark">Future</span>
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We don&apos;t just build for today. We build for a planet that
              needs to breathe. All our flagship projects now target LEED
              Platinum Certification.
            </p>
            <ul className="space-y-4 font-medium">
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faCheck} className="text-[#050505]" />
                Recycled Concrete Aggregates
              </li>
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faCheck} className="text-[#050505]" />
                Passive Solar Design
              </li>
              <li className="flex items-center gap-3">
                <FontAwesomeIcon icon={faCheck} className="text-[#050505]" />
                Smart Water Management
              </li>
            </ul>
          </div>
          <div className="relative h-[500px] bg-gray-200 rounded-lg overflow-hidden">
            <img
              src="https://blog.novatr.com/hubfs/Green%20building.jpg"
              alt="Green Building"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 right-6 bg-black text-white p-6 rounded-lg max-w-xs">
              <p className="text-3xl font-[family-name:var(--font-syne)] font-bold text-[#D4F238]">
                40%
              </p>
              <p className="text-sm">
                Reduction in carbon footprint across all 2025 projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section id="awards" className="py-24 px-6 md:px-12 bg-black">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-7xl mx-auto">
          <div>
            <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
              Recognition
            </h2>
            <h3 className="text-4xl font-[family-name:var(--font-syne)] font-bold leading-tight mb-6">
              Excellence in <br />
              Execution
            </h3>
            <p className="text-gray-400 max-w-sm">
              Our commitment to quality has been recognized by international
              bodies.
            </p>
          </div>
          <div>
            {[
              { year: "2024", title: "Best High-Rise Architecture", org: "ASIA PROP AWARDS" },
              { year: "2023", title: "Green Building Platinum", org: "GBC INDONESIA" },
              { year: "2022", title: "Green Royal Tower", org: "DUBAI UAE" },
            ].map((award, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b border-white/20 py-6 hover:bg-white/5 px-4 transition"
              >
                <span className="text-gray-500 font-mono">{award.year}</span>
                <span className="font-bold text-lg">{award.title}</span>
                <span className="text-xs uppercase text-[#D4F238]">
                  {award.org}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 overflow-hidden bg-[#2a2a2a]/20">
        <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
              Portfolio
            </h2>
            <h3 className="text-4xl md:text-5xl font-[family-name:var(--font-syne)] font-bold">
              Selected Works
            </h3>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="prev-btn w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <button className="next-btn w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition">
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>
        <ProjectSwiper projects={projects} />
      </section>

      {/* Team Section */}
      <section
        id="team"
        className="py-24 px-6 md:px-12 bg-black border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
            The Minds
          </h2>
          <h3 className="text-4xl font-[family-name:var(--font-syne)] font-bold">
            Leadership
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              name: "Ir. Hendra Wijaya",
              role: "Chief Executive Officer",
              img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
              href: "/team/hendra-wijaya",
            },
            {
              name: "Sarah Danubrata",
              role: "Head of Architecture",
              img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
              href: "/team/sarah-danubrata",
            },
            {
              name: "David Santoso",
              role: "Chief Engineer",
              img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
              href: "/team/david-santoso",
            },
            {
              name: "Michael Chen",
              role: "Project Director",
              img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
              href: "/team/michael-chen",
            },
          ].map((member, index) => (
            <div key={index} className="group relative">
              {member.href ? (
                <Link href={member.href} className="block">
                  <TeamMember member={member} />
                </Link>
              ) : (
                <TeamMember member={member} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Clients Section */}
      <section
        id="clients"
        className="py-12 bg-white text-black border-y border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            Trusted By
          </h2>
        </div>
        <div className="overflow-hidden flex gap-12 select-none opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition duration-500">
          <Marquee speed="slow" className="flex gap-16 text-5xl items-center">
            <FontAwesomeIcon icon={faHouzz} className="mx-4" />
            <FontAwesomeIcon icon={faDhl} className="mx-4" />
            <FontAwesomeIcon icon={faUnity} className="mx-4" />
            <FontAwesomeIcon icon={faAirbnb} className="mx-4" />
            <FontAwesomeIcon icon={faUber} className="mx-4" />
            <FontAwesomeIcon icon={faConnectdevelop} className="mx-4" />
            <FontAwesomeIcon icon={faFedex} className="mx-4" />
          </Marquee>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 md:px-12 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-12">
            FAQ
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Testimonials & CTA Section */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-black">
        <div className="max-w-4xl mx-auto mb-20 text-center">
          <h2 className="text-xs font-bold text-[#D4F238] uppercase tracking-[0.2em] mb-4">
            What They Say
          </h2>
          <TestimonialSwiper testimonials={testimonials} />
        </div>

        <div className="bg-[#D4F238] text-black text-center py-32 relative overflow-hidden group hover-trigger">
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition duration-500"></div>
          <h2 className="text-5xl md:text-8xl font-[family-name:var(--font-syne)] font-bold uppercase mb-8 relative z-10">
            Start The <br />
            Project
          </h2>
          <Link
            href="/contact"
            className="inline-block border-2 border-black px-10 py-4 rounded-full font-bold text-xl uppercase tracking-widest hover:bg-black hover:text-[#D4F238] transition duration-300 relative z-10"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}

function TeamMember({
  member,
}: {
  member: { name: string; role: string; img: string };
}) {
  return (
    <>
      <div className="h-[400px] overflow-hidden grayscale group-hover:grayscale-0 transition duration-500">
        <img
          src={member.img}
          alt={member.name}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="mt-4 border-l-2 border-transparent group-hover:border-[#D4F238] pl-0 group-hover:pl-3 transition-all">
        <h4 className="text-xl font-bold text-white">{member.name}</h4>
        <p className="text-gray-500 text-sm">{member.role}</p>
      </div>
    </>
  );
}
