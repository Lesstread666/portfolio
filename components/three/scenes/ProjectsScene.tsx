"use client"

import { Canvas } from "@react-three/fiber"
import LiquidCore from "../shapes/LiquidCore"
import { Suspense, useState } from "react"
import { OrbitControls } from "@react-three/drei"
import type { Project } from "@/types/types"
import ProjectCard from "@/components/ui/ProjectCard"
import ProjectGlobeCard from "../shapes/ProjectGlobeCard"
import { projects } from "@/data/projectsGroup"
import { getGlobePosition } from "@/utils/getGlobePosition"

const globeRadius = 4.2

const ProjectsScene = () => {

    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    return (
        <div className="projects-scene">
            <Canvas
                camera={{ position: [0, 0, 12], fov: 50 }}
                dpr={[1, 2]}
            >
                {/* Lights */}
                <ambientLight intensity={0.5} />
                <pointLight position={[5, 4, 6]} color="#c77dff" intensity={120} />
                <pointLight position={[-6, -3, 5]} color="#22d3ee" intensity={90} />

                {/* Core */}
                <LiquidCore />

                {/* Projects */}
                {/* Suspense = while screenshots are loading, show nothing here (null), but keep showing the core */}
                <Suspense fallback={null}>

                    {projects.map((project, index) => (
                        // group = invisible box around each card that listens for the click
                        <group
                            key={project.id}
                            onClick={(event) => {
                                event.stopPropagation()
                                setSelectedProject(project)
                            }}
                        >
                            <ProjectGlobeCard
                                project={project}
                                position={getGlobePosition(index, projects.length, globeRadius)}
                            />
                        </group>
                    ))}
                </Suspense>

                <OrbitControls
                    autoRotate
                    autoRotateSpeed={1.5}
                    enableZoom={false}
                    enablePan={false}
                    minPolarAngle={Math.PI / 3}
                    maxPolarAngle={(Math.PI * 2) / 3}
                />
            </Canvas>

            {selectedProject && (
                <div className="projects-scene-details">
                    <ProjectCard project={selectedProject} />

                    <button
                        type="button"
                        aria-label="Close project details"
                        className="projects-scene-close-button"
                        onClick={() => setSelectedProject(null)}>
                        ✕
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProjectsScene