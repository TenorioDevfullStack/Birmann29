"use client";

import { Html, useCursor } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type * as THREE from "three";

type HotspotProps = {
  position: [number, number, number];
  label: string;
  active?: boolean;
  highlighted?: boolean;
  dimmed?: boolean;
  onSelect: () => void;
};

export default function Hotspot({
  position,
  label,
  active = false,
  highlighted = false,
  dimmed = false,
  onSelect
}: HotspotProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useCursor(hovered);

  useFrame(({ clock }) => {
    const pulse = 1 + Math.sin(clock.elapsedTime * 3.5) * 0.06;
    const targetScale = active ? 1.4 : hovered ? 1.25 : pulse;
    if (meshRef.current) {
      meshRef.current.scale.setScalar(targetScale);
    }
  });

  const color = active
    ? "#f59f0b"
    : highlighted
      ? "#2dd4bf"
      : hovered
        ? "#7dd3fc"
        : "#94a3b8";

  const hidden = dimmed && !active;

  return (
    <group position={position} visible={!hidden}>
      <mesh
        ref={meshRef}
        onClick={onSelect}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.7}
          roughness={0.3}
        />
      </mesh>
      {(hovered || active || highlighted) && (
        <Html center distanceFactor={10} zIndexRange={[10, 0]}>
          <div className="rounded-full border border-white/20 bg-black/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white pointer-events-none">
            {label}
          </div>
        </Html>
      )}
      <Html center distanceFactor={8}>
        <button
          type="button"
          aria-label={`Selecionar ${label}`}
          onClick={onSelect}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onSelect();
            }
          }}
          className="h-7 w-7 rounded-full border border-white/30 bg-white/10 text-[0px] opacity-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          Hotspot
        </button>
      </Html>
    </group>
  );
}
