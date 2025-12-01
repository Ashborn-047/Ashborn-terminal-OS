import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

export const IdVisualRender: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const geometryRef = useRef<THREE.BufferGeometry | null>(null);
    const materialRef = useRef<THREE.LineBasicMaterial | null>(null);
    const meshRef = useRef<THREE.LineSegments | null>(null);
    const frameIdRef = useRef<number>(0);
    const originalPositionsRef = useRef<Float32Array | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // -----------------------
        // 1. THREE SETUP
        // -----------------------
        const scene = new THREE.Scene();
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        camera.position.z = 7;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        containerRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // -----------------------
        // 2. GEOMETRIC CONSTRUCT (Torus Knot + Icosahedron)
        // -----------------------

        // ---- Theme Colors ----
        const NEON = 0x00ff41;

        // ---- Inner Core: Torus Knot ----
        const geometryCore = new THREE.TorusKnotGeometry(0.65, 0.12, 80, 12, 2, 3);
        const materialCore = new THREE.MeshBasicMaterial({
            color: 0xb026ff,
            wireframe: true,
            transparent: true,
            opacity: 0.9
        });
        const coreMesh = new THREE.Mesh(geometryCore, materialCore);
        coreMesh.scale.set(3.0, 3.0, 3.0);
        scene.add(coreMesh);

        // ---- Outer Shell: Icosahedron ----
        const geometryShell = new THREE.IcosahedronGeometry(1.15, 1);
        const materialShell = new THREE.MeshBasicMaterial({
            color: NEON,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        const shellMesh = new THREE.Mesh(geometryShell, materialShell);
        shellMesh.scale.set(4.4, 4.4, 4.4);
        scene.add(shellMesh);

        // Assign to meshRef for potential external access (optional but good practice)
        // We'll use coreMesh as the primary reference if needed
        // meshRef.current = coreMesh; 

        // ---- Interaction & Idle Motion ----
        let isDragging = false;
        let targetRotationX = 0;
        let targetRotationY = 0;
        let mouseDownX = 0;
        let mouseDownY = 0;
        let startRotX = 0;
        let startRotY = 0;

        const onMouseDown = (e: MouseEvent) => {
            isDragging = true;
            mouseDownX = e.clientX;
            mouseDownY = e.clientY;
            startRotX = targetRotationX;
            startRotY = targetRotationY;
        };

        const onMouseMove = (e: MouseEvent) => {
            if (!isDragging) return;
            targetRotationX = startRotX + (e.clientX - mouseDownX) * 0.01;
            targetRotationY = startRotY + (e.clientY - mouseDownY) * 0.01;
        };

        const onMouseUp = () => { isDragging = false; };

        document.addEventListener("mousedown", onMouseDown);
        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);

        const onScroll = (e: WheelEvent) => {
            if (cameraRef.current) {
                cameraRef.current.position.z += e.deltaY * 0.005;
                cameraRef.current.position.z = Math.max(4, Math.min(9, cameraRef.current.position.z));
            }
        };

        document.addEventListener("wheel", onScroll, { passive: false });

        // ---- Animation Loop ----
        const animate = () => {
            frameIdRef.current = requestAnimationFrame(animate);

            // Smooth follow
            coreMesh.rotation.y += (targetRotationX - coreMesh.rotation.y) * 0.08;
            coreMesh.rotation.x += (targetRotationY - coreMesh.rotation.x) * 0.08;

            shellMesh.rotation.y += (targetRotationX - shellMesh.rotation.y) * 0.02;
            shellMesh.rotation.x += (targetRotationY - shellMesh.rotation.x) * 0.02;

            // Idle subtle spin
            if (!isDragging) {
                targetRotationX += 0.002;
                targetRotationY += 0.001;
            }

            // Breathing
            const t = Date.now() * 0.001;
            const s = 3.0 + Math.sin(t * 2) * 0.1;
            coreMesh.scale.set(s, s, s);

            renderer.render(scene, camera);
        };

        animate();

        // -----------------------
        // 4. HANDLE RESIZE
        // -----------------------
        const handleResize = () => {
            if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
            const width = containerRef.current.clientWidth;
            const height = containerRef.current.clientHeight;

            rendererRef.current.setSize(width, height);
            cameraRef.current.aspect = width / height;
            cameraRef.current.updateProjectionMatrix();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
            document.removeEventListener("wheel", onScroll);
            cancelAnimationFrame(frameIdRef.current);

            if (rendererRef.current && containerRef.current) {
                containerRef.current.removeChild(rendererRef.current.domElement);
                rendererRef.current.dispose();
            }
            // Dispose geometries and materials
            geometryCore.dispose();
            materialCore.dispose();
            geometryShell.dispose();
            materialShell.dispose();
        };
    }, []);

    return (
        <div className="w-full h-full relative overflow-hidden bg-black border border-[#00ff41] group">
            {/* Data grid */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #00ff41 1px, transparent 1px),
                        linear-gradient(to bottom, #00ff41 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                }}
            />

            {/* Label */}
            <div className="absolute top-2 left-2 text-[10px] md:text-xs font-mono text-[#00ff41] z-20 tracking-wider">
                ID_VISUAL_RENDER
            </div>

            {/* THREE Container */}
            <div ref={containerRef} className="absolute inset-0 flex items-center justify-center z-10" />



            {/* CRT Scanlines */}
            <div className="absolute inset-0 pointer-events-none z-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />

            {/* Scan sweep */}
            <motion.div
                className="absolute top-0 left-0 w-full h-[2px] bg-[#00ff41] opacity-20 shadow-[0_0_10px_#00ff41] z-20"
                animate={{ top: ['0%', '100%'] }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 2
                }}
            />

            {/* Vignette */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.8)_100%)] z-20" />
        </div>
    );
};
