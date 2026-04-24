import { Suspense, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, OrbitControls, ContactShadows, Center } from "@react-three/drei";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";

import ringObj from "@/assets/Ring.obj?url";
import ringMtl from "@/assets/Ring.mtl?url";

function Model() {
  const meshRef = useRef<THREE.Group>(null);
  
  // Load materials first
  const materials = useLoader(MTLLoader, ringMtl);
  
  // Load OBJ and apply materials
  const obj = useLoader(OBJLoader, ringObj, (loader) => {
    materials.preload();
    loader.setMaterials(materials);
  });

  // Apply custom aesthetics
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      const name = child.name.toLowerCase();
      
      // Heuristic to detect Diamond vs Gold
      if (name.includes("diamond") || name.includes("stone") || name.includes("gem")) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          metalness: 0,
          roughness: 0,
          transmission: 1.0,
          ior: 2.4,
          thickness: 0.5,
          specularIntensity: 1,
          clearcoat: 1,
          envMapIntensity: 2,
        });
      } else {
        // Assume Gold
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#D4AF37"), // Rich Gold
          metalness: 1.0,
          roughness: 0.1,
          envMapIntensity: 1.5,
        });
      }
    }
  });

  // Interactive Animation
  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Slow rotation
    meshRef.current.rotation.y = t * 0.3;
    
    // Levitation effect
    meshRef.current.position.y = Math.sin(t * 0.8) * 0.1;
  });

  return <primitive object={obj} ref={meshRef} scale={1.1} />;
}

export function CrownedRing3D() {
  return (
    <div className="h-[400px] w-full">
      <Canvas camera={{ position: [0, 1, 4], fov: 35 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
          <pointLight position={[-10, -10, -10]} />
          
          <Center top>
            <Model />
          </Center>
          
          <Environment preset="city" />
          <ContactShadows 
            position={[0, -1, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={1} 
          />
          <OrbitControls enableZoom={false} autoRotate={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}
