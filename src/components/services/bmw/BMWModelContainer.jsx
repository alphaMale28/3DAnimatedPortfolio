import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { BMWModel } from "./BMWModel";
import { OrbitControls, PerspectiveCamera, Stage } from "@react-three/drei";

const BMWModelContainer = () => {
  return (
    <Canvas>
      <Suspense fallback="Loading...">
        <Stage environment="night" intensity={0.5}>
          <BMWModel />
        </Stage>
        <OrbitControls enableZoom={false} autoRotate />
        <PerspectiveCamera position={[3, 2, 3]} zoom={1.1} makeDefault />
      </Suspense>
    </Canvas>
  );
};

export default BMWModelContainer;
