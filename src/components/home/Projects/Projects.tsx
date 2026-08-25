import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";
import { Link } from "@/i18n/routing";
import ProjectCard from "@/components/projects/ProjectCard";
import "./_Projects.scss";

const Projects = async () => {
    const locale = await getLocale();
    const t = await getTranslations("projects");
    const data = await getHomeData(locale);

    const featuredProjects = data.projects.slice(0, 3);

    return (
        <section
            id="projects"
            className="portfolio-projects"
        >

            <div className="portfolio-projects-content">

                {/* Section Heading */}
                <div className="sec_head mb-5 pb-4 ">
                    <div className="d-flex align-items-end justify-content-between flex-wrap">
                        <div className="">
                            <span className="badge">
                                {t("intro")}
                            </span>

                            <h2 className="portfolio-projects-title fsz-60 fw-400 mt-3">
                                {t("titleFirst")}{" "}
                                <span className="txt_gradient">
                                    {t("titleHighlight")}
                                </span>
                            </h2>
                        </div>
                        <Link
                            href="/projects"
                            className="butn white_border_butn hvr-icon-slide-out-in px-5"
                        >
                            <div className="txt">
                                <span>
                                    {t("viewAll")}
                                </span>
                            </div>

                            <span className="hvr-icon hvr-icon-current">
                                <i className="fa-regular fa-arrow-up-right"></i>
                            </span>

                            <span className="hvr-icon hvr-icon-next">
                                <i className="fa-regular fa-arrow-right"></i>
                            </span>
                        </Link>

                    </div>


                </div>

                {/* Projects List */}
                <div className="portfolio-projects-list">
                    <div className="row">
                        {featuredProjects.map((project, index) => (
                            <div className="col-lg-4" key={`${project.title}-${index}`}>
                                <ProjectCard
                                    project={project}
                                />
                            </div>
                        ))}

                    </div>



                </div>

                {/* View All Projects */}
                <div className="portfolio-projects-footer">



                </div>

            </div>

        </section>
    );
};

export default Projects;