import { projects } from "@/data/projectsGroup"
import ProjectCard from "../ui/ProjectCard"
import ProjectsSceneLoader from "../three/scenes/ProjectsSceneLoader"

const Projects = () => {
    return (
        <section id="projects" className="section">
            <div className="section-container">
                <p className="section-subheading">03 - Projects</p>
                <h2 className="section-title">Selected work</h2>

                <ProjectsSceneLoader />
                
                <div className="project-section-grid">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects