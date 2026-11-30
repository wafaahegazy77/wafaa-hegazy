"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";
import { createPortal } from "react-dom";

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

    const [hasEnteredViewport, setHasEnteredViewport] =
        useState(false);

    // Index of the item currently under the mouse (null = none)
    const [hoveredIndex, setHoveredIndex] =
        useState<number | null>(null);

    const listRef = useRef<HTMLDivElement | null>(null);

    const progressElementRef =
        useRef<HTMLSpanElement | null>(null);

    // The Web Animation is BOTH the progress bar and the timer.
    // Pausing it pauses the countdown at its exact position.
    const animationRef = useRef<Animation | null>(null);

    // Outer cursor element, moved directly (no React re-render per mousemove)
    const cursorRef = useRef<HTMLDivElement | null>(null);

    // Paused only while the mouse is over the ACTIVE item
    const isPaused =
        hasEnteredViewport &&
        hoveredIndex !== null &&
        hoveredIndex === activeIndex;


    // =========================================================
    // DETECT WHEN ABOUT ENTERS VIEWPORT
    // =========================================================

    useEffect(() => {
        const element = listRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasEnteredViewport(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);


    // =========================================================
    // START TIMER + PROGRESS FOR THE ACTIVE ITEM
    // =========================================================

    useEffect(() => {
        if (!hasEnteredViewport || items.length === 0) return;

        /*
         * Items without a progress bar still need a timer,
         * so we use an animation with a null target in that case.
         */
        const effect = new KeyframeEffect(
            progressElementRef.current,
            [
                { transform: "scaleY(0)" },
                { transform: "scaleY(1)" },
            ],
            {
                duration: AUTO_PLAY_DURATION,
                easing: "linear",
                fill: "forwards",
            }
        );

        const animation = new Animation(effect, document.timeline);

        animation.onfinish = () => {
            setActiveIndex((current) => (current + 1) % items.length);
        };

        animation.play();

        animationRef.current = animation;

        return () => {
            animation.onfinish = null;
            // cancel() also removes the fill, resetting the bar to scaleY(0)
            animation.cancel();
            animationRef.current = null;
        };
    }, [activeIndex, hasEnteredViewport, items.length]);


    // =========================================================
    // PAUSE / RESUME
    // Declared after the effect above so it runs after the
    // animation is (re)created on item change.
    // =========================================================

    useEffect(() => {
        const animation = animationRef.current;

        if (!animation) return;

        if (isPaused) {
            animation.pause();
        } else if (animation.playState === "paused") {
            animation.play();
        }
    }, [isPaused, activeIndex]);


    // =========================================================
    // CURSOR POSITION
    // =========================================================

    const moveCursor = (x: number, y: number) => {
        if (!cursorRef.current) return;

        cursorRef.current.style.transform =
            `translate3d(${x}px, ${y}px, 0)`;
    };


    // =========================================================
    // POINTER HANDLERS (mouse only — touch has no hover)
    // =========================================================

    const handlePointerEnter = (
        event: React.PointerEvent<HTMLElement>,
        index: number
    ) => {
        if (event.pointerType !== "mouse") return;

        moveCursor(event.clientX, event.clientY);
        setHoveredIndex(index);
    };

    const handlePointerMove = (
        event: React.PointerEvent<HTMLElement>
    ) => {
        if (event.pointerType !== "mouse") return;

        moveCursor(event.clientX, event.clientY);
    };

    const handlePointerLeave = (
        event: React.PointerEvent<HTMLElement>
    ) => {
        if (event.pointerType !== "mouse") return;

        setHoveredIndex(null);
    };

    /*
     * Clicking a card makes it active. Since the mouse is already
     * over it, it becomes paused immediately and the pause cursor shows.
     */
    const handleItemClick = (index: number) => {
        if (index === activeIndex) return;

        setActiveIndex(index);
    };


    // =========================================================
    // RENDER
    // =========================================================

    return (
        <>
            <div
                ref={listRef}
                className="portfolio-about-list"
            >
                {items.map((item, index) => {
                    const isActive = activeIndex === index;

                    return (
                        <article
                            key={item.title}
                            className={`portfolio-about-item ${
                                isActive ? "active" : ""
                            } ${
                                isActive && isPaused ? "is-paused" : ""
                            }`}
                            onClick={() => handleItemClick(index)}
                            onPointerEnter={(event) =>
                                handlePointerEnter(event, index)
                            }
                            onPointerMove={handlePointerMove}
                            onPointerLeave={handlePointerLeave}
                        >
                            {/* Icon + Progress */}
                            <div className="portfolio-about-item-side">
                                <div className="portfolio-about-item-icon">
                                    <i className={`fa-regular ${item.icon}`}></i>
                                </div>

                                {item.progress && (
                                    <div className="portfolio-about-item-progress">
                                        <span
                                            ref={
                                                isActive
                                                    ? progressElementRef
                                                    : null
                                            }
                                            className={isActive ? "active" : ""}
                                        ></span>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="portfolio-about-item-content">
                                <h3>{item.title}</h3>

                                <div className="portfolio-about-item-description">
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {/*
             * Pause cursor is portaled to <body> so no transformed or
             * overflow-hidden ancestor (e.g. <Reveal>) can offset or clip it.
             * hasEnteredViewport is only true on the client, so document exists.
             */}
            {hasEnteredViewport &&
                createPortal(
                    <div
                        ref={cursorRef}
                        className="portfolio-about-pause-cursor"
                        aria-hidden="true"
                    >
                        <div
                            className={`portfolio-about-pause-cursor-inner ${
                                isPaused ? "show" : ""
                            }`}
                        >
                            <i className="fa-regular fa-pause"></i>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
};

export default AboutDetails;
