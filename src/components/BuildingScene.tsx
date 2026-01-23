"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import Hotspot from "./Hotspot";
import { buildingConfig } from "@/data/building";
import type { HotspotPosition, Sector } from "@/types/building";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

type BuildingSceneProps = {
  sectors: Sector[];
  selectedSectorId: string | null;
  highlightedSectorIds: string[];
  cutMode: boolean;
  focusTarget: HotspotPosition | null;
  onSelect: (id: string) => void;
  panelOpen: boolean;
};

type FocusState = {
  startPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endPos: THREE.Vector3;
  endTarget: THREE.Vector3;
  progress: number;
};

function Building({
  selectedLevel,
  cutMode,
}: {
  selectedLevel: number | null;
  cutMode: boolean;
}) {
  const { width, depth, floorHeight, floorsAbove, floorsBelow } =
    buildingConfig;
  const levels = useMemo(
    () =>
      Array.from(
        { length: floorsAbove + floorsBelow + 1 },
        (_, index) => index - floorsBelow,
      ),
    [floorsAbove, floorsBelow],
  );

  return (
    <group>
      {levels.map((level) => {
        const isSelected = selectedLevel === level;
        const dimmed = cutMode && selectedLevel !== null && !isSelected;
        const isSubsoloTecnico = level === -6;
        const baseColor = level < 0 ? "#3a4554" : "#a8b4c4";
        const color = isSelected
          ? "#f59f0b"
          : isSubsoloTecnico
            ? "#2f3b4a"
            : baseColor;
        const opacity = dimmed ? 0.08 : isSelected ? 0.95 : 0.65;

        return (
          <mesh
            key={level}
            position={[0, level * floorHeight, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[width, floorHeight * 0.92, depth]} />
            <meshStandardMaterial
              color={color}
              metalness={0.2}
              roughness={0.5}
              transparent
              opacity={opacity}
            />
            <Edges color={isSelected ? "#fbbf24" : "#1f2937"} />
          </mesh>
        );
      })}
    </group>
  );
}

function CameraRig({ focusTarget }: { focusTarget: HotspotPosition | null }) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const focusRef = useRef<FocusState | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (!focusTarget || !controlsRef.current) {
      return;
    }
    const target = new THREE.Vector3(
      focusTarget.x,
      focusTarget.y,
      focusTarget.z,
    );
    const offset = new THREE.Vector3(6, 4, 8);
    const endPos = target.clone().add(offset);
    focusRef.current = {
      startPos: camera.position.clone(),
      startTarget: controlsRef.current.target.clone(),
      endPos,
      endTarget: target,
      progress: 0,
    };
  }, [focusTarget, camera]);

  useFrame((_state, delta) => {
    const focus = focusRef.current;
    if (!focus || !controlsRef.current) {
      return;
    }
    focus.progress = Math.min(1, focus.progress + delta * 1.4);
    const t = focus.progress;
    camera.position.lerpVectors(focus.startPos, focus.endPos, t);
    controlsRef.current.target.lerpVectors(
      focus.startTarget,
      focus.endTarget,
      t,
    );
    controlsRef.current.update();
    if (t >= 1) {
      focusRef.current = null;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan
      enableZoom
      maxPolarAngle={Math.PI / 2.1}
      minPolarAngle={0.2}
    />
  );
}

export default function BuildingScene({
  sectors,
  selectedSectorId,
  highlightedSectorIds,
  cutMode,
  focusTarget,
  onSelect,
  panelOpen
}: BuildingSceneProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    // Detectar dispositivo móvel
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Verificar suporte WebGL
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setWebGLSupported(!!gl);
    } catch (e) {
      setWebGLSupported(false);
    }

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const bottomY =
    (-buildingConfig.floorsBelow - 0.5) * buildingConfig.floorHeight;
  const selectedSector = sectors.find(
    (sector) => sector.id === selectedSectorId,
  );
  const selectedLevel = selectedSector ? selectedSector.level : null;
  const searchActive = highlightedSectorIds.length > 0;

  // Fallback para dispositivos sem suporte WebGL
  if (!webGLSupported) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#111b26] via-[#0b1118] to-[#0a0f14] text-white">
        <div className="text-center p-8">
          <p className="text-lg font-semibold mb-2">Visualização 3D indisponível</p>
          <p className="text-sm text-gray-400">Seu dispositivo não suporta WebGL</p>
        </div>
      </div>
    );
  }

  return (
    <Canvas
      shadows={!isMobile}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [8, 6, 10], fov: isMobile ? 50 : 42 }}
      className="h-full w-full touch-none"
      gl={{
        antialias: !isMobile,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
        alpha: false,
        stencil: false,
        depth: true,
      }}
      frameloop="always"
      onCreated={({ gl }) => {
        gl.setClearColor('#0a0f14');
      }}
    >
      <color attach="background" args={["#0a0f14"]} />
      <ambientLight intensity={0.55} />
      <directionalLight 
        position={[7, 10, 4]} 
        intensity={1.2} 
        castShadow={!isMobile}
      />
      {!isMobile && <pointLight position={[-6, 4, -4]} intensity={0.35} />}
      <gridHelper
        args={[30, 30, "#1f2937", "#0f172a"]}
        position={[0, bottomY - 0.2, 0]}
      />
      <Building selectedLevel={selectedLevel} cutMode={cutMode} />
      {sectors.map((sector) => {
        const highlighted = highlightedSectorIds.includes(sector.id);
        const dimmed = searchActive && !highlighted;
        const isActive = sector.id === selectedSectorId;
        
        // Se este setor estiver ativo e o painel aberto, não renderizamos o hotspot
        // para não atrapalhar a visualização, já que a malha do piso já fica destacada
        if (isActive && panelOpen) {
          return null;
        }

        return (
          <Hotspot
            key={sector.id}
            position={[sector.hotspot.x, sector.hotspot.y, sector.hotspot.z]}
            label={sector.label}
            active={isActive}
            highlighted={highlighted}
            dimmed={dimmed}
            onSelect={() => onSelect(sector.id)}
          />
        );
      })}
      <CameraRig focusTarget={focusTarget} />
    </Canvas>
  );
}
