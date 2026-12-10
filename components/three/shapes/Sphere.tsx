"use client"

import { Edges } from "@react-three/drei"
import InteractiveShape from "@/components/three/shapes/InteractiveShape"

const Sphere = () => {
    return (
        <InteractiveShape position={[7, -2.5, 0]}>
            <mesh>
                <icosahedronGeometry args={[1.1, 1]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                <Edges threshold={1} color="#c77dff" />
            </mesh>
        </InteractiveShape>
    )
}

export default Sphere