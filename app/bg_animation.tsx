"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import GLOBE from "vanta/dist/vanta.globe.min";

export default function BackgroundRings() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 4
        camera.position.y = 0

        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        mountRef.current!.appendChild(renderer.domElement);

        const material = new THREE.MeshBasicMaterial({
            color: 0x5a3ff5,
            wireframe: true,
        });

        const torus1 = new THREE.Mesh(new THREE.TorusGeometry(2, 0.3, 16, 100), material);
        const torus2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.3, 16, 100), material);

        scene.add(torus1);
        scene.add(torus2);

        const animate = () => {
            requestAnimationFrame(animate);
            torus1.rotation.x += 0.003;
            torus1.rotation.y += 0.002;
            torus2.rotation.x -= 0.002;
            torus2.rotation.y += 0.003;
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            mountRef.current!.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={mountRef} className="fixed inset-0 -z-10" />;
}



export function BackgroundGlobe() {
    const vantaRef = useRef<HTMLDivElement>(null);
    const [vantaEffect, setVantaEffect] = useState<any>(null);

    useEffect(() => {
        if (!vantaEffect) {
            setVantaEffect(
                GLOBE({
                    el: vantaRef.current,
                    THREE,
                    mouseControls: false,
                    touchControls: true,
                    gyroControls: false,
                    minHeight: 200.00,
                    minWidth: 200.00,
                    scale: 1.00,
                    scaleMobile: 1.00,
                })
            );
        }
        return () => {
            if (vantaEffect) vantaEffect.destroy();
        };
    }, [vantaEffect]);

    return (
        <div
            ref={vantaRef}
            className="fixed inset-0 -z-10"
        />
    );
}
