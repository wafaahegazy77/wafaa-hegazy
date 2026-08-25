import { getLocale } from "next-intl/server";

import Hero from "@/components/home/Hero/Hero";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";

import homeEn from "@/mock-api/home.en.json";
import homeAr from "@/mock-api/home.ar.json";
import About from "@/components/home/About/About";
import Experience from "@/components/home/Experience/Experience";
import Skills from "@/components/home/Skills/Skills";
import Projects from "@/components/home/Projects/Projects";
import Contact from "@/components/home/Contact/Contact";

export default async function Home() {
    const locale = await getLocale();

    const homeData = locale === "ar" ? homeAr : homeEn;

    return (
        <>
            <div className="container-fluid px-lg-5">
                <div className="row">

                    <div className="col-lg-3">
                        <Sidebar />
                    </div>

                    <div className="col-lg-8">
                        <main className="main">
                            <Hero />
                            <About />
                            <Experience/>
                            <Skills />
                            <Projects />
                            <Contact/>
                        </main>

                        {/* <Footer /> */}
                    </div>

                </div>
            </div>

            <Navbar />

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
}