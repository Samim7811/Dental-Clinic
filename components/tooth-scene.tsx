"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Environment, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
function Tooth() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => { if (group.current) { group.current.rotation.y = Math.sin(state.clock.elapsedTime * .35) * .28 + state.pointer.x * .12; group.current.rotation.x = Math.cos(state.clock.elapsedTime * .3) * .06 - state.pointer.y * .08; } });
  return <group ref={group}>
    <mesh position={[0, .18, 0]} castShadow>
      <sphereGeometry args={[1, 64, 64]} />
      <meshPhysicalMaterial color="#fffefa" roughness={.19} metalness={.02} clearcoat={1} clearcoatRoughness={.12}/>
    </mesh>
    <mesh position={[-.48, -.63, 0]} rotation={[0,0,-.13]} castShadow><capsuleGeometry args={[.27,.65,8,24]}/><meshPhysicalMaterial color="#fffefa" roughness={.2} clearcoat={1}/></mesh>
    <mesh position={[.48, -.63, 0]} rotation={[0,0,.13]} castShadow><capsuleGeometry args={[.27,.65,8,24]}/><meshPhysicalMaterial color="#fffefa" roughness={.2} clearcoat={1}/></mesh>
    <mesh position={[0,.55,.72]}><sphereGeometry args={[.12,24,24]}/><meshBasicMaterial color="#ffffff" transparent opacity={.85}/></mesh>
  </group>;
}
function Scene() {
  return <Canvas camera={{ position:[0,0,4.5], fov:38 }} dpr={[1,1.7]} gl={{ alpha:true, antialias:true }}>
    <ambientLight intensity={1.4}/><directionalLight position={[4,5,5]} intensity={2.5} castShadow/><pointLight position={[-3,1,2]} intensity={1.5} color="#75d8ff"/>
    <Float speed={1.2} rotationIntensity={.12} floatIntensity={.35}><Tooth/></Float>
    <Sparkles count={55} scale={4.5} size={2.5} speed={.35} color="#62cfff"/>
    <ContactShadows position={[0,-1.35,0]} opacity={.2} scale={4} blur={2.5}/>
    <Environment preset="studio"/>
  </Canvas>;
}
export default function ToothScene() { return <div className="tooth-canvas" aria-label="Animated 3D tooth illustration"><Scene/></div>; }
