"use client"

import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei"

const LiquidCore = () => {
    return (
        <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>

            <mesh>
                <sphereGeometry args={[2.15, 32, 24]} />
                <MeshDistortMaterial
                    wireframe
                    color="#c77dff"
                    emissive="#c77dff"
                    emissiveIntensity={0.6}
                    distort={0.5}             
                    speed={2}
                    transparent
                    opacity={0.2}            
                    depthWrite={false}
                />
            </mesh>

            {/* Dust inside the core */}
            <Sparkles count={80} scale={3} size={4} speed={0.4} color="#e0aaff" />
            <Sparkles count={50} scale={3} size={3} speed={0.3} color="#22d3ee" />
        </Float>
    )
}

export default LiquidCore