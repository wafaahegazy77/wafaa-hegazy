import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";

import AboutDetails from "./AboutDetails";

import "./_About.scss";
import Reveal from "@/components/animations/Reveal";
import GSAPAnimations from "@/components/animations/gsap";


const About = async () => {
    const locale = await getLocale();
    const t = await getTranslations("about");
    const data = await getHomeData(locale);

    const aboutItems = [
        {
            title: t("education.title"),
            description: data.about.education,
            icon: "fa-graduation-cap",
            progress: true,
        },
        {
            title: t("development.title"),
            description: data.about.development,
            icon: "fa-code",
            progress: true,
        },
        {
            title: t("beyond.title"),
            description: data.about.beyond,
            icon: "fa-layer-group",
            progress: false,
        },
    ];

    return (
        <>
            <GSAPAnimations />
            <section
                id="about"
                className="portfolio-about"
            >

                <div className="portfolio-about-content">

                    {/* Section Heading */}
                    <div className="sec_head">

                        <span className="badge letters-line">
                            {t("intro")}
                        </span>

                        <Reveal  animation="fade-up">

                            <h2 className="portfolio-about-title mb-5 fsz-60 fw-400 mt-3">
                                {t("titleFirst")}{" "}
                                <span className="txt_gradient">
                                    {t("titleHighlight")}
                                </span>
                            </h2>
                        </Reveal>

                    </div>

                    {/* About Items */}
                    <Reveal  animation="fade-up">
                        <AboutDetails items={aboutItems} />
                    </Reveal>

                </div>

            </section>
        </>
    );
};

export default About;