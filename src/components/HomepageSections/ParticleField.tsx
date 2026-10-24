import {useEffect, useRef} from 'react';
import type {ReactNode} from 'react';
import styles from './styles.module.css';

const MIN_AREA_PER_PARTICLE = 13000;
const MAX_PARTICLES = 70;
const MIN_PARTICLES = 12;
const LINK_DISTANCE = 135;
const SPEED = 0.12;
const DOT_RADIUS = 1.6;
const LINK_OPACITY_PEAK = 0.13;

type Particle = {x: number; y: number; vx: number; vy: number};
type ThemeColors = {dot: string; lineRgb: string};
type Scene = {ctx: CanvasRenderingContext2D; particles: Particle[]; width: number; height: number};

function createParticles(width: number, height: number): Particle[] {
  const count = Math.min(
    MAX_PARTICLES,
    Math.max(MIN_PARTICLES, Math.round((width * height) / MIN_AREA_PER_PARTICLE)),
  );
  return Array.from({length: count}, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * SPEED,
    vy: (Math.random() - 0.5) * SPEED,
  }));
}

function advanceParticle(p: Particle, width: number, height: number): void {
  p.x = (p.x + p.vx + width) % width;
  p.y = (p.y + p.vy + height) % height;
}

function getThemeColors(): ThemeColors {
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  return isDark
    ? {dot: 'rgba(129, 140, 248, 0.55)', lineRgb: '34, 211, 238'}
    : {dot: 'rgba(99, 102, 241, 0.45)', lineRgb: '79, 70, 229'};
}

function drawDots(scene: Scene, color: string): void {
  scene.ctx.fillStyle = color;
  for (const p of scene.particles) {
    scene.ctx.beginPath();
    scene.ctx.arc(p.x, p.y, DOT_RADIUS, 0, Math.PI * 2);
    scene.ctx.fill();
  }
}

function drawLinks(scene: Scene, lineRgb: string): void {
  const {ctx, particles} = scene;
  ctx.lineWidth = 1;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= LINK_DISTANCE) continue;
      const opacity = (1 - dist / LINK_DISTANCE) * LINK_OPACITY_PEAK;
      ctx.beginPath();
      ctx.moveTo(particles[i].x, particles[i].y);
      ctx.lineTo(particles[j].x, particles[j].y);
      ctx.strokeStyle = `rgba(${lineRgb}, ${opacity})`;
      ctx.stroke();
    }
  }
}

function renderFrame(scene: Scene, animate: boolean): void {
  if (animate) {
    for (const p of scene.particles) advanceParticle(p, scene.width, scene.height);
  }
  const {dot, lineRgb} = getThemeColors();
  scene.ctx.clearRect(0, 0, scene.width, scene.height);
  drawDots(scene, dot);
  drawLinks(scene, lineRgb);
}

type AnimationHost = {
  canvas: HTMLCanvasElement;
  parent: HTMLElement;
  ctx: CanvasRenderingContext2D;
  reduceMotion: boolean;
};

function fitCanvasToParent(host: AnimationHost, scene: Scene): void {
  const dpr = window.devicePixelRatio || 1;
  scene.width = host.parent.clientWidth;
  scene.height = host.parent.clientHeight;
  host.canvas.width = scene.width * dpr;
  host.canvas.height = scene.height * dpr;
  host.canvas.style.width = `${scene.width}px`;
  host.canvas.style.height = `${scene.height}px`;
  host.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  scene.particles = createParticles(scene.width, scene.height);
}

function createRafLoop(scene: Scene, reduceMotion: boolean) {
  let rafId = 0;
  let running = false;

  const tick = () => {
    renderFrame(scene, !reduceMotion);
    if (running) rafId = requestAnimationFrame(tick);
  };
  const start = () => {
    if (running || document.hidden || reduceMotion) return;
    running = true;
    tick();
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };
  return {start, stop};
}

/** Owns the canvas sizing + RAF loop lifecycle so the effect body stays a plain wire-up. */
function createParticleAnimation(host: AnimationHost) {
  const scene: Scene = {ctx: host.ctx, particles: [], width: 0, height: 0};
  const loop = createRafLoop(scene, host.reduceMotion);

  const handleResize = () => {
    fitCanvasToParent(host, scene);
    renderFrame(scene, false);
  };

  handleResize();
  loop.start();

  return {start: loop.start, stop: loop.stop, handleResize};
}

export default function ParticleField(): ReactNode {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation = createParticleAnimation({canvas, parent, ctx, reduceMotion});

    const resizeObserver = new ResizeObserver(animation.handleResize);
    resizeObserver.observe(parent);

    const onVisibility = () => (document.hidden ? animation.stop() : animation.start());
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      animation.stop();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.particleField} aria-hidden="true" />;
}
