import { ExpoWebGLRenderingContext, GLView } from 'expo-gl';
import { Renderer } from 'expo-three';
import React, { useRef } from 'react';
import * as THREE from 'three';

// A procedural low-poly "pet" built from primitives. Stands in for the eventual
// realistic 3D models — same isometric camera and lighting the real models will
// use, so swapping in GLTF assets later is a localised change.

function hashHue(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360;
  return h;
}

export default function PetStage({ id, type }: { id: string; type: 'land' | 'flying' }) {
  const rafRef = useRef<number | null>(null);

  function onContextCreate(gl: ExpoWebGLRenderingContext) {
    const width = gl.drawingBufferWidth;
    const height = gl.drawingBufferHeight;

    // expo-three's Renderer extends THREE.WebGLRenderer at runtime but ships
    // incomplete types; cast to the THREE renderer for full method typing.
    const renderer = new Renderer({ gl }) as unknown as THREE.WebGLRenderer;
    renderer.setSize(width, height);
    renderer.setClearColor(0x0b3d24, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(4.2, 3.4, 4.2); // isometric vantage
    camera.lookAt(0, 0.7, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 1.15);
    key.position.set(5, 8, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xa7f3d0, 0.4);
    rim.position.set(-5, 2, -4);
    scene.add(rim);

    const hue = hashHue(id) / 360;
    const bodyMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(hue, 0.5, 0.55), roughness: 0.6 });
    const lightMat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(hue, 0.45, 0.75), roughness: 0.7 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.5 });

    const creature = new THREE.Group();

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.8, 24, 20), bodyMat);
    torso.scale.set(1, 0.85, 1.3);
    torso.position.y = 0.95;
    creature.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 20), bodyMat);
    head.position.set(0, 1.55, 0.95);
    creature.add(head);

    for (const sx of [-0.2, 0.2]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), darkMat);
      eye.position.set(sx, 1.62, 1.4);
      creature.add(eye);
    }

    if (type === 'flying') {
      for (const sx of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.75), lightMat);
        wing.position.set(sx * 0.95, 1.15, -0.1);
        wing.rotation.z = sx * 0.5;
        creature.add(wing);
      }
    } else {
      for (const sx of [-0.25, 0.25]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 14), bodyMat);
        ear.position.set(sx, 2.05, 0.95);
        creature.add(ear);
      }
      for (const sx of [-0.42, 0.42]) {
        for (const sz of [-0.55, 0.55]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.62, 10), lightMat);
          leg.position.set(sx, 0.32, sz);
          creature.add(leg);
        }
      }
    }

    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), lightMat);
    tail.position.set(0, 0.95, -1.25);
    creature.add(tail);

    creature.position.y = type === 'flying' ? 0.35 : 0;
    scene.add(creature);

    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 1.9, 0.2, 40),
      new THREE.MeshStandardMaterial({ color: 0x0e3b2a, roughness: 0.9 })
    );
    ground.position.y = -0.1;
    scene.add(ground);

    let t = 0;
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      t += 0.016;
      creature.rotation.y += 0.012;
      creature.position.y = (type === 'flying' ? 0.35 : 0) + Math.sin(t * 2) * 0.06;
      renderer.render(scene, camera);
      gl.endFrameEXP();
    };
    animate();
  }

  React.useEffect(() => {
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <GLView style={{ flex: 1 }} onContextCreate={onContextCreate} />;
}
