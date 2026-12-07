"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Environment, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Tooth() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * .32) * .18 + state.pointer.x * .08;
    group.current.rotation.x = Math.cos(state.clock.elapsedTime * .28) * .035 - state.pointer.y * .04;
  });

  const shape = new THREE.Shape();
  shape.moveTo(-.72, .43);
  shape.bezierCurveTo(-.92, .78, -.48, 1.03, 0, 1.00);
  shape.bezierCurveTo(.52, 1.03, .92, .78, .72, .43);
  shape.bezierCurveTo(.66, .18, .52, -.04, .40, -.25);
  shape.bezierCurveTo(.31, -.43, .34, -.78, .18, -.88);
  shape.bezierCurveTo(.06, -.96, -.02, -.72, -.10, -.54);
  shape.bezierCurveTo(-.18, -.72, -.27, -.96, -.40, -.88);
  shape.bezierCurveTo(-.55, -.78, -.49, -.43, -.58, -.25);
  shape.bezierCurveTo(-.70, -.02, -.78, .18, -.72, .43);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: .42, bevelEnabled: true, bevelSegments: 5, steps: 1, bevelSize: .10, bevelThickness: .10, curveSegments: 24 });
  geometry.center();

  return <group ref={group}>
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshPhysicalMaterial color="#fffefa" roughness={.23} metalness={0} clearcoat={.9} clearcoatRoughness={.16}/>
    </mesh>
    <mesh position={[-.30,.18,.29]} scale={[.16,.30,.025]} rotation={[0,0,-.3]}>
      <sphereGeometry args={[1,24,24]}/><meshBasicMaterial color="#ffffff" transparent opacity={.52}/>
    </mesh>
    <mesh position={[.28,.35,.29]} scale={[.08,.17,.02]}>
      <sphereGeometry args={[1,24,24]}/><meshBasicMaterial color="#ffffff" transparent opacity={.55}/>
    </mesh>
  </group>;
}
function Scene() {
  return <Canvas camera={{ position:[0,0,4.5], fov:38 }} dpr={[1,1.5]} gl={{ alpha:true, antialias:true }}>
    <ambientLight intensity={1.15}/>
    <directionalLight position={[3,4,5]} intensity={2.1}/>
    <pointLight position={[-3,1,3]} intensity={1.1} color="#75d8ff"/>
    <Float speed={1.05} rotationIntensity={.08} floatIntensity={.18}><Tooth/></Float>
    <Sparkles count={30} scale={3.8} size={1.8} speed={.25} color="#62cfff"/>
    <ContactShadows position={[0,-1.25,0]} opacity={.16} scale={3.5} blur={2.8}/>
    <Environment preset="studio"/>
  </Canvas>;
}
export default function ToothScene() { return <div className="tooth-canvas" aria-label="Animated 3D tooth illustration"><Scene/></div>; }
