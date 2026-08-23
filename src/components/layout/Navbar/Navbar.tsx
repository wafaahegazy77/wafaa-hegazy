"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";

import "./_Navbar.scss";

const sections = [
    "home",
    "about",
    "experience",
    "skills",
    "projects",
    "contact",
];

export default function Navbar() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const t = useTranslations("navbar");

    const [activeSection, setActiveSection] = useState("home");

    const toggleLanguage = () => {
        const nextLocale = locale === "ar" ? "en" : "ar";

        router.replace(pathname, {
            locale: nextLocale,
        });
    };

    useEffect(() => {
        const sectionElements = sections
            .map((id) => document.getElementById(id))
            .filter(Boolean) as HTMLElement[];

        if (!sectionElements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(visibleSections[0].target.id);
                }
            },
            {
                threshold: [0.2, 0.4, 0.6, 0.8],
                rootMargin: "-20% 0px -50% 0px",
            }
        );

        sectionElements.forEach((section) => {
            observer.observe(section);
        });

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <nav className="portfolio-navbar">
            <div className="portfolio-navbar-inner">

                {/* Home */}
                <a
                    href="#home"
                    className={`portfolio-navbar-link ${
                        activeSection === "home" ? "active" : ""
                    }`}
                    data-tooltip={t("home")}
                    aria-label={t("home")}
                >
                    <i className="fa-regular fa-house"></i>
                </a>

                {/* About */}
                <a
                    href="#about"
                    className={`portfolio-navbar-link ${
                        activeSection === "about" ? "active" : ""
                    }`}
                    data-tooltip={t("about")}
                    aria-label={t("about")}
                >
                    <i className="fa-regular fa-user"></i>
                </a>

                {/* Experience */}
                <a
                    href="#experience"
                    className={`portfolio-navbar-link ${
                        activeSection === "experience" ? "active" : ""
                    }`}
                    data-tooltip={t("experience")}
                    aria-label={t("experience")}
                >
                    <i className="fa-regular fa-briefcase"></i>
                </a>

                {/* Skills */}
                <a
                    href="#skills"
                    className={`portfolio-navbar-link ${
                        activeSection === "skills" ? "active" : ""
                    }`}
                    data-tooltip={t("skills")}
                    aria-label={t("skills")}
                >
                    <i className="fa-regular fa-code"></i>
                </a>

                {/* Projects */}
                <a
                    href="#projects"
                    className={`portfolio-navbar-link ${
                        activeSection === "projects" ? "active" : ""
                    }`}
                    data-tooltip={t("projects")}
                    aria-label={t("projects")}
                >
                    <i className="fa-regular fa-folder-open"></i>
                </a>

                {/* Contact */}
                <a
                    href="#contact"
                    className={`portfolio-navbar-link ${
                        activeSection === "contact" ? "active" : ""
                    }`}
                    data-tooltip={t("contact")}
                    aria-label={t("contact")}
                >
                    <i className="fa-regular fa-envelope"></i>
                </a>

                {/* Language */}
                <button
                    type="button"
                    className="portfolio-navbar-link portfolio-navbar-language"
                    data-tooltip={t("language")}
                    aria-label={t("language")}
                    onClick={toggleLanguage}
                >
                    <i className="fa-regular fa-language"></i>
                </button>

            </div>
        </nav>
    );
}