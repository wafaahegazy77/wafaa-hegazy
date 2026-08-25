import "./_ProjectCard.scss";

interface Project {
    title: string;
    category: string;
    description: string;
    technologies: string[];
    image: string;
    url: string;
}

interface ProjectCardProps {
    project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
    return (
        <article className="portfolio-project-card">

            {/* Project Content */}
            <div className="portfolio-project-content">

                <span className="portfolio-project-category">
                    {project.category}
                </span>

                <h3>
                    {project.title}
                </h3>

                {project.description && (
                    <p>
                        {project.description}
                    </p>
                )}

                {project.technologies.length > 0 && (
                    <div className="portfolio-project-technologies">

                        {project.technologies.map((technology) => (
                            <span key={technology}>
                                {technology}
                            </span>
                        ))}

                    </div>
                )}

            </div>

            {/* Project Image */}
            <div className="portfolio-project-media">

                <img
                    src={project.image}
                    alt={project.title}
                />

            </div>

            {/* Project Link */}
            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-project-link"
                aria-label={project.title}
            >
                <i className="fa-regular fa-arrow-up-right"></i>
            </a>

        </article>
    );
};

export default ProjectCard;