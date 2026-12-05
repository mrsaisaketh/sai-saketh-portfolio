import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

function Starfield(props) {
  const ref = useRef();
  const [positions, colors] = useMemo(() => {
    const count = 1400;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
      const paletteChoice = Math.random();
      if (paletteChoice > 0.6) {
        // Deep Mellow Forest (#1B4332)
        cols[i * 3] = 0.11;
        cols[i * 3 + 1] = 0.26;
        cols[i * 3 + 2] = 0.20;
      } else if (paletteChoice > 0.25) {
        // Mellow Pine (#2D6A4F)
        cols[i * 3] = 0.18;
        cols[i * 3 + 1] = 0.42;
        cols[i * 3 + 2] = 0.31;
      } else {
        // Mellow Sage (#40916C)
        cols[i * 3] = 0.25;
        cols[i * 3 + 1] = 0.57;
        cols[i * 3 + 2] = 0.42;
      }
    }
    return [pos, cols];
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 18;
      ref.current.rotation.y -= delta / 22;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false} {...props}>
        <PointMaterial transparent vertexColors size={0.036} sizeAttenuation depthWrite={false} opacity={0.68} />
      </Points>
    </group>
  );
}

function FloatingOrb() {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(t / 2) * 0.25;
      meshRef.current.rotation.x = Math.sin(t / 4);
      meshRef.current.rotation.y = Math.cos(t / 4);
    }
  });

  return (
    <mesh ref={meshRef} position={[2.5, 0, -2]}>
      <icosahedronGeometry args={[1.4, 2]} />
      <meshBasicMaterial wireframe color="#1B4332" transparent opacity={0.22} />
    </mesh>
  );
}

export default function BackgroundCanvas() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.8} />
        <Starfield />
        <FloatingOrb />
      </Canvas>
      <div className="absolute top-[-12%] left-[-10%] w-[620px] h-[620px] bg-[#2D6A4F]/[0.07] dark:bg-[#2D6A4F]/20 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-12%] right-[-10%] w-[700px] h-[700px] bg-[#1B4332]/[0.06] dark:bg-[#40916C]/15 rounded-full blur-[160px]" />
      <div
        className="absolute inset-0 text-[#1B4332] dark:text-[#74C69D] opacity-[0.045] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
    </div>
  );
}
