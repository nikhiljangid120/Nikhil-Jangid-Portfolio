import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { Box3, Euler, Group, MathUtils, Mesh, Quaternion, Vector3, type Object3D } from 'three';
type Props = { target: MutableRefObject<{ x: number; y: number }>; greeting: number; expression: 'happy' | 'focused'; palette: 'mint' | 'violet'; active: boolean; onReady: () => void; onFailure: () => void };
const configuredModel = import.meta.env.VITE_AVATAR_MODEL_URL;
const modelUrl = typeof configuredModel === 'string' && (/^https:\/\//.test(configuredModel) || /^\/(?!\/)/.test(configuredModel)) ? configuredModel : '/models/portfolio-avatar.glb';
function RiggedPortrait({ target, greeting, expression, onReady, onFailure }: Props) {
  const { scene } = useGLTF(modelUrl, false);
  const { gl } = useThree();
  const root = useRef<Group>(null);
  const elapsed = useRef(0);
  const waveStarted = useRef(-10);
  const rig = useMemo(() => {
    const avatar = clone(scene);
    const head = avatar.getObjectByName('Head') || avatar.getObjectByName('mixamorigHead');
    // Pose the sample's A-pose rig by world direction, preserving each bone's local axes.
    const aim = (bone: Object3D, direction: Vector3) => {
      avatar.updateMatrixWorld(true);
      const world = bone.getWorldQuaternion(new Quaternion());
      const current = new Vector3(0, 1, 0).applyQuaternion(world);
      const rotation = new Quaternion().setFromUnitVectors(current.normalize(), direction.normalize()).multiply(world);
      if (bone.parent) rotation.premultiply(bone.parent.getWorldQuaternion(new Quaternion()).invert());
      bone.quaternion.copy(rotation);
      return rotation.clone();
    };
    const joints: { bone: Object3D; rest: Quaternion; wave: Quaternion }[] = [];
    if (modelUrl === '/models/portfolio-avatar.glb') {
      for (const side of ['Left', 'Right']) {
        const arm = avatar.getObjectByName(`${side}Arm`);
        const forearm = avatar.getObjectByName(`${side}ForeArm`);
        if (!arm || !forearm) continue;
        const sign = side === 'Left' ? 1 : -1;
        const armRest = aim(arm, new Vector3(sign * .12, -1, .12));
        const foreRest = aim(forearm, new Vector3(sign * .07, -1, .24));
        if (side === 'Right') {
          const armWave = aim(arm, new Vector3(-.18, -.6, .5));
          const foreWave = aim(forearm, new Vector3(-.05, 1, .15));
          joints.push({ bone: arm, rest: armRest, wave: armWave }, { bone: forearm, rest: foreRest, wave: foreWave });
          arm.quaternion.copy(armRest); forearm.quaternion.copy(foreRest);
        }
      }
    }
    const shapes: Mesh[] = [];
    avatar.traverse((node) => { if (node instanceof Mesh && node.morphTargetDictionary) shapes.push(node); });
    avatar.updateMatrixWorld(true);
    const bounds = new Box3().setFromObject(avatar);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const bundled = modelUrl === '/models/portfolio-avatar.glb';
    if (bundled) center.y = bounds.max.y - size.y * .205;
    const scale = 2.9 / Math.max(size.y * (bundled ? .41 : 1), .01);
    return { avatar, head, joints, headRest: head?.quaternion.clone(), shapes, scale, offset: new Vector3(-center.x * scale, -center.y * scale, -center.z * scale), look: new Quaternion(), turn: new Euler(), delta: new Quaternion() };
  }, [scene]);
  useEffect(() => { onReady(); gl.domElement.addEventListener('webglcontextlost', onFailure); return () => gl.domElement.removeEventListener('webglcontextlost', onFailure); }, [gl, onReady, onFailure]);
  useEffect(() => { if (greeting) waveStarted.current = elapsed.current; }, [greeting]);
  useFrame((state, delta) => {
    const time = state.clock.elapsedTime; elapsed.current = time;
    const waving = time - waveStarted.current < 2.2;
    if (root.current) { root.current.rotation.y = MathUtils.damp(root.current.rotation.y, target.current.x * .07, 5, delta); root.current.position.y = Math.sin(time * 1.5) * .012; }
    if (rig.head && rig.headRest) {
      rig.turn.set(target.current.y * .16 + (waving ? Math.sin((time - waveStarted.current) * 5) * .07 : Math.sin(time * .7) * .012), target.current.x * .32, waving ? -.05 : Math.sin(time * .6) * .009);
      rig.look.copy(rig.headRest).multiply(rig.delta.setFromEuler(rig.turn));
      rig.head.quaternion.slerp(rig.look, 1 - Math.exp(-6 * delta));
    }
    for (const joint of rig.joints) {
      rig.look.copy(waving ? joint.wave : joint.rest);
      if (waving && joint.bone.name === 'RightForeArm') { rig.turn.set(0, 0, Math.sin(time * 10) * .12); rig.look.multiply(rig.delta.setFromEuler(rig.turn)); }
      joint.bone.quaternion.slerp(rig.look, 1 - Math.exp(-7 * Math.min(delta, .05)));
    }
    const cycle = time % 5.4;
    const blink = cycle > 5.15 ? Math.sin((cycle - 5.15) / .25 * Math.PI) : 0;
    for (const mesh of rig.shapes) {
      const dictionary = mesh.morphTargetDictionary!; const weights = mesh.morphTargetInfluences!;
      const blinkNames = dictionary.eyesClosed !== undefined ? ['eyesClosed'] : ['eyeBlinkLeft', 'eyeBlinkRight'];
      for (const name of blinkNames) if (dictionary[name] !== undefined) weights[dictionary[name]] = Math.max(0, blink);
      if (dictionary.mouthSmile !== undefined) weights[dictionary.mouthSmile] = MathUtils.damp(weights[dictionary.mouthSmile], waving ? .65 : expression === 'happy' ? .4 : .03, 6, delta);
    }
  });
  return <group ref={root}><group position={rig.offset.toArray()} scale={rig.scale}><primitive object={rig.avatar} dispose={null} /></group></group>;
}
export default function AvatarScene(props: Props) {
  return <Canvas frameloop={props.active ? 'always' : 'never'} camera={{ position: [0, .1, 5.3], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false }} fallback={<img src="/profile.jpg" alt="Nikhil Jangid" className="h-full w-full object-cover" />}>
    <color attach="background" args={['#141a21']} /><ambientLight intensity={1.8} />
    <directionalLight position={[2, 3, 4]} intensity={2} color="#fff2e8" />
    <directionalLight position={[-3, 1, 2]} intensity={1} color="#e6eef4" />
    <RiggedPortrait {...props} />
  </Canvas>;
}


