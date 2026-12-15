import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
}

export const Interactive3DBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      mouse.targetX = nx * 0.45;
      mouse.targetY = ny * 0.45;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const palette = ['#22d3ee', '#38bdf8', '#818cf8', '#10b981', '#06b6d4'];
    const count = Math.min(72, Math.max(36, Math.floor(width / 22)));
    const points: Point3D[] = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 650,
      z: (Math.random() - 0.5) * 600,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      vz: (Math.random() - 0.5) * 0.35,
      radius: 1.5 + Math.random() * 2.2,
      color: palette[i % palette.length],
    }));

    // Central 3D rotating icosahedron / wireframe lattice vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const edges: [number, number][] = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const dx = rawVerts[i][0] - rawVerts[j][0];
        const dy = rawVerts[i][1] - rawVerts[j][1];
        const dz = rawVerts[i][2] - rawVerts[j][2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < 2.1) edges.push([i, j]);
      }
    }

    let angleY = 0;
    let angleX = 0.25;

    const project = (x: number, y: number, z: number, cx: number, cy: number, fov = 550) => {
      const cosY = Math.cos(angleY + mouse.x);
      const sinY = Math.sin(angleY + mouse.x);
      const cosX = Math.cos(angleX + mouse.y);
      const sinX = Math.sin(angleX + mouse.y);

      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const depth = fov / Math.max(120, fov + z2 + 260);
      return {
        sx: cx + x1 * depth,
        sy: cy + y2 * depth,
        scale: depth,
        z: z2,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
      angleY += 0.0032;
      angleX += 0.0014;

      const cx = width * 0.5;
      const cy = height * 0.5;

      // 1. Project & connect floating 3D neural particles
      const projected = points.map((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        if (Math.abs(p.x) > 480) p.vx *= -1;
        if (Math.abs(p.y) > 340) p.vy *= -1;
        if (Math.abs(p.z) > 320) p.vz *= -1;
        return { p, ...project(p.x, p.y, p.z, cx, cy) };
      });

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.22;
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (const item of projected) {
        const alpha = Math.min(0.9, Math.max(0.15, item.scale * 0.65));
        ctx.fillStyle = item.p.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(item.sx, item.sy, Math.max(1, item.p.radius * item.scale), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Render interactive 3D wireframe polyhedron centered near right/center
      const geoCx = width >= 1024 ? width * 0.72 : width * 0.5;
      const geoCy = height * 0.48;
      const radiusScale = width >= 1024 ? 108 : 78;
      const polyPts = rawVerts.map(([vx, vy, vz]) =>
        project(vx * radiusScale, vy * radiusScale, vz * radiusScale, geoCx, geoCy, 520)
      );

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.lineWidth = 1.15;
      for (const [i, j] of edges) {
        ctx.beginPath();
        ctx.moveTo(polyPts[i].sx, polyPts[i].sy);
        ctx.lineTo(polyPts[j].sx, polyPts[j].sy);
        ctx.stroke();
      }

      for (const pt of polyPts) {
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(2, 3.2 * pt.scale), 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
    />
  );
};
