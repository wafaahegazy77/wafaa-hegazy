import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";
import Reveal from "@/components/animations/Reveal";
import GSAPAnimations from "@/components/animations/gsap";

import "./_Experience.scss";

const Experience = async () => {
    const locale = await getLocale();
    const t = await getTranslations("experience");
    const data = await getHomeData(locale);

    return (
        <>
            <GSAPAnimations />
            <section id="experience" className="portfolio-experience">

                <div className="portfolio-experience-content">

                    {/* Section Heading */}
                    <div className="sec_head">

                        <span className="badge letters-line">
                            {t("intro")}
                        </span>

                        <Reveal  animation="fade-up">
                            <h2 className="portfolio-experience-title mb-5 fsz-60 fw-400 mt-3">
                                {t("titleFirst")}{" "}
                                <span className="txt_gradient">
                                    {t("titleHighlight")}
                                </span>
                            </h2>
                        </Reveal>

                    </div>

                    {/* Experience List */}
                    <div className="portfolio-experience-list" id="experienceAccordion">

                        {data.experience.map((item, index) => (
                            <Reveal  animation="fade-up" key={`${item.company}-${index}`}>
                                <div
                                    className="portfolio-experience-item"
                                    
                                >

                                    {/* Experience Header */}
                                    <button
                                        type="button"
                                        className="portfolio-experience-trigger"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#experience-${index}`}
                                        aria-expanded={false}
                                        aria-controls={`experience-${index}`}
                                    >

                                        <div className="portfolio-experience-info">

                                            <span className="portfolio-experience-item-icon">
                                                <i className="fa-regular fa-briefcase"></i>
                                            </span>

                                            <div>
                                                <h3>
                                                    {item.role}
                                                </h3>

                                                <div className="portfolio-experience-meta">
                                                    <span>{item.company}</span>

                                                    {item.date && (
                                                        <>
                                                            <span>•</span>
                                                            <span>{item.date}</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>

                                        </div>

                                        <span className="portfolio-experience-arrow">
                                            <i className="fa-regular fa-arrow-down"></i>
                                        </span>

                                    </button>

                                    {/* Details */}
                                    <div
                                        id={`experience-${index}`}
                                        className="collapse"
                                        data-bs-parent="#experienceAccordion"
                                    >
                                        <div className="portfolio-experience-details">

                                            {item.location && (
                                                <div className="portfolio-experience-location">
                                                    <i className="fa-regular fa-location-dot"></i>
                                                    <span>{item.location}</span>
                                                </div>
                                            )}

                                            <ul>
                                                {item.details.map((detail, detailIndex) => (
                                                    <li key={detailIndex}>
                                                        {detail}
                                                    </li>
                                                ))}
                                            </ul>

                                            {item.companyUrl && (
                                                <a
                                                    href={item.companyUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="portfolio-experience-company-link"
                                                >
                                                    {t("visitCompany")}
                                                    <i className="fa-regular fa-arrow-up-right"></i>
                                                </a>
                                            )}

                                        </div>
                                    </div>

                                </div>
                            </Reveal>
                        ))}

                    </div>

                </div>

            </section>
        </>
    );
};

export default Experience;