import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";

import ProjectsGrid from "./ProjectsGrid";

import "./_ProjectsPage.scss";

const ProjectsPage = async () => {
    const locale = await getLocale();
    const t = await getTranslations("projects");
    const data = await getHomeData(locale);

    return (
        <main>

            <section className="portfolio-projects-page">
                <div className="container">

                    {/* Page Heading */}
                    <div className="sec_head">

                        <span className="badge">
                            {t("intro")}
                        </span>

                        <h1 className="portfolio-projects-page-title fsz-60 fw-400 mt-3">
                            {t("titleFirst")}{" "}
                            <span className="txt_gradient">
                                {t("titleHighlight")}
                            </span>
                        </h1>

                    </div>

                    <ProjectsGrid
                        projects={data.projects}
                    />
                </div>

                <div className="portfolio-page-video">
                    <video
                        className="hero-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                    >
                        <source
                            src="https://visiblo-theme.tavonline.co/version-3/wp-content/uploads/sites/3/2026/03/12487101_1920_1080_25fps.mp4"
                            type="video/mp4"
                        />
                    </video>
                </div>
            </section>

        </main>
    );
};

export default ProjectsPage;