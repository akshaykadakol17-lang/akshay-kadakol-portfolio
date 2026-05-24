'use client';
import { useEffect, useRef } from 'react';

export default function ParticleUniverse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext | null;

    // Fallback to 2D canvas if WebGL not available
    if (!gl) {
      const ctx = canvas.getContext('2d')!;
      let W = canvas.width = window.innerWidth;
      let H = canvas.height = window.innerHeight;
      const pts: {x:number,y:number,vx:number,vy:number,r:number,a:number,hue:number}[] = [];

      window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });

      for (let i = 0; i < 120; i++) {
        pts.push({ x: Math.random()*W, y: Math.random()*H, vx: (Math.random()-.5)*.35, vy: (Math.random()-.5)*.35, r: Math.random()*1.8+.4, a: Math.random()*.8+.2, hue: Math.random() < .6 ? 220 : (Math.random() < .5 ? 270 : 170) });
      }

      let mouseX = W/2, mouseY = H/2;
      window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

      const draw = () => {
        ctx.clearRect(0,0,W,H);
        pts.forEach(p => {
          // Attract slightly toward mouse
          const dx = mouseX - p.x, dy = mouseY - p.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 200) { p.vx += dx/dist * 0.015; p.vy += dy/dist * 0.015; }
          p.vx *= 0.99; p.vy *= 0.99;
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
          if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
          ctx.fillStyle = `hsla(${p.hue},90%,65%,${p.a*.6})`;
          ctx.fill();
        });

        // Draw connections
        for (let i = 0; i < pts.length; i++) {
          for (let j = i+1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
            const d = Math.sqrt(dx*dx + dy*dy);
            if (d < 150) {
              ctx.beginPath();
              ctx.moveTo(pts[i].x, pts[i].y);
              ctx.lineTo(pts[j].x, pts[j].y);
              ctx.strokeStyle = `rgba(79,127,255,${(1-d/150)*.18})`;
              ctx.lineWidth = .5;
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(draw);
      };
      draw();
      return;
    }

    // WebGL path for performance
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      gl.viewport(0, 0, W, H);
    });

    const vs = `attribute vec2 pos; attribute float size; attribute vec3 color; attribute float alpha;
    varying vec3 vColor; varying float vAlpha;
    void main() { vColor=color; vAlpha=alpha; gl_Position=vec4(pos,0,1); gl_PointSize=size; }`;
    const fs = `precision mediump float;
    varying vec3 vColor; varying float vAlpha;
    void main() { float d=length(gl_PointCoord-.5); if(d>.5)discard; gl_FragColor=vec4(vColor,vAlpha*(1.-d*2.)); }`;

    const compileShader = (src: string, type: number) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s); return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compileShader(vs, gl.VERTEX_SHADER));
    gl.attachShader(prog, compileShader(fs, gl.FRAGMENT_SHADER));
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    const N = 200;
    const positions = new Float32Array(N*2);
    const velocities = new Float32Array(N*2);
    const sizes = new Float32Array(N);
    const colors = new Float32Array(N*3);
    const alphas = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      positions[i*2] = Math.random()*2-1;
      positions[i*2+1] = Math.random()*2-1;
      velocities[i*2] = (Math.random()-.5)*.004;
      velocities[i*2+1] = (Math.random()-.5)*.004;
      sizes[i] = Math.random()*3+1;
      alphas[i] = Math.random()*.7+.2;
      const t = Math.random();
      if (t < .5) { colors[i*3]=0.31; colors[i*3+1]=0.50; colors[i*3+2]=1; }
      else if (t < .8) { colors[i*3]=0.64; colors[i*3+1]=0.35; colors[i*3+2]=1; }
      else { colors[i*3]=0; colors[i*3+1]=0.96; colors[i*3+2]=0.77; }
    }

    const mkBuf = (data: Float32Array) => { const b=gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW); return b; };
    const posBuf=mkBuf(positions), sizeBuf=mkBuf(sizes), colBuf=mkBuf(colors), alphaBuf=mkBuf(alphas);

    const attr = (name: string, buf: WebGLBuffer, size: number) => {
      const loc=gl.getAttribLocation(prog,name); gl.bindBuffer(gl.ARRAY_BUFFER,buf);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,size,gl.FLOAT,false,0,0);
    };

    const draw = () => {
      for (let i = 0; i < N; i++) {
        positions[i*2] += velocities[i*2];
        positions[i*2+1] += velocities[i*2+1];
        if (positions[i*2] > 1 || positions[i*2] < -1) velocities[i*2] *= -1;
        if (positions[i*2+1] > 1 || positions[i*2+1] < -1) velocities[i*2+1] *= -1;
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, positions);
      attr('pos', posBuf, 2); attr('size', sizeBuf, 1); attr('color', colBuf, 3); attr('alpha', alphaBuf, 1);
      gl.drawArrays(gl.POINTS, 0, N);
      requestAnimationFrame(draw);
    };
    gl.clearColor(0,0,0,0);
    draw();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none', opacity: 0.55 }}
    />
  );
}
