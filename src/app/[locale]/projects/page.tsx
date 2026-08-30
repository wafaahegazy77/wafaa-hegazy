import { getLocale, getTranslations } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";
import { Link } from "@/i18n/routing";

import ProjectsGrid from "./ProjectsGrid";

import "./_ProjectsPage.scss";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import Reveal from "@/components/animations/Reveal";
import GSAPAnimations from "@/components/animations/gsap";

const ProjectsPage = async () => {
    const locale = await getLocale();
    const t = await getTranslations("portfolio");
    const data = await getHomeData(locale);

    return (
        <>
            <GSAPAnimations />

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
                                    <div className="d-flex align-items-start justify-content-between flex-wrap">
                                        <div className="">
                                            <span className="badge letters-line">
                                                {t("intro")}
                                            </span>

                                            <Reveal animation="fade-up">

                                                <h1 className="portfolio-projects-page-title fsz-60 fw-400 mt-3">
                                                    {t("titleFirst")}{" "}
                                                    <span className="txt_gradient">
                                                        {t("titleHighlight")}
                                                    </span>
                                                </h1>

                                            </Reveal>
                                        </div>

                                        {/* Back To Home */}

                                        <Link
                                            href="/"
                                            className="portfolio-projects-back  color_primary fw-bold"
                                        >
                                            <i className="fa-regular fa-arrow-left"></i>

                                            <span className="underline">
                                                {t("backToHome")}
                                            </span>
                                        </Link>
                                        
                                    </div>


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
                        src="/videos/bg.mp4"
                        type="video/mp4"
                    />
                </video>

            </div>

        </>
    );
};

export default ProjectsPage;