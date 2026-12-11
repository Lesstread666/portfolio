"use client"

import { Float } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"

const PortraitScene = () => {
    return (
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
            <ambientLight intensity={0.4} />
            <pointLight position={[3, 3, 4]} color="#c77dff" intensity={60} />
            <pointLight position={[-4, -2, 3]} color="#22d3ee" intensity={40} />

            <Float speed={1.5} rotationIntensity={1} floatIntensity={0.6}>
                <mesh>
                    <torusKnotGeometry args={[1.2, 0.38, 200, 32]} />

                    <meshPhysicalMaterial
                        color="#3c1466"
                        emissive="#5a189a"
                        emissiveIntensity={0.2}
                        roughness={0.08}
                        metalness={0.2}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                        transparent
                        opacity={0.75}
                    />
                </mesh>
            </Float>
        </Canvas>
    )
}

export default PortraitScene