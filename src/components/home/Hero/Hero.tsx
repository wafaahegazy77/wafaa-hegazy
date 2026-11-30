import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";

import "./_Hero.scss";
import Reveal from "@/components/animations/Reveal";
import GSAPAnimations from "@/components/animations/gsap";

const Hero = async () => {
    const locale = await getLocale();
    const t = await getTranslations("hero");
    const data = await getHomeData(locale);

    return (
        <>
            <GSAPAnimations />
            <section id="home" className="portfolio-hero">

                <div className="portfolio-hero-content">

                    <div className="sec_head ">

                        <span className="badge letters-line">
                            {t("intro")}
                        </span>

                        <Reveal  animation="fade-up" trigger="load">
                            <h1 className="portfolio-hero-title ">
                                <span className="">{data.hero.title.line1} </span>
                                <span className="">{data.hero.title.line2} </span>
                                <span className="txt_gradient">
                                    {data.hero.title.highlight}
                                </span>
                            </h1>
                        </Reveal>
                    </div>




                    {/* Description */}
                    <div className="portfolio-hero-description col-lg-10">
                        <Reveal  animation="fade-down" trigger="load">
                            <p>
                                {data.hero.description}
                            </p>
                        </Reveal>

                    </div>

                    {/* Actions */}
                    <div className="portfolio-hero-actions">
                        <Reveal  animation="zoom-in" trigger="load">

                            {/* Plain anchor: in-page hash links must not be locale-prefixed */}
                            <a
                                className="butn gradient_butn hvr-txt-trans px-5 "
                                href="#projects"
                            >
                                <div
                                    className="txt"
                                    data-text={t("exploreWork")}
                                >
                                    <span>{t("exploreWork")}</span>
                                </div>
                            </a>
                        </Reveal>
                        <Reveal  animation="zoom-in" trigger="load">

                            {/* Plain anchor: static files in /public must not be locale-prefixed */}
                            <a
                                className="butn white_border_butn hvr-icon-slide-out-in px-5 "
                                href="/files/Wafaa_Hegazy_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <div className="txt" >
                                    <span>{t("downloadCv")}</span>
                                </div>

                                {/* Current icon */}
                                <span className="hvr-icon hvr-icon-current">
                                    <i className="fa-regular fa-download"></i>
                                </span>

                                {/* Next icon */}
                                <span className="hvr-icon hvr-icon-next">
                                    <i className="fa-regular fa-arrow-right"></i>
                                </span>
                            </a>
                        </Reveal>
                    </div>

                </div>

            </section>
        </>

    );
};

export default Hero;