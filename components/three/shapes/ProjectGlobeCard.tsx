"use client"

import { Billboard, Image } from "@react-three/drei"
import type { ProjectGlobeCardProps } from "@/types/types"

const ProjectGlobeCard = ({ project, position }: ProjectGlobeCardProps) => {
    return (
        <Billboard position={position}>

            {/* Plane with purple color staying behind the image */}
            <mesh position={[0, 0, -0.01]}>
                <planeGeometry args={[3.05, 1.55]} />
                <meshBasicMaterial color="#c77dff" toneMapped={false} />
            </mesh>

            {/* Screenshot */}
            <Image url={project.imageSrc} scale={[3, 1.5]} toneMapped={false} />
        </Billboard>
    )
}

export default ProjectGlobeCard