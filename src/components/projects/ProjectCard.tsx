import "./_ProjectCard.scss";

interface Project {
    title: string;
    category: string;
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

                <h3 className="fsz-25">
                    {project.title}
                </h3>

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