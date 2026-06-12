"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import AmbientVideo from "./AmbientVideo";

/*
 * Aurum Field — a persistent, scroll-reactive golden particle terrain.
 * Lives fixed behind the entire page: ~20k GPU particles displaced by
 * layered simplex noise, tinted champagne-gold by elevation. As the user
 * scrolls, the camera drifts, the waves calm, and the field dims so
 * content stays readable — then swells again at the footer.
 */

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying float vElevation;
  varying float vDist;

  // Simplex 3D noise (Ashima / IQ)
  vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
  vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + 1.0 * C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vec3 pos = position;
    float t = uTime * 0.12;

    // Waves calm down as the user scrolls into content
    float amp = mix(1.0, 0.45, smoothstep(0.0, 0.35, uScroll));
    // ...and swell back for the footer finale
    amp = mix(amp, 1.15, smoothstep(0.82, 1.0, uScroll));

    float e = snoise(vec3(pos.x * 0.32, pos.y * 0.32, t)) * 0.55;
    e += snoise(vec3(pos.x * 0.85, pos.y * 0.85, t * 1.4)) * 0.18;
    e += snoise(vec3(pos.x * 2.1, pos.y * 2.1, t * 2.0)) * 0.05;
    e *= amp;

    // Mouse swell — particles rise near the pointer
    float md = distance(pos.xy * 0.14, uMouse);
    e += smoothstep(0.5, 0.0, md) * 0.35;

    pos.z += e;
    vElevation = e;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.6 + vElevation * 2.4) * (28.0 / vDist);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uFade;
  varying float vElevation;
  varying float vDist;

  void main() {
    // Soft round particle
    float d = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.05, d);

    // Deep amber valleys -> champagne peaks
    vec3 deep = vec3(0.42, 0.27, 0.10);
    vec3 gold = vec3(0.89, 0.73, 0.44);
    vec3 ivory = vec3(0.98, 0.93, 0.80);
    float h = smoothstep(-0.6, 0.9, vElevation);
    vec3 color = mix(deep, gold, h);
    color = mix(color, ivory, smoothstep(0.75, 1.1, h));

    // Fade with distance for depth
    float fog = smoothstep(34.0, 10.0, vDist);
    gl_FragColor = vec4(color, alpha * fog * uFade);
  }
`;

function AurumField({ reduced }: { reduced: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef(new THREE.Vector2(99, 99));
  const { scrollYProgress } = useScroll();

  const { positions, count } = useMemo(() => {
    const cols = 220;
    const rows = 90;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        positions[i++] = (c / cols - 0.5) * 30; // x: -15..15
        positions[i++] = (r / rows - 0.5) * 12; // y: -6..6
        positions[i++] = 0;
      }
    }
    return { positions, count };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uFade: { value: 0.85 },
      uMouse: { value: new THREE.Vector2(99, 99) },
    }),
    []
  );

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.set(
        (e.clientX / window.innerWidth - 0.5) * 2,
        -(e.clientY / window.innerHeight - 0.5) * 2
      );
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    const scroll = scrollYProgress.get();

    if (matRef.current) {
      const u = matRef.current.uniforms;
      // Reduced motion: freeze the waves at a sculpted moment instead of animating
      u.uTime.value = reduced ? 4.0 : state.clock.elapsedTime;
      u.uScroll.value = THREE.MathUtils.lerp(u.uScroll.value, scroll, 0.06);
      (u.uMouse.value as THREE.Vector2).lerp(mouse.current, 0.06);

      // Bright in the hero, whisper-quiet behind content, glowing at the footer
      const target =
        scroll < 0.1
          ? 0.85
          : scroll > 0.85
            ? 0.6
            : 0.22;
      u.uFade.value = THREE.MathUtils.lerp(u.uFade.value, target, 0.045);
    }

    if (groupRef.current) {
      const s = matRef.current ? matRef.current.uniforms.uScroll.value : 0;
      // Camera drift: the field sinks and tilts away as you travel down the page
      groupRef.current.position.y = -1.6 - s * 1.4;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -1.05 - s * 0.25 + mouse.current.y * 0.05,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        s * 0.35 + mouse.current.x * 0.06,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[-1.05, 0, 0]} position={[0, -1.6, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
        </bufferGeometry>
        <shaderMaterial
          ref={matRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function AurumBackground() {
  const [reduced, setReduced] = useState(false);
  const { scrollYProgress } = useScroll();
  // Filmic layer breathes with the journey: vivid in the hero,
  // hushed behind content, warming back up for the footer.
  const videoOpacity = useTransform(scrollYProgress, [0, 0.12, 0.5, 0.85, 1], [0.55, 0.3, 0.18, 0.3, 0.45]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {/* Higgsfield cinematic dust loop — the filmic base layer.
          Under reduced motion it holds a still frame instead of playing. */}
      <motion.div style={{ opacity: videoOpacity }} className="absolute inset-0">
        <AmbientVideo
          src="/videos/ambient-bg.mp4"
          className="absolute inset-0"
          overlayClassName="bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,transparent_30%,rgba(7,7,8,0.85)_100%)]"
        />
      </motion.div>

      {/* Interactive aurum particle field — the living layer on top */}
      <Canvas
        camera={{ position: [0, 1.4, 7.5], fov: 50 }}
        dpr={[1, 1.75]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <AurumField reduced={reduced} />
      </Canvas>
    </div>
  );
}
