"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import { useTranslations } from "next-intl";

import ProjectCard from "@/components/projects/ProjectCard";
import Reveal from "@/components/animations/Reveal";
import { useLenis } from "@/components/LenisProvider";

interface Project {
    title: string;
    category: string;
    image: string;
    url: string;
}

interface ProjectsGridProps {
    projects: Project[];
}

const PROJECTS_PER_PAGE = 9;

const ProjectsGrid = ({
    projects,
}: ProjectsGridProps) => {
    const [currentPage, setCurrentPage] =
        useState(1);

    const isFirstRender = useRef(true);

    const lenis = useLenis();

    const t = useTranslations("portfolio");

    const totalPages = Math.ceil(
        projects.length / PROJECTS_PER_PAGE
    );

    const startIndex =
        (currentPage - 1) *
        PROJECTS_PER_PAGE;

    const currentProjects =
        projects.slice(
            startIndex,
            startIndex + PROJECTS_PER_PAGE
        );


    // =========================================================
    // CHANGE PAGE
    // =========================================================

    const changePage = (page: number) => {
        if (
            page === currentPage ||
            page < 1 ||
            page > totalPages
        ) {
            return;
        }

        setCurrentPage(page);
    };


    // =========================================================
    // SCROLL AFTER PAGE CHANGE
    // =========================================================

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const scrollToGrid = () => {
            const grid =
                document.querySelector(
                    ".portfolio-projects-page-grid-wrapper"
                );

            if (!grid) return;

            const top =
                grid.getBoundingClientRect().top +
                window.scrollY;

            if (lenis) {
                lenis.scrollTo(top, {
                    duration: 1,
                });
            } else {
                window.scrollTo({
                    top,
                    behavior: "smooth",
                });
            }
        };

        const timeout = setTimeout(
            scrollToGrid,
            50
        );

        return () => {
            clearTimeout(timeout);
        };
    }, [currentPage, lenis]);


    return (
        <div className="portfolio-projects-page-grid-wrapper">

            {/* Projects */}

            <div className="portfolio-projects-page-grid">

                <div className="row">

                    {currentProjects.map(
                        (project, index) => (

                            <div
                                className="col-lg-4 col-md-6"
                                key={`${project.title}-${startIndex + index}`}
                            >

                                <Reveal
                                    animation="fade-up"
                                >
                                    <ProjectCard
                                        project={project}
                                    />
                                </Reveal>

                            </div>

                        )
                    )}

                </div>

            </div>


            {/* Pagination */}

            {totalPages > 1 && (

                <nav
                    className="portfolio-projects-pagination"
                    aria-label={t("pagination")}
                >

                    <button
                        type="button"
                        disabled={
                            currentPage === 1
                        }
                        onClick={() =>
                            changePage(
                                currentPage - 1
                            )
                        }
                        aria-label={t("previousPage")}
                    >
                        <i className="fa-regular fa-arrow-left"></i>
                    </button>


                    <div className="portfolio-projects-pagination-pages">

                        {Array.from(
                            {
                                length: totalPages,
                            },
                            (_, index) =>
                                index + 1
                        ).map((page) => (

                            <button
                                type="button"
                                key={page}
                                className={
                                    currentPage ===
                                    page
                                        ? "active"
                                        : ""
                                }
                                aria-current={
                                    currentPage === page
                                        ? "page"
                                        : undefined
                                }
                                onClick={() =>
                                    changePage(page)
                                }
                            >
                                {String(
                                    page
                                ).padStart(
                                    2,
                                    "0"
                                )}
                            </button>

                        ))}

                    </div>


                    <button
                        type="button"
                        disabled={
                            currentPage ===
                            totalPages
                        }
                        onClick={() =>
                            changePage(
                                currentPage + 1
                            )
                        }
                        aria-label={t("nextPage")}
                    >
                        <i className="fa-regular fa-arrow-right"></i>
                    </button>

                </nav>

            )}

        </div>
    );
};

export default ProjectsGrid;