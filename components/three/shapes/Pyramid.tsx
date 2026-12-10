"use client"

import { Edges } from "@react-three/drei"
import InteractiveShape from "@/components/three/shapes/InteractiveShape"

const Pyramid = () => {
    return (
        <InteractiveShape position={[-7, -2.5, 0]}>
            <mesh>
                <coneGeometry args={[1.1, 1.8, 3]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                <Edges threshold={1} color="#22d3ee" />
            </mesh>
        </InteractiveShape>
    )
}

export default Pyramid