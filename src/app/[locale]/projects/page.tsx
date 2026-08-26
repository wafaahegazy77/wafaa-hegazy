import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";

import ProjectsGrid from "./ProjectsGrid";

import "./_ProjectsPage.scss";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";

const ProjectsPage = async () => {
    const locale = await getLocale();
    const t = await getTranslations("portfolio");
    const data = await getHomeData(locale);

    return (
        <>
            <div className="container-fluid px-lg-5">
                <div className="row">
                    <div className="col-lg-3">
                        <Sidebar />
                    </div>
                    <div className="col-lg-9">
                        <main className="main">
                            <section className="portfolio-projects-page">
                                {/* Page Heading */}
                                <div className="sec_head mb-5 pb-3">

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
                            </section>
                        </main>

                         <Footer />
                    </div>
                </div>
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

         
        </>
       
    );
};

export default ProjectsPage;