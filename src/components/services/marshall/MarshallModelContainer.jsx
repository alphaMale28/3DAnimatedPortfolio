import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { MarshallModel } from "./MarshallModel";
import { OrbitControls, PerspectiveCamera, Stage } from "@react-three/drei";

const MarshallModelContainer = () => {
  return (
    <Canvas>
      <Suspense fallback="Loading...">
        <Stage>
          <MarshallModel />
        </Stage>
        <OrbitControls enableZoom={false} autoRotate />
        <PerspectiveCamera position={[-1, 0, 1.2]} zoom={0.5} makeDefault />
      </Suspense>
    </Canvas>
  );
};

export default MarshallModelContainer;
