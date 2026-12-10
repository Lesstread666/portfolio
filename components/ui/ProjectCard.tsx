import Image from "next/image"
import type { ProjectCardProps } from "@/types/types"

const projectImageSizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw";

const ProjectCard = ({ project }: ProjectCardProps) => {
    return (
        <article className="project-card">
            <div className="project-card-image-wrapper">
                <Image
                    src={project.imageSrc}
                    alt={`Image of ${project.title}`}
                    fill
                    sizes={projectImageSizes}
                    className="project-card-image"
                />
            </div>

            <div className="project-card-content-wrapper">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-description">{project.description}</p>

                <ul className="project-card-technologies">
                    {project.technologies.map((technologyName) => (
                        <li key={technologyName} className="project-card-technology">
                            {technologyName}
                        </li>
                    ))}
                </ul>

                <div className="project-card-links">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-card-link">
                        Live Demo
                    </a>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-card-link">
                        GitHub
                    </a>
                </div>
            </div>
        </article>
    )
}

export default ProjectCard