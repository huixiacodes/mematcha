"use client";

import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

/** Full-bleed moving pastel gradient (baby blue → lilac → blush). */
export default function HeroGradient() {
  return (
    <ShaderGradientCanvas
      style={{ position: "absolute", inset: 0 }}
      pixelDensity={1}
      fov={45}
      pointerEvents="none"
    >
      <ShaderGradient
        control="props"
        type="waterPlane"
        animate="on"
        uSpeed={0.12}
        uStrength={1.4}
        uDensity={1.2}
        uFrequency={5.5}
        uAmplitude={0}
        positionX={0}
        positionY={0}
        positionZ={0}
        rotationX={50}
        rotationY={0}
        rotationZ={-60}
        color1="#cfe6ff"
        color2="#e6d8ff"
        color3="#ffdcea"
        reflection={0.1}
        cAzimuthAngle={180}
        cPolarAngle={80}
        cDistance={2.8}
        cameraZoom={9.1}
        lightType="3d"
        brightness={1.35}
        grain="off"
        grainBlending={0}
      />
    </ShaderGradientCanvas>
  );
}
