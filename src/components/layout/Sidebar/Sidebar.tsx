import { getLocale } from "next-intl/server";

import { getHomeData } from "@/lib/api/home";

import Image from "next/image";

import "./_Sidebar.scss";

const Sidebar = async () => {
    const locale = await getLocale();
    const data = await getHomeData(locale);

    return (
        <aside className="portfolio-sidebar">
            <div className="portfolio-sidebar-card">

                {/* Profile Image */}
                <div className="portfolio-sidebar-image">
                    <Image
                        src={data.sidebar.image}
                        alt={data.sidebar.name}
                        fill
                        priority
                    />
                </div>

                {/* Profile Info */}
                <div className="portfolio-sidebar-content">

                    <h1 className="portfolio-sidebar-name fw-bold fsz-40 color_primary text-center">
                        {data.sidebar.name}
                    </h1>

                    <p className="portfolio-sidebar-role text-white text-center">
                        {data.sidebar.role}
                    </p>

                    {/* Personal Information */}
                    <div className="portfolio-sidebar-info">

                        <div className="portfolio-sidebar-info-item">
                            <i className="fa-regular fa-location-dot"></i>

                            <span>
                                {data.sidebar.location}
                            </span>
                        </div>

                        <div className="portfolio-sidebar-info-item">
                            <i className="fa-regular fa-envelope"></i>

                            <a href={`mailto:${data.sidebar.email}`}>
                                {data.sidebar.email}
                            </a>
                        </div>

                        <div className="portfolio-sidebar-info-item">
                            <i className="fa-regular fa-mobile-screen"></i>

                            <a href={`tel:${data.sidebar.phone}`}>
                                {data.sidebar.phone}
                            </a>
                        </div>

                        <div className="portfolio-sidebar-info-item">
                            <i className="fa-regular fa-calendar-days"></i>

                            <span>
                                {data.sidebar.birthDate}
                            </span>
                        </div>

                    </div>

                    {/* Social Links */}
                    <div className="portfolio-sidebar-socials">

                        {data.sidebar.socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                className="portfolio-social-link"
                                aria-label={social.name}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <i className={social.icon}></i>
                            </a>
                        ))}

                    </div>

                </div>
            </div>
        </aside>
    );
};

export default Sidebar;