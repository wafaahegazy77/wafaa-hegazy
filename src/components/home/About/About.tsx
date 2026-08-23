import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";

import "./_About.scss";

const About = async () => {
    const locale = await getLocale();
    const t = await getTranslations("about");
    const data = await getHomeData(locale);

    return (
        <section id="about" className="portfolio-about">

            <div className="portfolio-about-content">

                {/* Section Heading */}
                <div className="sec_head">

                    <span className="badge">
                        {t("intro")}
                    </span>

                    <h2 className="portfolio-about-title mb-5 fsz-60 fw-400 mt-3">
                        {t("titleFirst")}{" "}
                        <span className="txt_gradient">
                            {t("titleHighlight")}
                        </span>
                    </h2>

                </div>

                {/* Description */}
                <div className="portfolio-about-description">

                    <p>
                        {data.about.description}
                    </p>

                </div>

            </div>

        </section>
    );
};

export default About;