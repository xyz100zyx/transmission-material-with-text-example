"use client";

import {
  Environment,
  MeshTransmissionMaterial,
  Text,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { FC, useRef } from "react";
import { Mesh } from "three";

const SceneComponents = () => {
  const { nodes } = useGLTF("/models/torrus.glb");

  const mesh = useRef<Mesh>(null);

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.x += 0.01;
    }
  });

  return (
    <>
      <group>
        <Text fontSize={0.375}>Transmission Material</Text>
        <mesh ref={mesh} {...nodes.Torus002}>
          <MeshTransmissionMaterial
            {...{
              thickness: 0.2,
              roughness: 0.2,
              transmission: 1,
              ior: 1.2,
              chromaticAberration: 0.02,
              backside: true,
            }}
          />
        </mesh>
      </group>
      <Environment preset="city" />
      <directionalLight intensity={3} position={[0, 3, 2]} />
    </>
  );
};

export const MainScene: FC = () => {
  return (
    <Canvas style={{ background: "black" }}>
      <SceneComponents />
    </Canvas>
  );
};
