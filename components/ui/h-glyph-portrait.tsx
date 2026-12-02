'use client';

import { useEffect, useRef, useState } from 'react';
import './h-glyph-portrait.css';

type Status = 'loading' | 'ready' | 'error';

const vertexShader = `
uniform float uTime;
uniform vec2 uPointer;
uniform float uRipple;
uniform float uPixelRatio;
uniform float uPointSize;
attribute float aTone;
attribute float aSeed;
varying float vTone;
varying float vDepth;
varying float vSeed;
void main() {
  vec3 p = position;
  vec2 delta = p.xy - uPointer;
  float distanceToPointer = length(delta);
  float falloff = exp(-distanceToPointer * 1.65);
  float wave = sin(distanceToPointer * 13.0 - uTime * 3.2) * falloff;
  float idle = sin(uTime * 1.15 + p.x * 3.1 + p.y * 2.3) * 0.012;
  p.z += idle + wave * uRipple * 0.22;
  p.xy += normalize(delta + vec2(0.0001)) * wave * uRipple * 0.026;
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float grainSize = 0.94 + fract(sin(aSeed * 91.7) * 43758.5453) * 0.12;
  gl_PointSize = clamp(uPointSize * uPixelRatio * grainSize * (1.0 + falloff * uRipple * 0.6), 1.0, 18.0);
  vTone = aTone;
  vDepth = clamp(1.0 + mvPosition.z * 0.04, 0.55, 1.0);
  vSeed = aSeed;
}`;

const fragmentShader = `
varying float vTone;
varying float vDepth;
varying float vSeed;
void main() {
  vec2 p = gl_PointCoord - vec2(0.5);
  float radius = length(p);
  float edge = 1.0 - smoothstep(0.3, 0.5, radius);
  float alpha = edge;
  if (alpha < 0.12) discard;
  float ink = mix(0.08, 0.97, vTone) * (0.94 + vDepth * 0.06);
  gl_FragColor = vec4(vec3(ink), alpha * 0.92);
}`;

export default function HGlyphPortrait({
  src = '/images/portrait-cloud/full-body.png',
  className = '',
  interactive = true,
}: {
  src?: string;
  className?: string;
  interactive?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    let renderer: import('three').WebGLRenderer | undefined;
    let frame = 0;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      try {
        const THREE = await import('three');
        if (disposed || !hostRef.current) return;
        const host = hostRef.current;
        const image = new Image();
        image.src = src;
        await image.decode();
        if (disposed || !hostRef.current) return;

        // Preserve facial detail in the close-up source while limiting the
        // point count for mobile devices.
        const maxWidth = window.innerWidth < 700 ? 240 : 320;
        const maxHeight = window.innerWidth < 700 ? 675 : 900;
        const scale = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));
        const sample = document.createElement('canvas');
        sample.width = width;
        sample.height = height;
        const context = sample.getContext('2d', { willReadFrequently: true });
        if (!context) throw new Error('Canvas sampling is unavailable.');
        context.drawImage(image, 0, 0, width, height);
        const pixels = context.getImageData(0, 0, width, height).data;
        const positions: number[] = [];
        const tones: number[] = [];
        const seeds: number[] = [];
        const aspect = width / height;
        const bounds = host.getBoundingClientRect();
        const visibleHeight = 6.8 * 2 * Math.tan((35 * Math.PI) / 360);
        const portraitHeight = Math.min(4.2, visibleHeight * 0.96, (visibleHeight * bounds.width / bounds.height * 0.96) / aspect);
        const portraitWidth = portraitHeight * aspect;
        const step = 1;
        for (let y = 0; y < height; y += step) {
          for (let x = 0; x < width; x += step) {
            const i = (y * width + x) * 4;
            if (pixels[i + 3] < 30) continue;
            const luminance = (pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722) / 255;
            // Boost midtones so facial and clothing details remain visible in monochrome.
            const tone = Math.pow(luminance, 0.72);
            const jitterX = Math.sin(x * 12.9898 + y * 78.233) * 0.32;
            const jitterY = Math.cos(x * 39.3468 + y * 11.135) * 0.32;
            positions.push(((x + jitterX) / (width - 1) - 0.5) * portraitWidth, (0.5 - (y + jitterY) / (height - 1)) * portraitHeight, (tone - 0.5) * 0.3);
            tones.push(tone);
            const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
            seeds.push(seed - Math.floor(seed));
          }
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geometry.setAttribute('aTone', new THREE.Float32BufferAttribute(tones, 1));
        geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
        const uniforms = {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(3, 3) },
          uRipple: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.6) },
          uPointSize: { value: window.innerWidth < 700 ? 0.95 : 1.05 },
        };
        const material = new THREE.ShaderMaterial({
          uniforms,
          vertexShader,
          fragmentShader,
          transparent: true,
          depthWrite: false,
          blending: THREE.NormalBlending,
        });
        const points = new THREE.Points(geometry, material);
        const scene = new THREE.Scene();
        // Leave the cutout's transparent pixels transparent so the page surface shows through.
        scene.background = null;
        scene.add(points);
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
        camera.position.z = 6.8;
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        host.replaceChildren(renderer.domElement);

        let pointerX = 3;
        let pointerY = 3;
        let ripple = 0;
        let rippleTarget = 0;
        const resize = () => {
          const bounds = host.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          renderer?.setSize(bounds.width, bounds.height, false);
          camera.aspect = bounds.width / bounds.height;
          camera.updateProjectionMatrix();
          uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 1.6);
          if (!interactive) renderer?.render(scene, camera);
        };
        const move = (event: PointerEvent) => {
          const bounds = host.getBoundingClientRect();
          pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * portraitWidth * 1.55;
          pointerY = (0.5 - (event.clientY - bounds.top) / bounds.height) * portraitHeight * 1.55;
          rippleTarget = 1;
        };
        const click = () => { rippleTarget = 2.4; };
        let lastScroll = window.scrollY;
        const scroll = () => {
          if (Math.abs(window.scrollY - lastScroll) > 1) rippleTarget = Math.max(rippleTarget, 0.65);
          lastScroll = window.scrollY;
        };
        const leave = () => { pointerX = 3; pointerY = 3; };
        const observer = new ResizeObserver(resize);
        observer.observe(host);
        resize();
        if (interactive) {
          host.addEventListener('pointermove', move);
          host.addEventListener('pointerleave', leave);
          host.addEventListener('click', click);
          window.addEventListener('scroll', scroll, { passive: true });
        }
        setStatus('ready');
        const clock = new THREE.Clock();
        const draw = () => {
          if (disposed || !renderer) return;
          if (interactive) {
            uniforms.uTime.value = clock.getElapsedTime();
            uniforms.uPointer.value.set(pointerX, pointerY);
            ripple += (rippleTarget - ripple) * 0.055;
            rippleTarget *= 0.975;
            uniforms.uRipple.value = ripple;
          }
          renderer.render(scene, camera);
          if (interactive) frame = requestAnimationFrame(draw);
        };
        if (interactive) frame = requestAnimationFrame(draw);
        else renderer.render(scene, camera);
        cleanup = () => {
          observer.disconnect();
          if (interactive) {
            host.removeEventListener('pointermove', move);
            host.removeEventListener('pointerleave', leave);
            host.removeEventListener('click', click);
            window.removeEventListener('scroll', scroll);
          }
          geometry.dispose();
          material.dispose();
        };
      } catch {
        if (!disposed) setStatus('error');
      }
    };
    void start();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cleanup?.();
      renderer?.dispose();
    };
  }, [src, interactive]);

  return (
    <div className={`h-glyph-portrait ${className}`} aria-label="Interactive grayscale point-cloud portrait">
      <div
        className="h-glyph-portrait__silhouette"
        style={{
          maskImage: `url("${src}")`,
          WebkitMaskImage: `url("${src}")`,
        }}
        aria-hidden="true"
      />
      <div className="h-glyph-portrait__canvas" ref={hostRef} />
      {status === 'loading' && <div className="h-glyph-portrait__message">Building the portrait<span>· · ·</span></div>}
      {status === 'error' && <div className="h-glyph-portrait__message">The portrait could not load. Check WebGL support and reload.</div>}
    </div>
  );
}
