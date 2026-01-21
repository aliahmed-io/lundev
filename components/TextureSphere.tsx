"use client";

import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface TextureSphereProps {
    material: "leather" | "wood" | "velvet";
    mobile?: boolean;
}

export default function TextureSphere({ material, mobile }: TextureSphereProps) {
    const meshRef = useRef<THREE.Mesh>(null);

    // Load textures based on material prop
    const props = useTexture({
        map: `/textures/${material}/color.jpg`,
        normalMap: `/textures/${material}/normal.jpg`,
        roughnessMap: `/textures/${material}/roughness.jpg`,
        aoMap: `/textures/${material}/ao.jpg`,
    });

    // Auto-rotate
    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.2;
            meshRef.current.rotation.x += delta * 0.1;
        }
    });

    return (
        <mesh ref={meshRef} scale={mobile ? 1.5 : 2.2}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial
                {...props}
                displacementScale={0.0}
                envMapIntensity={0.8}
            />
        </mesh>
    );
}
