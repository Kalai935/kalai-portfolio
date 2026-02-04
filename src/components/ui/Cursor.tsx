"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
    const [isHovered, setIsHovered] = useState(false);
    const cursorSize = isHovered ? 20 : 15;

    const mouse = {
        x: useMotionValue(0),
        y: useMotionValue(0),
    };

    // Smooth spring animation for the cursor
    const smoothOptions = { damping: 20, stiffness: 300, mass: 0.5 };
    const smoothX = useSpring(mouse.x, smoothOptions);
    const smoothY = useSpring(mouse.y, smoothOptions);

    const manageMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        mouse.x.set(clientX - cursorSize / 2);
        mouse.y.set(clientY - cursorSize / 2);
    };

    const manageMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest('a') || target.closest('button')) {
            setIsHovered(true);
        } else {
            setIsHovered(false);
        }
    };

    useEffect(() => {
        window.addEventListener("mousemove", manageMouseMove);
        window.addEventListener("mouseover", manageMouseOver);
        return () => {
            window.removeEventListener("mousemove", manageMouseMove);
            window.removeEventListener("mouseover", manageMouseOver);
        };
    }, [cursorSize]); // Re-bind if cursorSize changes logic (though not strictly needed here)

    return (
        <div className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block">
            <motion.div
                style={{
                    left: smoothX,
                    top: smoothY,
                }}
                animate={{
                    width: cursorSize,
                    height: cursorSize,
                }}
                className="relative rounded-full bg-primary mix-blend-difference"
            />
        </div>
    );
}
