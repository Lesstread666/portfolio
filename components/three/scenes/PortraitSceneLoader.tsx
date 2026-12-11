"use client"

import dynamic from "next/dynamic"

const PortraitSceneLoader = dynamic(
    () => import("@/components/three/scenes/PortraitScene"),
    { ssr: false }
)

export default PortraitSceneLoader