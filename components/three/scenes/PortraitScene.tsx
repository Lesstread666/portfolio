"use client"

import { Canvas } from "@react-three/fiber"

const PortraitScene = () => {
    return (
        // camera: stands at x 0, y 0, z 6 (6 units in front of the center); fov 50 = lens width
        // dpr: render between 1× and 2× pixel detail (sharp, but not too heavy)
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
            {/* here comes 3D face portrait */}
        </Canvas>
    )
}

export default PortraitScene