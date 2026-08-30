import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";
import Reveal from "@/components/animations/Reveal";
import GSAPAnimations from "@/components/animations/gsap";

import SkillsStack from "./SkillsStack";
import "./_Skills.scss";

const Skills = async () => {
    const locale = await getLocale();
    const t = await getTranslations("skills");
    const data = await getHomeData(locale);

    return (
        <>
            <GSAPAnimations />
            <section id="skills" className="portfolio-skills">

                <div className="portfolio-skills-content">

                    {/* Section Heading */}
                    <div className="sec_head">

                        <span className="badge letters-line">
                            {t("intro")}
                        </span>
                        
                        <Reveal  animation="fade-up">
                            <h2 className="portfolio-skills-title mb-5 fsz-60 fw-400 mt-3">
                                {t("titleFirst")}{" "}
                                <span className="txt_gradient">
                                    {t("titleHighlight")}
                                </span>
                            </h2>
                        </Reveal>

                    </div>

                    <SkillsStack categories={data.skills.categories} />

                </div>

            </section>
        </>
    );
};

export default Skills;