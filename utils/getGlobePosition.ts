import type { GlobePosition } from "@/types/types"

//Golden angle = 137.5° ; Each new card more than the previous card
const goldenAngle = Math.PI * (3 - Math.sqrt(5))

export const getGlobePosition = (index: number, total: number, radius: number): GlobePosition => {

    //Counting height of each card: equal steps from the top (1) down to the bottom (-1)
    const height = 1 - ((index + 0.5) / total) * 2

    //Counting width of the sphere at this height: wide in the middle, narrow at top and bottom 
    const ringWidth = Math.sqrt(1 - height * height)

    //Counting angle for each next card 0 = 0°, card 1 = 137.5°, card 2 = 275°… ; 137.5° more 
    const angle = index * goldenAngle

    // Combine everything into a 3D position
    return [
        Math.cos(angle) * ringWidth * radius,   // x = left / right
        height * radius,                        // y = up / down
        Math.sin(angle) * ringWidth * radius,   // z = front / back
    ]
}