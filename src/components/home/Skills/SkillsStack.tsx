"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SkillCategory {
    title: string;
    skills: string;
}

interface SkillsStackProps {
    categories: SkillCategory[];
}

const CARD_GAP = 18;
const CARD_SCALE_STEP = 0.025;
const CARD_BLUR = 8;

const SkillsStack = ({ categories }: SkillsStackProps) => {
    const stackRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const stack = stackRef.current;

        if (!stack || categories.length === 0) return;

        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>(
                ".portfolio-skills-card"
            );

            if (!cards.length) return;

            const cardHeight = cards[0].offsetHeight;

            /*
             * Total distance required to build the stack.
             */
            const stackDistance =
                (cards.length - 1) * cardHeight;

            /*
             * Keep the stack below the section heading.
             */
            const stackTop = 0;

            /*
             * Prepare cards.
             */
            cards.forEach((card, index) => {
                const inner = card.querySelector<HTMLElement>(
                    ".portfolio-skills-card-inner"
                );

                if (!inner) return;

                gsap.set(card, {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    zIndex: index + 1,
                });

                gsap.set(card, {
                    y: index * cardHeight,
                });

                /*
                 * Cards that are still below the stack
                 * start slightly blurred.
                 *
                 * The first card stays completely clear.
                 */
                gsap.set(inner, {
                    filter:
                        index === 0
                            ? "blur(0px)"
                            : `blur(${CARD_BLUR}px)`,
                });
            });

            /*
             * One ScrollTrigger controls the whole stack.
             */
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: stack,

                    start: "top top",

                    end: `+=${stackDistance + window.innerHeight}`,

                    pin: true,
                    pinSpacing: true,

                    scrub: true,

                    invalidateOnRefresh: true,
                },
            });

            /*
             * Build the stack.
             */
            cards.forEach((card, index) => {
                if (index === 0) return;

                const inner = card.querySelector<HTMLElement>(
                    ".portfolio-skills-card-inner"
                );

                if (!inner) return;

                const previousCards = cards.slice(0, index);

                /*
                 * Move the current card into the stack
                 * while removing its blur.
                 */
                timeline.to(
                    card,
                    {
                        y: stackTop + index * CARD_GAP,

                        duration: 1,

                        ease: "none",
                    },
                    index - 1
                );

                timeline.to(
                    inner,
                    {
                        filter: "blur(0px)",

                        duration: 1,

                        ease: "none",
                    },
                    index - 1
                );

                /*
                 * Slightly scale previous cards.
                 */
                previousCards.forEach(
                    (previousCard, previousIndex) => {
                        const previousInner =
                            previousCard.querySelector<HTMLElement>(
                                ".portfolio-skills-card-inner"
                            );

                        if (!previousInner) return;

                        timeline.to(
                            previousInner,
                            {
                                scale:
                                    1 -
                                    (index - previousIndex) *
                                        CARD_SCALE_STEP,

                                duration: 1,

                                ease: "none",
                            },
                            index - 1
                        );
                    }
                );
            });

            /*
             * Keep the final stack visible for a short moment.
             */
            timeline.to(
                {},
                {
                    duration: 0.7,
                }
            );

            ScrollTrigger.refresh();
        }, stackRef);

        return () => {
            ctx.revert();
        };
    }, [categories]);

    return (
        <div
            ref={stackRef}
            className="portfolio-skills-stack"
        >
            {categories.map((category, index) => (
                <div
                    className="portfolio-skills-card"
                    key={`${category.title}-${index}`}
                >
                    <div className="portfolio-skills-card-inner">

                        <div className="portfolio-skills-card-content">
                            <h3>
                                {category.title}
                            </h3>

                            <p>
                                {category.skills}
                            </p>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
};

export default SkillsStack;