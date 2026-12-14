import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useWebGL } from "@/webgl/WebGLContext";

type Frag = {
  mesh: THREE.Mesh;
  home: THREE.Vector3;
  scatter: THREE.Vector3;
};

const REST_POSE = { y: -0.05, scale: 1 };
const CHAT_POSE = { y: 0.47, scale: 0.56 };
/** Phones: the stage is lower, but the chat keeps its height. */
const CHAT_POSE_SMALL = { y: 0.58, scale: 0.42 };
const REPORT_POSE = { y: 0.47, scale: 0.001 };
const UNCHECKED = "#8A96A8";
const CHECKED = "#4FD1B0";
const CELL: [number, number] = [0.26, 0.22];

const cellPosition = (i: number, z: number) =>
  new THREE.Vector3(-0.45 + (i % 4) * 0.3, 0.28 - Math.floor(i / 4) * 0.28, z);

const tickGeometry = new THREE.ShapeGeometry(
  new THREE.Shape(
    [
      [-0.5, 0],
      [-0.32, 0.18],
      [-0.12, -0.02],
      [0.34, 0.44],
      [0.52, 0.26],
      [-0.12, -0.38],
    ].map(([x, y]) => new THREE.Vector2(x, y))
  )
).scale(0.14, 0.14, 1);

const cellEdges = new THREE.EdgesGeometry(new THREE.PlaneGeometry(...CELL));

/**
 * Tableglot storefront card. Beats by step (progress 0-5):
 * 0-1 idle/url, 1-2 scan the page and build the draft grid,
 * 2-3 check the items one by one (green with a tick), 3-4 chat pose,
 * 4-5 gone, the owner's report (DOM overlay) has the whole stage.
 * Each beat ends on a picture that makes sense alone: a step can stop there.
 *
 * Chat pose: the storefront moves up and shrinks to leave the lower half of the
 * stage free for the chat.
 */
export function TableglotWorld() {
  const { tableglotProgress } = useWebGL();
  const smallStage = useThree((s) => s.size.height < 400);
  const root = useRef<THREE.Group>(null);
  const scan = useRef<THREE.Mesh>(null);
  const frags = useRef<Frag[]>([]);
  const grid = useRef<THREE.Group>(null);
  const shopFront = useRef<THREE.Group>(null);
  const ticks = useRef<THREE.Group>(null);

  const fragmentMeshes = useMemo(() => {
    const items: { key: number; size: [number, number] }[] = [];
    for (let i = 0; i < 12; i++) {
      items.push({
        key: i,
        size: [0.14 + (i % 3) * 0.04, 0.1 + (i % 2) * 0.04],
      });
    }
    return items;
  }, []);

  const cardEdges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.6, 1.15, 0.08)),
    []
  );

  useFrame((_, delta) => {
    const p = tableglotProgress.current;
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y,
        -0.25 + Math.sin((Math.min(p, 4) / 4) * Math.PI) * 0.08,
        4,
        delta
      );

      const chatPose = smallStage ? CHAT_POSE_SMALL : CHAT_POSE;
      const pose = p >= 4 ? REPORT_POSE : p >= 3 ? chatPose : REST_POSE;
      root.current.position.y = THREE.MathUtils.damp(
        root.current.position.y,
        pose.y,
        9,
        delta
      );
      root.current.scale.setScalar(
        THREE.MathUtils.damp(root.current.scale.x, pose.scale, 9, delta)
      );
      root.current.visible = root.current.scale.x > 0.02;
    }

    // Beat ranges
    const scanT = THREE.MathUtils.clamp((p - 1) / 0.48, 0, 1);
    const scatterT = THREE.MathUtils.clamp((p - 1.08) / 0.4, 0, 1);
    const gridT = THREE.MathUtils.clamp((p - 1.52) / 0.32, 0, 1);
    const checkT = THREE.MathUtils.clamp((p - 2.08) / 0.56, 0, 1);
    const chatT = THREE.MathUtils.clamp(p - 3, 0, 1);

    if (scan.current) {
      scan.current.position.y = THREE.MathUtils.lerp(0.55, -0.55, scanT);
      const mat = scan.current.material as THREE.MeshBasicMaterial;
      mat.opacity = scatterT > 0.95 ? 0 : scanT * 0.7;
      scan.current.visible = p > 1 && p < 1.56;
    }

    // The door and windows make room for the menu items.
    if (shopFront.current) shopFront.current.visible = scatterT < 0.5;

    const isChecked = (i: number) => checkT * 12 >= i + 1;
    const ease = 1 - Math.exp(-12 * delta);

    ticks.current?.children.forEach((tick, i) => {
      tick.scale.setScalar(
        THREE.MathUtils.lerp(tick.scale.x, isChecked(i) ? 1 : 0.001, ease)
      );
      tick.visible = tick.scale.x > 0.05;
    });

    frags.current.forEach((f, i) => {
      const gridPos = cellPosition(i, 0.12);
      const from = f.home;
      const mid = f.scatter;
      let target: THREE.Vector3;
      if (gridT > 0) {
        target = mid.clone().lerp(gridPos, gridT);
      } else if (scatterT > 0) {
        target = from.clone().lerp(mid, scatterT);
      } else {
        target = from;
      }
      f.mesh.position.lerp(target, 1 - Math.exp(-10 * delta));
      f.mesh.rotation.z = scatterT * (1 - gridT) * (i % 2 === 0 ? 0.4 : -0.35);
      f.mesh.visible = p > 1;
      const mat = f.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(0.15, 0.9, Math.max(scatterT, gridT));
      mat.color.set(isChecked(i) ? CHECKED : UNCHECKED);
      // A checked item fills its cell, so the tick has room.
      const [w, h] = fragmentMeshes[i].size;
      f.mesh.scale.x = THREE.MathUtils.lerp(
        f.mesh.scale.x,
        isChecked(i) ? CELL[0] / w : 1,
        ease
      );
      f.mesh.scale.y = THREE.MathUtils.lerp(
        f.mesh.scale.y,
        isChecked(i) ? CELL[1] / h : 1,
        ease
      );
    });

    if (grid.current) {
      grid.current.visible = gridT > 0.05;
      grid.current.scale.setScalar(0.85 + gridT * 0.15);
      const mats = grid.current.children;
      mats.forEach((child) => {
        if (child instanceof THREE.LineSegments) {
          const mat = child.material as THREE.LineBasicMaterial;
          mat.opacity = 0.15 + gridT * 0.35 + chatT * 0.15;
        }
      });
    }
  });

  return (
    <>
      {/* Draws no colour. Without any draw call the browser keeps the last frame,
          so the hidden storefront would leave a mark in the last step. */}
      <mesh>
        <planeGeometry args={[0.01, 0.01]} />
        <meshBasicMaterial colorWrite={false} depthWrite={false} />
      </mesh>
      <group ref={root} position={[0, REST_POSE.y, 0]}>
        {/* Storefront card */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.6, 1.15, 0.08]} />
          <meshBasicMaterial color="#111722" />
        </mesh>
        <lineSegments geometry={cardEdges}>
          <lineBasicMaterial color="#4FD1B0" />
        </lineSegments>

        {/* Awning / roof */}
        <mesh position={[0, 0.62, 0.02]}>
          <boxGeometry args={[1.7, 0.12, 0.12]} />
          <meshBasicMaterial color="#2B2E6E" />
        </mesh>

        {/* Door and window panes */}
        <group ref={shopFront}>
          <mesh position={[0, -0.22, 0.05]}>
            <planeGeometry args={[0.35, 0.5]} />
            <meshBasicMaterial color="#4FD1B0" transparent opacity={0.25} />
          </mesh>
          <mesh position={[-0.45, 0.15, 0.05]}>
            <planeGeometry args={[0.4, 0.35]} />
            <meshBasicMaterial color="#26303F" />
          </mesh>
          <mesh position={[0.45, 0.15, 0.05]}>
            <planeGeometry args={[0.4, 0.35]} />
            <meshBasicMaterial color="#26303F" />
          </mesh>
        </group>

        {/* Ticks on checked items */}
        <group ref={ticks}>
          {fragmentMeshes.map((f, i) => (
            <mesh
              key={f.key}
              geometry={tickGeometry}
              position={cellPosition(i, 0.16)}
              scale={0.001}
              visible={false}
            >
              <meshBasicMaterial color="#06241d" />
            </mesh>
          ))}
        </group>

        {/* Scan beam */}
        <mesh ref={scan} position={[0, 0.55, 0.08]} scale={[1.5, 0.04, 1]}>
          <planeGeometry />
          <meshBasicMaterial color="#4FD1B0" transparent opacity={0.5} />
        </mesh>

        {/* Page fragments */}
        {fragmentMeshes.map((f, i) => {
          const home = new THREE.Vector3(
            ((i % 4) - 1.5) * 0.28,
            0.2 - Math.floor(i / 4) * 0.15,
            0.1
          );
          const scatter = new THREE.Vector3(
            home.x + (i % 2 === 0 ? -0.55 : 0.55),
            home.y + 0.35 - (i % 3) * 0.2,
            0.35 + (i % 4) * 0.05
          );
          return (
            <mesh
              key={f.key}
              position={home}
              visible={false}
              ref={(el) => {
                if (el) {
                  frags.current[i] = { mesh: el, home, scatter };
                }
              }}
            >
              <planeGeometry args={f.size} />
              <meshBasicMaterial
                color={UNCHECKED}
                transparent
                opacity={0.2}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        })}

        {/* Menu grid frame */}
        <group ref={grid} visible={false}>
          {fragmentMeshes.map((f, i) => (
            <lineSegments
              key={f.key}
              geometry={cellEdges}
              position={cellPosition(i, 0.14)}
            >
              <lineBasicMaterial color="#4FD1B0" transparent opacity={0.2} />
            </lineSegments>
          ))}
        </group>
      </group>
    </>
  );
}
