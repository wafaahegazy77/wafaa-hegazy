"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

type AboutItem = {
    title: string;
    description: string;
    icon: string;
    progress: boolean;
};

type AboutDetailsProps = {
    items: AboutItem[];
};

const AUTO_PLAY_DURATION = 3500;

const AboutDetails = ({ items }: AboutDetailsProps) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const startedAtRef = useRef<number>(Date.now());
    const remainingTimeRef = useRef<number>(AUTO_PLAY_DURATION);

    // ---------------- Clear Timer ----------------

    const clearAutoPlayTimer = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    // ---------------- Start Timer ----------------

    const startAutoPlayTimer = (duration: number) => {
        clearAutoPlayTimer();

        startedAtRef.current = Date.now();

        timerRef.current = setTimeout(() => {
            setActiveIndex((current) => {
                return (current + 1) % items.length;
            });
        }, duration);
    };

    // ---------------- Active Item Changed ----------------

    useEffect(() => {
        remainingTimeRef.current = AUTO_PLAY_DURATION;

        if (!isPaused) {
            startAutoPlayTimer(
                remainingTimeRef.current
            );
        }

        return () => {
            clearAutoPlayTimer();
        };
    }, [activeIndex, items.length]);

    // ---------------- Pause ----------------

    const handleMouseEnter = () => {
        setIsPaused(true);

        if (timerRef.current) {
            const elapsed =
                Date.now() - startedAtRef.current;

            remainingTimeRef.current = Math.max(
                remainingTimeRef.current - elapsed,
                0
            );
        }

        clearAutoPlayTimer();
    };

    // ---------------- Resume ----------------

    const handleMouseLeave = () => {
        setIsPaused(false);

        if (remainingTimeRef.current <= 0) {
            setActiveIndex((current) => {
                return (current + 1) % items.length;
            });

            return;
        }

        startAutoPlayTimer(
            remainingTimeRef.current
        );
    };

    // ---------------- Click ----------------

    const handleItemClick = (index: number) => {
        if (index === activeIndex) {
            return;
        }

        remainingTimeRef.current =
            AUTO_PLAY_DURATION;

        setActiveIndex(index);
    };

    // ---------------- Cleanup ----------------

    useEffect(() => {
        return () => {
            clearAutoPlayTimer();
        };
    }, []);

    return (
        <div className="portfolio-about-list">

            {items.map((item, index) => {

                const isActive =
                    activeIndex === index;

                return (
                    <article
                        key={item.title}
                        className={`portfolio-about-item ${
                            isActive ? "active" : ""
                        }`}
                        onClick={() =>
                            handleItemClick(index)
                        }
                        onMouseEnter={
                            handleMouseEnter
                        }
                        onMouseLeave={
                            handleMouseLeave
                        }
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
                                            isActive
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
                );
            })}

        </div>
    );
};

export default AboutDetails;