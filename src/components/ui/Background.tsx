"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color } from "three";

const Particles = () => {
    const mesh = useRef<any>(null);
    const [positions, setPositions] = useState<Float32Array | null>(null);

    useEffect(() => {
        const count = 5000;
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const d = 20;
            const x = (Math.random() - 0.5) * d;
            const y = (Math.random() - 0.5) * d;
            const z = (Math.random() - 0.5) * d;
            pos.set([x, y, z], i * 3);
        }
        setPositions(pos);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useFrame((state) => {
        const { clock, pointer } = state;
        if (mesh.current) {
            mesh.current.rotation.y = clock.getElapsedTime() * 0.05;
            mesh.current.rotation.x = pointer.y * 0.2;
        }
    });

    if (!positions) return null;

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.02}
                color={new Color("#00f2ea")} // Cyan neon
                sizeAttenuation
                depthWrite={false}
                transparent
                opacity={0.8}
            />
        </points>
    );
};

export default function Background() {
    return (
        <div className="fixed top-0 left-0 w-full h-screen -z-50 bg-background">
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                <Particles />
            </Canvas>
        </div>
    );
}
