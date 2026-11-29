"use client";

import { useEffect, useRef } from "react";

/**
 * Custom WebGL GLSL fragment shader inspired by 21st.dev's Black Hole / Event Horizon hero:
 * renders a luminous champagne-gold gravitational light ring + subtle starfield that
 * gently warps toward the user's pointer.
 */
export function ShaderHeroBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) return;

    const vertexSrc = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentSrc = `
      precision highp float;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec2 u_mouse;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
        vec2 mouseOffset = (u_mouse - 0.5) * 0.16;
        vec2 p = uv - vec2(0.18, 0.02) - mouseOffset;

        float r = length(p);
        float angle = atan(p.y, p.x);

        // Tilted accretion disk / gravitational lensing ring
        vec2 diskP = vec2(p.x * 0.92, p.y * 2.35 + sin(p.x * 2.5 + u_time * 0.35) * 0.04);
        float diskR = length(diskP);

        // Event horizon core
        float core = smoothstep(0.24, 0.27, r);

        // Luminous champagne-gold ring
        float ring = exp(-pow((r - 0.32) * 11.5, 2.0)) * 1.15;
        float disk = exp(-pow((diskR - 0.42) * 9.0, 2.0)) * 0.85;
        float swirl = noise(vec2(angle * 3.0 + u_time * 0.25, r * 8.0 - u_time * 0.3));

        vec3 gold = vec3(0.89, 0.72, 0.32);
        vec3 warmWhite = vec3(0.98, 0.94, 0.86);
        vec3 deepObsidian = vec3(0.027, 0.027, 0.035);

        vec3 glow = mix(gold, warmWhite, clamp(ring * 0.7 + swirl * 0.35, 0.0, 1.0));
        vec3 color = deepObsidian;
        color += glow * (ring * 0.75 + disk * (0.55 + 0.45 * swirl)) * core;

        // Subtle outer halo
        float halo = exp(-r * 3.2) * 0.14;
        color += gold * halo * core;

        // Subtle starfield
        vec2 starGrid = floor(uv * 95.0);
        float starVal = hash(starGrid);
        if (starVal > 0.992) {
          float twinkle = 0.5 + 0.5 * sin(u_time * 1.8 + starVal * 40.0);
          color += warmWhite * twinkle * 0.45 * smoothstep(0.25, 0.6, r);
        }

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, vertexSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentSrc);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");

    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.targetX = e.clientX / window.innerWidth;
      mouse.targetY = 1.0 - e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = () => {
      const elapsed = prefersReducedMotion ? 0 : (performance.now() - start) * 0.001;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full z-0 opacity-85"
    />
  );
}
