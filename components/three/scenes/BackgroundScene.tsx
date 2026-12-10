"use client"

import { Canvas } from "@react-three/fiber"
import { Sparkles } from "@react-three/drei"
import { Bloom, EffectComposer } from "@react-three/postprocessing"
import Crystal from "@/components/three/shapes/Crystal"
import Cube from "@/components/three/shapes/Cube"
import Pyramid from "@/components/three/shapes/Pyramid"
import Sphere from "@/components/three/shapes/Sphere"

const BackgroundScene = () => {
    return (
        <div className="background-scene" aria-hidden="true">
            <Canvas
                camera={{ position: [0, 0, 10], fov: 50 }}
                dpr={[1, 2]}
                eventSource={document.body}
                eventPrefix="client"
            >
                <Crystal />
                <Cube />
                <Pyramid />
                <Sphere />

                <Sparkles count={200} scale={[20, 12, 6]} size={3} speed={0.3} color="#c77dff" opacity={0.7} />
                <Sparkles count={200} scale={[20, 12, 6]} size={3} speed={0.3} color="#22d3ee" opacity={0.6} />

                {/* <EffectComposer>
                    <Bloom mipmapBlur luminanceThreshold={0.3} intensity={1.2} />
                </EffectComposer> */}
            </Canvas>
        </div>
    )
}

export default BackgroundScene