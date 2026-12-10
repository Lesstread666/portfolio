"use client"

import dynamic from "next/dynamic"

// load the 3D scene ONLY in the browser (document.body doesn't exist on the server)
const ProjectsSceneLoader = dynamic(
    () => import("@/components/three/scenes/ProjectsScene"),
    {
        ssr: false,
    })

export default ProjectsSceneLoader