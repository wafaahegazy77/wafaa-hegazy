"use client";

import { useEffect, useState } from "react";

type AboutItem = {
    title: string;
    description: string;
    icon: string;
    progress: boolean;
};

type AboutDetailsProps = {
    items: AboutItem[];
};

const AboutDetails = ({ items }: AboutDetailsProps) => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setActiveIndex((current) => {
                return (current + 1) % items.length;
            });
        }, 3500);

        return () => clearTimeout(timer);
    }, [activeIndex, items.length]);

    return (
        <div className="portfolio-about-list">

            {items.map((item, index) => (
                <article
                    key={item.title}
                    className={`portfolio-about-item ${
                        activeIndex === index ? "active" : ""
                    }`}
                    onClick={() => setActiveIndex(index)}
                >

                    {/* Icon + Progress */}
                    <div className="portfolio-about-item-side">

                        <div className="portfolio-about-item-icon">
                            <i
                                className={`fa-regular ${item.icon}`}
                            ></i>
                        </div>

                        {item.progress && (
                            <div className="portfolio-about-item-progress">
                                <span
                                    className={
                                        activeIndex === index
                                            ? "active"
                                            : ""
                                    }
                                ></span>
                            </div>
                        )}

                    </div>

                    {/* Content */}
                    <div className="portfolio-about-item-content">

                        <h3>
                            {item.title}
                        </h3>

                        <div className="portfolio-about-item-description">
                            <p>
                                {item.description}
                            </p>
                        </div>

                    </div>

                </article>
            ))}

        </div>
    );
};

export default AboutDetails;