"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { usePathname } from "next/navigation";
import * as THREE from "three";

const MODEL_URL = "/models/moon_small.glb";

/**
 * The moon disc occupies 72.8% of its square stage in the fallback image. The
 * WebGL disc uses the same fraction so the crossfade does not move or resize
 * the object.
 */
const DISC_FRACTION = 0.728;

/** A full turn takes roughly 16 minutes. */
const SPIN_SPEED = 0.0065;

type MoonModelProps = {
  onReady?: () => void;
};

function MoonModel({ onReady }: MoonModelProps) {
  const { scene } = useLoader(GLTFLoader, MODEL_URL);
  const { gl, viewport } = useThree();
  const pathname = usePathname();
  const group = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const fillLight = useRef<THREE.DirectionalLight>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const spin = useRef(0);
  const scroll = useRef(0);
  const scrollTarget = useRef(0);
  const announced = useRef(false);

  const radius = useMemo(() => {
    // The moon is a sphere, so use each geometry's fitted bounding sphere.
    // A Box3 bounding sphere circumscribes the cube and shrinks the disc.
    const worldScale = new THREE.Vector3();
    let best = 0;

    scene.updateWorldMatrix(true, true);
    scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || !mesh.geometry) return;

      mesh.geometry.computeBoundingSphere();
      const local = mesh.geometry.boundingSphere;
      if (!local) return;

      mesh.getWorldScale(worldScale);
      const extents = Math.max(
        Math.abs(worldScale.x),
        Math.abs(worldScale.y),
        Math.abs(worldScale.z),
      );
      best = Math.max(best, local.radius * extents);
    });

    if (best === 0) {
      const sphere = new THREE.Sphere();
      new THREE.Box3().setFromObject(scene).getBoundingSphere(sphere);
      return sphere.radius;
    }

    return best;
  }, [scene]);

  const scale = (DISC_FRACTION * viewport.height) / (radius * 2);

  useEffect(() => {
    scene.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;

      const mesh = child as THREE.Mesh;
      const materials = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];

      for (const material of materials) {
        const physical = material as THREE.MeshPhysicalMaterial;

        // Lunar regolith is rough. The original texture carries the detail.
        physical.side = THREE.FrontSide;
        physical.metalness = 0;
        physical.roughness = 1;
        physical.envMapIntensity = 0;
        if ("clearcoat" in physical) physical.clearcoat = 0;
        if ("sheenIntensity" in physical) physical.sheenIntensity = 0;
        if ("specularIntensity" in physical) {
          physical.specularIntensity = 0.12;
        }

        if (physical.map) {
          physical.map.anisotropy = Math.min(
            8,
            gl.capabilities.getMaxAnisotropy(),
          );
          physical.map.needsUpdate = true;

          // A whisper of relief from the actual lunar map, not a new texture.
          physical.bumpMap = physical.map;
          physical.bumpScale = 0.0018;
        }

        physical.needsUpdate = true;
      }
    });
  }, [scene, gl]);

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget.current = max > 0 ? window.scrollY / max : 0;
    };

    const finePointer = window.matchMedia("(pointer: fine)").matches;

    handleScroll();
    if (finePointer) {
      window.addEventListener("pointermove", handlePointer, { passive: true });
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (announced.current) return;

    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        announced.current = true;
        onReady?.();
      });
    });

    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [onReady]);

  useFrame((state, delta) => {
    if (!group.current || !tilt.current) return;

    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    const px = pointer.current.x;
    const py = pointer.current.y;

    spin.current += dt * SPIN_SPEED;
    scroll.current = THREE.MathUtils.damp(
      scroll.current,
      scrollTarget.current,
      2.2,
      dt,
    );
    const progress = scroll.current;

    const targetX = px * 0.045 + Math.sin(time * 0.07) * 0.008;
    const targetY = py * 0.035 + Math.sin(time * 0.09 + 1.4) * 0.007;
    const targetZ = py * 0.02;

    group.current.position.x = THREE.MathUtils.damp(
      group.current.position.x,
      targetX,
      2.4,
      dt,
    );
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      targetY,
      2.4,
      dt,
    );
    group.current.position.z = THREE.MathUtils.damp(
      group.current.position.z,
      targetZ,
      2.4,
      dt,
    );

    tilt.current.rotation.y = THREE.MathUtils.damp(
      tilt.current.rotation.y,
      spin.current + progress * 0.32 + px * 0.025,
      2.2,
      dt,
    );
    tilt.current.rotation.x = THREE.MathUtils.damp(
      tilt.current.rotation.x,
      -py * 0.018 + progress * 0.03,
      2.2,
      dt,
    );

    if (keyLight.current) {
      keyLight.current.position.set(
        -4.2 + progress * 1.1,
        2.4 + progress * 1.3,
        4.8 - progress * 0.6,
      );
      keyLight.current.intensity = 3.15 + progress * 0.45;
    }

    if (fillLight.current) {
      fillLight.current.intensity = 0.14 + progress * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.075} color="#93a4bb" />
      <directionalLight
        ref={keyLight}
        position={[-4.2, 2.4, 4.8]}
        intensity={3.15}
        color="#fff7ea"
      />
      <directionalLight
        ref={fillLight}
        position={[3.8, -1.6, -2.4]}
        intensity={0.14}
        color="#5b708d"
      />

      <group ref={group} scale={scale}>
        <group ref={tilt} rotation={[0, 0, -0.08]}>
          <primitive object={scene} />
        </group>
      </group>
    </>
  );
}

type MoonCanvasProps = {
  onReady?: () => void;
};

export default function MoonCanvas({ onReady }: MoonCanvasProps) {
  const [paused, setPaused] = useState(
    () =>
      typeof document !== "undefined" && document.visibilityState === "hidden",
  );

  useEffect(() => {
    const update = () => setPaused(document.visibilityState === "hidden");

    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 5.5], fov: 35, near: 0.5, far: 20 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.06;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.setClearAlpha(0);
      }}
      style={{ pointerEvents: "none" }}
      tabIndex={-1}
    >
      <Suspense fallback={null}>
        <MoonModel onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
