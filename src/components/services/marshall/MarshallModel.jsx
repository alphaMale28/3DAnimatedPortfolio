import { useGLTF } from "@react-three/drei";

export function MarshallModel(props) {
  const { nodes, materials } = useGLTF("/marshallModel.glb");
  return (
    <group {...props} dispose={null}>
      <group scale={0.01}>
        <mesh
          geometry={nodes.Rubber_Pad_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.Metal_part_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.Speaker_Grille_Front_grille1_0.geometry}
          material={materials.Front_grille1}
        />
        <mesh
          geometry={nodes.Leather_Body_Leather_Part_0.geometry}
          material={materials.Leather_Part}
        />
        <mesh
          geometry={nodes.Back_Pannel_Back_Pannel1_0.geometry}
          material={materials.Back_Pannel1}
        />
        <mesh
          geometry={nodes.Power_Plug_Pin_Back_Pannel1_0.geometry}
          material={materials.Back_Pannel1}
        />
        <mesh
          geometry={nodes.RCA_Jack_Back_Pannel1_0.geometry}
          material={materials.Back_Pannel1}
        />
        <mesh
          geometry={nodes.Gold_Bar_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.polySurface11_Control_Metal_0.geometry}
          material={materials.Control_Metal}
          position={[2.662, 0, 0]}
        />
        <mesh
          geometry={nodes.polySurface7_Control_Metal_0.geometry}
          material={materials.Control_Metal}
          position={[-2.66, 0, 0]}
        />
        <mesh
          geometry={nodes.polySurface9_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.polySurface10_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.polySurface12_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.polySurface13_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.Source_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.Play_Stop_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.Power_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.AUX_Plug_Control_Metal_0.geometry}
          material={materials.Control_Metal}
        />
        <mesh
          geometry={nodes.Logo_Disp1_Logo1_0.geometry}
          material={materials.Logo1}
          position={[0, 0, -0.061]}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/marshall.glb");
