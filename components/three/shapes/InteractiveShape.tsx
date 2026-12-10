"use client"

import { Float, PresentationControls } from "@react-three/drei"
import type { InteractiveShapeProps } from "@/types/types"

const InteractiveShape = ({ position, children }: InteractiveShapeProps) => {
    return (
        <group position={position}>
            <Float speed={5} rotationIntensity={0.5} floatIntensity={3}>
                <PresentationControls
                    cursor
                    snap={false}
                    speed={0.8}
                    azimuth={[-Infinity, Infinity]}
                    polar={[-Infinity, Infinity]}
                >
                    {children}
                </PresentationControls>
            </Float>
        </group>
    )
}

export default InteractiveShape