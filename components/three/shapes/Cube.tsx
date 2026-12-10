"use client"

import { Edges } from "@react-three/drei"
import InteractiveShape from "@/components/three/shapes/InteractiveShape"

const Cube = () => {
    return (
        <InteractiveShape position={[7, 2.5, 0]}>
            <mesh>
                <boxGeometry args={[1.5, 1.5, 1.5]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                <Edges threshold={1} color="#22d3ee" />
            </mesh>
        </InteractiveShape>
    )
}

export default Cube