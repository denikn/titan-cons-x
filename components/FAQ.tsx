"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQProps {
    items: FAQItem[];
}

export default function FAQ({ items }: FAQProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="space-y-4">
            {items.map((item, index) => (
                <div
                    key={index}
                    className={`border border-white/10 rounded-lg p-6 cursor-pointer hover:bg-white/5 transition faq-item ${activeIndex === index ? "faq-active" : ""
                        }`}
                    onClick={() => toggleFaq(index)}
                >
                    <div className="flex justify-between items-center">
                        <h4 className="text-xl font-[family-name:var(--font-syne)] font-bold">
                            {item.question}
                        </h4>
                        <FontAwesomeIcon
                            icon={faChevronDown}
                            className="text-[#D4F238] transition duration-300"
                        />
                    </div>
                    <div className="faq-content">
                        <p className="text-gray-400 mt-4 leading-relaxed">{item.answer}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
