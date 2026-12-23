"use client";

import { useEffect, useRef } from "react";
import { SOLAR_NOON, sunAltitude } from "@/lib/sky";

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 r; uniform float t, alt, sx, hz;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float day, night, dusk;
// p.x: 0..1 across, p.y: 0..1 from the horizon to the top
vec3 sky(vec2 p){
  float y=clamp(p.y,0.,1.);
  vec3 d=mix(vec3(.80,.90,.95),vec3(.22,.50,.80),pow(y,.7));
  vec3 k=mix(vec3(1.,.70,.42),vec3(.86,.45,.46),smoothstep(0.,.32,y));
  k=mix(k,vec3(.24,.24,.50),smoothstep(.2,.95,y));
  // the glow sits on the side of the sky the sun is on
  k=mix(k,vec3(.30,.27,.50),smoothstep(.25,1.,abs(p.x-sx))*.45);
  vec3 n=mix(vec3(.13,.21,.40),vec3(.025,.045,.13),pow(y,.6));
  return d*day+k*dusk+n*night;
}
void main(){
  vec2 uv=gl_FragCoord.xy/r; float a=r.x/r.y;
  day=smoothstep(1.,13.,alt); night=1.-smoothstep(-13.,-3.,alt); dusk=max(0.,1.-day-night);
  float sunY=alt/52.;
  vec3 c;
  if(uv.y>hz){
    float y=(uv.y-hz)/(1.-hz);
    c=sky(vec2(uv.x,y));
    vec2 q=vec2((uv.x-sx)*a,(y-sunY)*(1.-hz)); float d=length(q);
    vec3 s=mix(vec3(1.,.62,.32),vec3(1.,.97,.86),day);
    float up=1.-night;
    c+=s*exp(-d*7.)*mix(.42,.28,day)*up;
    c=mix(c,mix(vec3(1.,.80,.55),vec3(1.,.99,.93),day),smoothstep(.052,.049,d)*up);
    vec2 m=vec2((uv.x-.74)*a,(y-.62)*(1.-hz)); float md=length(m);
    c+=vec3(.35,.45,.65)*exp(-md*9.)*.35*night;
    c=mix(c,vec3(.93,.94,.90),smoothstep(.030,.0275,md)*night);
    vec2 g=gl_FragCoord.xy/3.; vec2 id=floor(g); float h=hash(id);
    c+=vec3(.9,.95,1.)*step(.997,h)*(.55+.35*sin(t*.8+h*9000.))*smoothstep(.06,.4,y)*night;
  } else {
    float q=(hz-uv.y)/hz;
    float z=1./(q+.045);
    float w=noise(vec2((uv.x-.5)*a*z*5.,z*9.+t*.55))-.5;
    float w2=noise(vec2((uv.x-.5)*a*z*13.+t*.2,z*23.-t*.8))-.5;
    float rip=(w+w2*.6)*smoothstep(0.,.12,q);
    c=sky(vec2(uv.x+rip*.05,q*.7+rip*.28));
    vec3 deep=vec3(.045,.17,.31)*day+vec3(.11,.12,.27)*dusk+vec3(.025,.05,.13)*night;
    c=mix(c,deep,.42+.5*smoothstep(0.,.55,q));
    float lx=mix(sx,.74,night);
    float width=.025+q*.16;
    float path=exp(-pow((uv.x-lx+rip*.05)*a/width,2.));
    float sp=smoothstep(.12,.42,rip+.10);
    vec3 lc=mix(mix(vec3(1.,.66,.38),vec3(1.,.96,.84),day),vec3(.75,.82,.95),night);
    c+=lc*path*sp*(1.-smoothstep(.2,.62,q))*.8;
    c+=vec3(.05)*smoothstep(.004,.0,hz-uv.y);
  }
  c+=(hash(gl_FragCoord.xy)-.5)/200.;
  gl_FragColor=vec4(c,1.);
}`;

/** The sky and sea behind the hero. If WebGL is missing, the CSS gradient underneath stays visible. */
export function Sky({ hour }: { hour: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(hour);
  const wake = useRef<() => void>(() => {});
  target.current = hour;

  useEffect(() => wake.current(), [hour]);

  useEffect(() => {
    const canvas = ref.current!;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    } catch {}
    if (!gl) return;
    const g = gl;

    const program = g.createProgram()!;
    for (const [type, src] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = g.createShader(type)!;
      g.shaderSource(shader, src);
      g.compileShader(shader);
      g.attachShader(program, shader);
    }
    g.linkProgram(program);
    if (!g.getProgramParameter(program, g.LINK_STATUS)) return;
    g.useProgram(program);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.bindAttribLocation(program, 0, "p");
    g.vertexAttribPointer(g.getAttribLocation(program, "p"), 2, g.FLOAT, false, 0, 0);
    const u = (n: string) => g.getUniformLocation(program, n);
    const loc = { r: u("r"), t: u("t"), alt: u("alt"), sx: u("sx"), hz: u("hz") };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shown = target.current;
    let visible = true;
    let raf = 0;
    let last = 0;

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      g.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      const horizon = parseFloat(getComputedStyle(canvas).getPropertyValue("--horizon")) / 100;
      g.uniform2f(loc.r, canvas.width, canvas.height);
      g.uniform1f(loc.t, still ? 8 : now / 1000);
      g.uniform1f(loc.alt, sunAltitude(shown));
      g.uniform1f(loc.sx, 0.5 + (shown - SOLAR_NOON) * 0.072);
      g.uniform1f(loc.hz, 1 - horizon);
      g.drawArrays(g.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 32) return;
      last = now;
      shown += (target.current - shown) * 0.18;
      draw(now);
    };

    const update = () => {
      cancelAnimationFrame(raf);
      if (still) {
        shown = target.current;
        draw(0);
      } else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    wake.current = () => still && update();

    const ro = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", update);
    resize();
    update();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      wake.current = () => {};
    };
  }, []);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
