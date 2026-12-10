"use client"

import dynamic from "next/dynamic"

// load the 3D scene ONLY in the browser (document.body doesn't exist on the server)
const BackgroundSceneLoader = dynamic(
    () => import("@/components/three/scenes/BackgroundScene"),
    {
        ssr: false,
    })

export default BackgroundSceneLoader