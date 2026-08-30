"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


/* =====================================================
   LETTERS LINE
   ===================================================== */

const initLettersLine = (
    element: HTMLElement
) => {

    // Prevent duplicate initialization
    if (
        element.dataset.gsapLettersProcessed === "true"
    ) {
        return;
    }

    element.dataset.gsapLettersProcessed = "true";


    /*
     * Save the original HTML so we can restore it
     * when the component unmounts.
     */
    const originalHTML =
        element.innerHTML;


    /*
     * Convert text nodes into word spans.
     *
     * We do this ONLY after hydration inside
     * useLayoutEffect, so React and the server
     * render the exact same HTML first.
     */
    const walker =
        document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT
        );


    const textNodes: Text[] = [];

    let node: Node | null;

    while (
        (node = walker.nextNode())
    ) {

        if (
            node.textContent &&
            node.textContent.trim() !== ""
        ) {
            textNodes.push(
                node as Text
            );
        }
    }


    textNodes.forEach(
        (textNode) => {

            const text =
                textNode.textContent || "";

            const parent =
                textNode.parentNode;

            if (!parent) return;


            const fragment =
                document.createDocumentFragment();


            /*
             * Keep spaces exactly as they are.
             */
            const parts =
                text.split(/(\s+)/);


            parts.forEach(
                (part) => {

                    if (
                        part.trim() === ""
                    ) {

                        fragment.appendChild(
                            document.createTextNode(
                                part
                            )
                        );

                        return;
                    }


                    const word =
                        document.createElement(
                            "span"
                        );


                    word.className =
                        "letters-line-word";


                    word.textContent =
                        part;


                    word.style.display =
                        "inline-block";


                    word.style.whiteSpace =
                        "nowrap";


                    fragment.appendChild(
                        word
                    );
                }
            );


            parent.replaceChild(
                fragment,
                textNode
            );
        }
    );


    const words =
        element.querySelectorAll<HTMLElement>(
            ".letters-line-word"
        );


    /*
     * Initial state
     *
     * Same animation you had before.
     */
    gsap.set(words, {

        scale: 1.5,

        filter: "blur(20px)",

        opacity: 0,

        x: 50,

    });


    /*
     * Animation
     */
    const tween =
        gsap.to(words, {

            scale: 1,

            filter: "blur(0px)",

            opacity: 1,

            x: 0,

            duration: 0.6,

            delay: 0.1,

            stagger: 0.1,

            ease: "power4.out",

            scrollTrigger: {

                trigger: element,

                start: "top 110%",

                toggleActions:
                    "play none none none",

            },

        });


    /*
     * Cleanup
     */
    return () => {

        tween.kill();

        element.innerHTML =
            originalHTML;

        delete element.dataset
            .gsapLettersProcessed;

    };
};


/* =====================================================
   GSAP ANIMATIONS
   ===================================================== */

export default function GSAPAnimations() {

    useLayoutEffect(() => {

        const cleanups: Array<
            () => void
        > = [];


        const elements =
            document.querySelectorAll<HTMLElement>(
                ".letters-line"
            );


        elements.forEach(
            (element) => {

                const cleanup =
                    initLettersLine(
                        element
                    );

                if (cleanup) {
                    cleanups.push(
                        cleanup
                    );
                }

            }
        );


        ScrollTrigger.refresh();


        return () => {

            cleanups.forEach(
                (cleanup) =>
                    cleanup()
            );

            ScrollTrigger.refresh();

        };

    }, []);


    return null;
}