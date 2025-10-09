"use client"

import { useState, useEffect } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { cn } from "@/lib/utils"

interface MagicWandContainerProps {
    className?: string
    wandClassName?: string
    isLoading?: boolean
}

export function MagicWandContainer({ className, wandClassName, isLoading = false }: MagicWandContainerProps) {
    const { innerWidth, innerHeight } = typeof window !== 'undefined' ? window : { innerWidth: 1920, innerHeight: 1080 }
    const centerX = innerWidth * 0.5
    const baseY = innerHeight * 0.3

    const x = useMotionValue(centerX)
    const y = useMotionValue(baseY)
    const rotation = useMotionValue(0)

    const springX = useSpring(x, isLoading ? { damping: 15, stiffness: 300 } : { damping: 25, stiffness: 200 })
    const springY = useSpring(y, isLoading ? { damping: 15, stiffness: 300 } : { damping: 25, stiffness: 200 })
    const springRotation = useSpring(rotation, isLoading ? { damping: 15, stiffness: 300 } : { damping: 25, stiffness: 200 })

    useEffect(() => {
        if (isLoading) {
            const animateWand = () => {
                const time = Date.now() * 0.001
                const { innerWidth, innerHeight } = window

                const centerX = innerWidth * 0.5
                const baseY = innerHeight * 0.3

                const swerveX = centerX + Math.sin(time * 1.5) * (innerWidth * 0.25)
                const waveY = baseY + Math.sin(time * 2.5) * 40

                const rotationValue = Math.sin(time * 1.5) * 15

                x.set(swerveX)
                y.set(waveY)
                rotation.set(rotationValue)
            }

            const interval = setInterval(animateWand, 16)
            return () => clearInterval(interval)
        } else {
            const handleMouseMove = (e: MouseEvent) => {
                const { clientX, clientY } = e
                const { innerWidth, innerHeight } = window

                const modifiedX = clientX * 1.3 + innerWidth * -0.15
                const modifiedY = clientY * 0.4 - innerHeight * 0.1

                const rotationValue = (clientX / innerWidth) * 20 - 10
                x.set(modifiedX)
                y.set(modifiedY)
                rotation.set(rotationValue)
            }

            window.addEventListener("mousemove", handleMouseMove)
            return () => window.removeEventListener("mousemove", handleMouseMove)
        }
    }, [x, y, rotation, isLoading])

    return (
        <div className={cn("flex", className)}>
            <motion.div
                className={cn(
                    "w-[10vmin] aspect-[1/10] absolute left-[5%] top-[20%] -translate-x-1/2 z-[100] rounded-[3vmin] shadow-[0vmin_1vmin_4vmin_rgba(0,0,0,0.8)] overflow-hidden pointer-events-none",
                    wandClassName,
                )}
                style={{
                    x: springX,
                    y: springY,
                    rotate: springRotation,
                    background: "linear-gradient(to right, rgb(26,24,28) 10%, rgb(42,40,44) 45% 55%, rgb(26,24,28) 90%)",
                }}
            >
                <div
                    className="h-[20%] w-full"
                    style={{
                        background:
                            "linear-gradient(to right, rgb(212,221,236) 10%, rgb(255,255,255) 45% 55%, rgb(212,221,236) 90%)",
                    }}
                ></div>
            </motion.div>
        </div>
    )
}
