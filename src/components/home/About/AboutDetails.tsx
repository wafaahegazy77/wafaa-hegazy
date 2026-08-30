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

    const [hasEnteredViewport, setHasEnteredViewport] =
        useState(false);

    const [cursorPosition, setCursorPosition] = useState({
        x: 0,
        y: 0,
    });

    const [showPauseCursor, setShowPauseCursor] =
        useState(false);

    const timerRef =
        useRef<ReturnType<typeof setTimeout> | null>(null);

    const progressAnimationRef =
        useRef<Animation | null>(null);

    const startedAtRef =
        useRef<number>(0);

    const remainingTimeRef =
        useRef<number>(AUTO_PLAY_DURATION);

    const progressElementRef =
        useRef<HTMLSpanElement | null>(null);

    const listRef =
        useRef<HTMLDivElement | null>(null);


    // =========================================================
    // DETECT WHEN ABOUT ENTERS VIEWPORT
    // =========================================================

    useEffect(() => {
        const element = listRef.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasEnteredViewport(true);

                    observer.disconnect();
                }
            },
            {
                threshold: 0.2,
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, []);


    // =========================================================
    // CLEAR TIMER
    // =========================================================

    const clearAutoPlayTimer = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };


    // =========================================================
    // STOP PROGRESS
    // =========================================================

    const stopProgressAnimation = () => {
        if (progressAnimationRef.current) {
            progressAnimationRef.current.cancel();
            progressAnimationRef.current = null;
        }

        if (progressElementRef.current) {
            progressElementRef.current.style.transform =
                "scaleY(0)";
        }
    };


    // =========================================================
    // START TIMER
    // =========================================================

    const startAutoPlayTimer = (duration: number) => {
        clearAutoPlayTimer();

        startedAtRef.current = Date.now();

        timerRef.current = setTimeout(() => {
            setActiveIndex((current) => {
                return (current + 1) % items.length;
            });
        }, duration);
    };


    // =========================================================
    // START PROGRESS
    // =========================================================

    const startProgressAnimation = () => {

        /*
         * IMPORTANT:
         *
         * The timer must ALWAYS start,
         * even when the current item has
         * progress: false.
         */
        startAutoPlayTimer(
            AUTO_PLAY_DURATION
        );


        /*
         * Some items don't have a progress bar.
         * That's completely fine.
         */
        const element =
            progressElementRef.current;

        if (!element) {
            return;
        }


        /*
         * Reset progress completely.
         */
        element.style.transform =
            "scaleY(0)";


        /*
         * Create a fresh animation for
         * every active item.
         */
        const animation =
            element.animate(
                [
                    {
                        transform: "scaleY(0)",
                    },
                    {
                        transform: "scaleY(1)",
                    },
                ],
                {
                    duration:
                        AUTO_PLAY_DURATION,

                    easing: "linear",

                    fill: "forwards",
                }
            );


        progressAnimationRef.current =
            animation;
    };


    // =========================================================
    // ACTIVE ITEM CHANGED
    // =========================================================

    useEffect(() => {

        if (
            !hasEnteredViewport ||
            items.length === 0
        ) {
            return;
        }


        /*
         * Stop everything belonging
         * to the previous item.
         */
        clearAutoPlayTimer();

        stopProgressAnimation();


        /*
         * Every item gets a fresh
         * 3.5 second duration.
         */
        remainingTimeRef.current =
            AUTO_PLAY_DURATION;


        /*
         * Wait until React has rendered
         * the new active item.
         */
        const frame =
            requestAnimationFrame(() => {

                startProgressAnimation();

            });


        return () => {

            cancelAnimationFrame(frame);

            clearAutoPlayTimer();

            stopProgressAnimation();

        };

    }, [
        activeIndex,
        hasEnteredViewport,
        items.length,
    ]);


    // =========================================================
    // PAUSE
    // =========================================================

    const handleMouseEnter = (
        event: React.MouseEvent<HTMLElement>,
        index: number
    ) => {

        if (
            index !== activeIndex ||
            !hasEnteredViewport
        ) {
            return;
        }


        setIsPaused(true);

        setShowPauseCursor(true);


        setCursorPosition({
            x: event.clientX,
            y: event.clientY,
        });


        /*
         * Calculate exactly how much
         * time has passed.
         */
        const elapsed =
            Date.now() -
            startedAtRef.current;


        remainingTimeRef.current =
            Math.max(
                AUTO_PLAY_DURATION -
                    elapsed,
                0
            );


        /*
         * Pause progress at its
         * exact current position.
         */
        if (
            progressAnimationRef.current
        ) {

            progressAnimationRef.current.pause();

        }


        /*
         * Pause timer.
         */
        clearAutoPlayTimer();

    };


    // =========================================================
    // MOUSE MOVE
    // =========================================================

    const handleMouseMove = (
        event: React.MouseEvent<HTMLElement>,
        index: number
    ) => {

        if (
            index !== activeIndex ||
            !hasEnteredViewport
        ) {
            return;
        }


        setCursorPosition({
            x: event.clientX,
            y: event.clientY,
        });

    };


    // =========================================================
    // RESUME
    // =========================================================

    const handleMouseLeave = (
        index: number
    ) => {

        if (
            index !== activeIndex ||
            !hasEnteredViewport
        ) {
            return;
        }


        setIsPaused(false);

        setShowPauseCursor(false);


        /*
         * If the timer has already reached
         * zero, move to the next item.
         */
        if (
            remainingTimeRef.current <= 0
        ) {

            setActiveIndex((current) => {

                return (
                    (current + 1) %
                    items.length
                );

            });

            return;
        }


        /*
         * Resume progress.
         *
         * Items without a progress bar
         * simply skip this part.
         */
        if (
            progressAnimationRef.current
        ) {

            progressAnimationRef.current.play();

        }


        /*
         * Resume timer from remaining time.
         */
        startAutoPlayTimer(
            remainingTimeRef.current
        );

    };


    // =========================================================
    // CLICK
    // =========================================================

    const handleItemClick = (
        index: number
    ) => {

        if (
            index === activeIndex
        ) {
            return;
        }


        clearAutoPlayTimer();

        stopProgressAnimation();


        setShowPauseCursor(false);

        setIsPaused(false);


        remainingTimeRef.current =
            AUTO_PLAY_DURATION;


        setActiveIndex(index);

    };


    // =========================================================
    // CLEANUP
    // =========================================================

    useEffect(() => {

        return () => {

            clearAutoPlayTimer();

            stopProgressAnimation();

        };

    }, []);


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

                    const isActive =
                        activeIndex === index;


                    return (
                        <article
                            key={item.title}

                            className={`portfolio-about-item ${
                                isActive
                                    ? "active"
                                    : ""
                            }`}

                            onClick={() =>
                                handleItemClick(
                                    index
                                )
                            }

                            onMouseEnter={(event) =>
                                handleMouseEnter(
                                    event,
                                    index
                                )
                            }

                            onMouseMove={(event) =>
                                handleMouseMove(
                                    event,
                                    index
                                )
                            }

                            onMouseLeave={() =>
                                handleMouseLeave(
                                    index
                                )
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
                                            ref={
                                                isActive
                                                    ? progressElementRef
                                                    : null
                                            }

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
                                        {
                                            item.description
                                        }
                                    </p>

                                </div>

                            </div>

                        </article>
                    );

                })}

            </div>


            {/* Pause Cursor */}

            <div
                className={`portfolio-about-pause-cursor ${
                    showPauseCursor
                        ? "show"
                        : ""
                }`}

                style={{
                    left:
                        cursorPosition.x,

                    top:
                        cursorPosition.y,
                }}
            >

                <i className="fa-regular fa-pause"></i>

            </div>
        </>
    );
};

export default AboutDetails;