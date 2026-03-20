/* ═══════════════════════════════════════
   BAZAARO — app.js
═══════════════════════════════════════ */
const USD_INR = 83.5;
const toINR  = u => Math.round(u * USD_INR);
const fmtINR = u => '₹' + toINR(u).toLocaleString('en-IN');
let products=[], cart=[], sortMode=null, filterCat='', searchQ='';
let toastTmr=null;

/* ── PAGE SWITCHER ── */
function showPage(name){
  document.querySelectorAll('.page-view').forEach(p=>p.classList.remove('active'));
  document.getElementById(name==='landing'?'landingPage':'shopPage').classList.add('active');
  if(name==='shop'){
    if(!products.length) fetchProducts(); else renderGrid();
    setTimeout(()=>{ initMetallicPaint(); },120);
  }
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ── MARQUEE ── */
(function(){
  const items=['Free Delivery Over ₹5000','✦','New Arrivals Every Week','✦','Easy 30-Day Returns','✦','Secure UPI & Card Payments','✦','100% Authentic Products','✦','Shop More, Save More','✦'];
  const dbl=[...items,...items];
  document.getElementById('marqueeTrack').innerHTML=dbl.map(t=>`<span class="m-item">${t}</span>`).join('');
})();

/* ── CLICK SPARK ── */
(function(){
  const cv=document.getElementById('spark-canvas');
  const cx=cv.getContext('2d');
  let W,H;
  function resize(){W=cv.width=window.innerWidth;H=cv.height=window.innerHeight;}
  resize(); window.addEventListener('resize',resize);
  const SP=[];
  class Spark{
    constructor(x,y,a){
      this.x=x;this.y=y;const s=2+Math.random()*3;
      this.vx=Math.cos(a)*s*2.5;this.vy=Math.sin(a)*s*2.5;
      this.life=1;this.decay=1/(400/16.7);
      this.size=10*(0.6+Math.random()*.4);this.len=15*(0.5+Math.random()*.5);
    }
    update(){this.x+=this.vx;this.y+=this.vy;this.vx*=.92;this.vy*=.92;this.vy+=.18;this.life-=this.decay;}
    draw(){
      cx.save();cx.globalAlpha=Math.max(0,this.life);cx.strokeStyle='#ffffff';
      cx.lineWidth=this.size*.22*this.life;cx.lineCap='round';cx.shadowBlur=8;cx.shadowColor='rgba(255,255,255,0.8)';
      const m=Math.hypot(this.vx,this.vy)||1;
      cx.beginPath();cx.moveTo(this.x-this.vx/m*this.len*this.life,this.y-this.vy/m*this.len*this.life);cx.lineTo(this.x,this.y);cx.stroke();cx.restore();
    }
    dead(){return this.life<=0;}
  }
  function spawn(x,y){for(let i=0;i<8;i++)SP.push(new Spark(x,y,(i/8)*Math.PI*2+Math.random()*.4));}
  let raf=null;
  function loop(){cx.clearRect(0,0,W,H);for(let i=SP.length-1;i>=0;i--){SP[i].update();SP[i].draw();if(SP[i].dead())SP.splice(i,1);}if(SP.length>0)raf=requestAnimationFrame(loop);else{raf=null;cx.clearRect(0,0,W,H);}}
  document.addEventListener('click',e=>{spawn(e.clientX,e.clientY);if(!raf)loop();});
})();

/* ── FLUID GLASS CANVAS ── */
(function(){
  const cv=document.getElementById('fluidCanvas');const cx=cv.getContext('2d');
  function resize(){const h=document.getElementById('landingHero');cv.width=h.offsetWidth||window.innerWidth;cv.height=h.offsetHeight||540;}
  resize();window.addEventListener('resize',resize);
  const rings=Array.from({length:6},()=>({x:.2+Math.random()*.6,y:.2+Math.random()*.6,r:Math.random()*80,maxR:120+Math.random()*200,speed:.4+Math.random()*.5}));
  let t=0;
  function draw(){
    cx.clearRect(0,0,cv.width,cv.height);const W=cv.width,H=cv.height;t+=.008;
    rings.forEach(ring=>{
      ring.r+=ring.speed;if(ring.r>ring.maxR){ring.r=0;ring.x=.15+Math.random()*.7;ring.y=.1+Math.random()*.8;}
      const p=ring.r/ring.maxR,a=Math.sin(p*Math.PI)*.18;
      cx.save();cx.beginPath();cx.arc(ring.x*W,ring.y*H,ring.r,0,Math.PI*2);cx.strokeStyle=`rgba(212,168,67,${a})`;cx.lineWidth=1.5-p;cx.shadowBlur=12;cx.shadowColor=`rgba(212,168,67,${a*.6})`;cx.stroke();cx.restore();
    });
    [{cx:.2,cy:.35,r:90,c:'rgba(212,168,67,0.04)'},{cx:.75,cy:.6,r:140,c:'rgba(34,201,122,0.03)'},{cx:.5,cy:.2,r:70,c:'rgba(56,182,255,0.03)'}].forEach((o,i)=>{
      const ox=(o.cx+Math.sin(t+i*1.3)*.04)*W,oy=(o.cy+Math.cos(t+i*.9)*.04)*H;
      const g=cx.createRadialGradient(ox,oy,0,ox,oy,o.r);g.addColorStop(0,o.c);g.addColorStop(1,'transparent');cx.beginPath();cx.arc(ox,oy,o.r,0,Math.PI*2);cx.fillStyle=g;cx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── GRID MOTION HERO ── */
const HERO_IMGS=['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1503341455253-b2522892a28d?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=400&auto=format&fit=crop','https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&auto=format&fit=crop'];
(function(){
  const cont=document.getElementById('gmCols');
  for(let c=0;c<5;c++){
    const col=document.createElement('div');col.className='gm-col';
    for(let t=0;t<14;t++){const tile=document.createElement('div');tile.className='gm-tile';const img=document.createElement('img');img.src=HERO_IMGS[(c*7+t)%HERO_IMGS.length];img.alt='';img.loading='lazy';tile.appendChild(img);col.appendChild(tile);}
    cont.appendChild(col);
  }
})();

/* ═══════════════════════════════════════
   METALLIC PAINT — Pure WebGL
   Implements liquid metal / iridescent
   paint effect for the category section.
   Inspired by Paper's Liquid Metal effect.
═══════════════════════════════════════ */
let metallicRAF = null;
let metallicGL  = null;

function initMetallicPaint() {
  const container = document.getElementById('metallicCats');
  const canvas    = document.getElementById('metallicCanvas');
  if (!canvas) return;

  // Stop any existing loop
  if (metallicRAF) { cancelAnimationFrame(metallicRAF); metallicRAF = null; }

  const W = container.offsetWidth  || 800;
  const H = container.offsetHeight || 110;
  canvas.width  = W;
  canvas.height = H;

  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false });
  if (!gl) { console.warn('WebGL not supported'); return; }
  metallicGL = gl;

  /* ── Vertex Shader ── */
  const vsSource = `
    attribute vec2 a_pos;
    varying   vec2 v_uv;
    void main(){
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }`;

  /* ── Fragment Shader — Metallic Liquid Paint ── */
  const fsSource = `
    precision highp float;
    varying vec2 v_uv;
    uniform float u_time;
    uniform vec2  u_res;
    uniform vec2  u_mouse;

    /* Config matching MetallicPaint props */
    const float SCALE        = 4.0;
    const float SPEED        = 0.3;
    const float LIQUID       = 0.75;
    const float BRIGHTNESS   = 2.0;
    const float CONTRAST     = 0.5;
    const float REFRACTION   = 0.01;
    const float BLUR         = 0.015;
    const float CHROM_SPREAD = 2.0;
    const float FRESNEL      = 1.0;
    const float WAVE_AMP     = 1.0;
    const float DISTORTION   = 1.0;
    const float CONTOUR      = 0.2;
    const float NOISE_SCALE  = 0.5;
    const float SHARPNESS    = 1.0;
    const float ANGLE        = 0.0;

    /* Colors — metallic blue paint with gold tint */
    const vec3 LIGHT_COLOR = vec3(1.0, 1.0, 1.0);
    const vec3 DARK_COLOR  = vec3(0.0, 0.0, 0.0);
    const vec3 TINT_COLOR  = vec3(0.83, 0.70, 0.27); /* gold #d4a843 */

    /* Simplex-style noise helpers */
    vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }

    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
      vec2 i = floor(v + dot(v, C.yy));
      vec2 x0= v - i + dot(i, C.xx);
      vec2 i1= (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
      vec4 x12= x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
      vec3 m = max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
      m = m*m; m = m*m;
      vec3 x = 2.0*fract(p*C.www)-1.0;
      vec3 h = abs(x)-0.5;
      vec3 ox= floor(x+0.5);
      vec3 a0= x-ox;
      m *= 1.79284291400159 - 0.85373472095314*(a0*a0+h*h);
      vec3 g;
      g.x = a0.x*x0.x+h.x*x0.y;
      g.yz= a0.yz*x12.xz+h.yz*x12.yw;
      return 130.0*dot(m,g);
    }

    float fbm(vec2 p, int oct){
      float v=0.0, a=0.5;
      for(int i=0;i<8;i++){
        if(i>=oct) break;
        v+=a*snoise(p);
        p*=2.1;
        a*=0.5;
      }
      return v;
    }

    /* Rotate 2D */
    vec2 rot2(vec2 p, float a){
      return vec2(p.x*cos(a)-p.y*sin(a), p.x*sin(a)+p.y*cos(a));
    }

    /* Fresnel-like rim */
    float fresnelRim(float d, float power){
      return pow(clamp(1.0-d,0.0,1.0), power);
    }

    void main(){
      vec2 uv  = v_uv;
      float ar = u_res.x / u_res.y;
      vec2  st = uv;
      st.x    *= ar;

      float t = u_time * SPEED;
      vec2 ruv = rot2(st, ANGLE);

      /* Layer 1 — base liquid warp */
      vec2 warp1 = vec2(
        fbm(ruv * SCALE * NOISE_SCALE + vec2(t, t*0.7), 4),
        fbm(ruv * SCALE * NOISE_SCALE + vec2(t*0.8+3.3, t*0.5+1.1), 4)
      );

      /* Layer 2 — detail warp */
      vec2 warp2 = vec2(
        fbm(ruv * SCALE * NOISE_SCALE * 2.0 + warp1 * LIQUID + vec2(t*1.2, t*0.9), 3),
        fbm(ruv * SCALE * NOISE_SCALE * 2.0 + warp1 * LIQUID + vec2(t*0.7+5.1, t*1.3+2.7), 3)
      );

      /* Combine warps */
      vec2 finalWarp = warp1 * LIQUID + warp2 * (LIQUID * 0.5);

      /* Sample main pattern */
      float n = fbm(ruv * SCALE + finalWarp * DISTORTION, 5);
      n = n * 0.5 + 0.5;

      /* Contour lines */
      float contourN = fract(n * (1.0 / CONTOUR));
      float contourLine = smoothstep(0.0, SHARPNESS * 0.1, contourN) * smoothstep(1.0, 1.0 - SHARPNESS*0.1, contourN);

      /* Wave distortion */
      float wave = sin(n * 3.14159 * 4.0 * WAVE_AMP + t) * REFRACTION;
      vec2 waveUV = uv + vec2(wave, wave * 0.7);

      /* Chromatic aberration — sample 3 channels offset */
      float spread = CHROM_SPREAD * 0.003;
      float nR = fbm(rot2(waveUV * ar > 0.0 ? vec2(waveUV.x*ar, waveUV.y) : st, ANGLE) * SCALE + finalWarp * DISTORTION + vec2(spread, 0.0), 5) * 0.5 + 0.5;
      float nG = n;
      float nB = fbm(rot2(vec2(waveUV.x*ar, waveUV.y), ANGLE) * SCALE + finalWarp * DISTORTION + vec2(-spread, 0.0), 5) * 0.5 + 0.5;

      /* Fresnel-like edge highlight */
      float cx2 = abs(uv.x - 0.5) * 2.0;
      float cy2 = abs(uv.y - 0.5) * 2.0;
      float edge = max(cx2, cy2);
      float rim = fresnelRim(edge, 2.0) * FRESNEL;

      /* Build RGB channels */
      vec3 col;
      col.r = mix(DARK_COLOR.r, LIGHT_COLOR.r, nR);
      col.g = mix(DARK_COLOR.g, LIGHT_COLOR.g, nG);
      col.b = mix(DARK_COLOR.b, LIGHT_COLOR.b, nB);

      /* Apply tint — gold metallic */
      float tintStrength = 0.6;
      col = mix(col, col * TINT_COLOR * 1.8, tintStrength * n);

      /* Blue-gold iridescence */
      float iridAngle = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 irid = vec3(
        0.5 + 0.5 * cos(6.28318 * (iridAngle + 0.0)),
        0.5 + 0.5 * cos(6.28318 * (iridAngle + 0.33)),
        0.5 + 0.5 * cos(6.28318 * (iridAngle + 0.67))
      );
      col = mix(col, irid * TINT_COLOR * 2.0, 0.3 * n);

      /* Brightness & contrast */
      col = (col - 0.5) * (1.0 + CONTRAST) + 0.5;
      col *= BRIGHTNESS * 0.55;

      /* Contour line overlay (subtle) */
      col += contourLine * 0.08 * LIGHT_COLOR;

      /* Fresnel rim glow */
      col += rim * TINT_COLOR * 0.4;

      /* Specular highlight */
      float spec = pow(max(0.0, nG), 6.0) * BRIGHTNESS * 0.5;
      col += spec * LIGHT_COLOR * 0.4;

      /* Blur approximation — smooth edges */
      float edgeBlur = smoothstep(0.0, BLUR * 4.0, uv.x) * smoothstep(0.0, BLUR * 4.0, 1.0 - uv.x) *
                       smoothstep(0.0, BLUR * 6.0, uv.y) * smoothstep(0.0, BLUR * 6.0, 1.0 - uv.y);

      col = clamp(col, 0.0, 1.0);
      gl_FragColor = vec4(col, edgeBlur * 0.92);
    }`;

  function compileShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  const vs = compileShader(gl.VERTEX_SHADER,   vsSource);
  const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return; }
  gl.useProgram(prog);

  /* Full-screen quad */
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const aPosLoc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPosLoc);
  gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

  const uTime  = gl.getUniformLocation(prog, 'u_time');
  const uRes   = gl.getUniformLocation(prog, 'u_res');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');

  gl.uniform2f(uRes, W, H);
  gl.uniform2f(uMouse, 0.5, 0.5);

  /* Mouse tracking */
  canvas.addEventListener('mousemove', e => {
    const r = canvas.getBoundingClientRect();
    gl.uniform2f(uMouse, (e.clientX - r.left) / W, 1.0 - (e.clientY - r.top) / H);
  });

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const startTime = performance.now();
  function renderMetallic() {
    const t = (performance.now() - startTime) * 0.001;
    gl.viewport(0, 0, W, H);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uTime, t);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    metallicRAF = requestAnimationFrame(renderMetallic);
  }
  renderMetallic();
}

/* Handle resize of metallic canvas */
window.addEventListener('resize', () => {
  const container = document.getElementById('metallicCats');
  const canvas    = document.getElementById('metallicCanvas');
  if (!canvas || !metallicGL) return;
  const W = container.offsetWidth  || 800;
  const H = container.offsetHeight || 110;
  canvas.width  = W;
  canvas.height = H;
  metallicGL.uniform2f(metallicGL.getUniformLocation(metallicGL.getParameter(metallicGL.CURRENT_PROGRAM),'u_res'), W, H);
});

/* ═══════════════════════════════════════
   CATEGORY PILLS — over metallic canvas
═══════════════════════════════════════ */
const CATS = [
  { label: 'All',          value: '' },
  { label: "Men's",        value: "men's clothing" },
  { label: "Women's",      value: "women's clothing" },
  { label: 'Electronics',  value: 'electronics' },
  { label: 'Jewelry',      value: 'jewelery' },
];
const PCOLS = ['#d4a843','#f0c96b','#22c97a','#38b6ff','#e8455a'];

const catGooey    = document.getElementById('catGooeyCanvas');
const catGooeyCtx = catGooey.getContext('2d');
const pillsOverlay = document.getElementById('catPillsOverlay');
let catGP=[], catGRaf=null;

function resizeCatGooey(){
  const p = catGooey.parentElement;
  catGooey.width  = p.offsetWidth  || 800;
  catGooey.height = p.offsetHeight || 110;
}

CATS.forEach((cat,i)=>{
  const btn = document.createElement('button');
  btn.className = 'cat-pill' + (i===0?' active':'');
  btn.textContent = cat.label;
  btn.dataset.cat = cat.value;
  btn.addEventListener('click', ()=> onCatClick(btn, cat.value));
  pillsOverlay.appendChild(btn);
});

class CatParticle {
  constructor(x,y){
    this.x=x;this.y=y;
    const a=Math.random()*Math.PI*2, s=3+Math.random()*6;
    this.vx=Math.cos(a)*s; this.vy=Math.sin(a)*s;
    this.r=3+Math.random()*9; this.alpha=1;
    this.decay=.022+Math.random()*.02;
    this.color=PCOLS[Math.floor(Math.random()*PCOLS.length)];
  }
  update(){ this.vy+=.08; this.vx*=.94; this.vy*=.94; this.x+=this.vx; this.y+=this.vy; this.alpha-=this.decay; }
  draw(c){ c.save(); c.globalAlpha=Math.max(0,this.alpha); c.fillStyle=this.color; c.shadowBlur=16; c.shadowColor=this.color; c.beginPath(); c.arc(this.x,this.y,this.r,0,Math.PI*2); c.fill(); c.restore(); }
  dead(){ return this.alpha<=0; }
}

function spawnCatGoo(x,y){
  for(let i=0;i<22;i++) catGP.push(new CatParticle(x,y));
  if(!catGRaf) animCatGoo();
}

function animCatGoo(){
  catGooeyCtx.clearRect(0,0,catGooey.width,catGooey.height);
  catGP=catGP.filter(p=>!p.dead());
  catGP.forEach(p=>{p.update();p.draw(catGooeyCtx);});
  if(catGP.length>0) catGRaf=requestAnimationFrame(animCatGoo);
  else { catGRaf=null; catGooeyCtx.clearRect(0,0,catGooey.width,catGooey.height); }
}

function onCatClick(btn, val){
  filterCat = val;
  pillsOverlay.querySelectorAll('.cat-pill').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('catSel').value = val;
  // Spark from button center relative to canvas
  const cr = catGooey.getBoundingClientRect();
  const br = btn.getBoundingClientRect();
  spawnCatGoo(br.left-cr.left+br.width/2, br.top-cr.top+br.height/2);
  renderGrid();
}

/* ═══════════════════════════════════════
   LANYARD CARD MODAL
═══════════════════════════════════════ */
const lOverlay = document.getElementById('lanyardOverlay');
const lCanvas  = document.getElementById('lanyardCanvas');
const lCtx     = lCanvas.getContext('2d');
const lClose   = document.getElementById('lanyardClose');
let lProduct=null, lRAF=null, lMouseX=0, lMouseY=0, lOpen=false;
const SEG=18, SEG_LEN=18;
let rope=[], cardAngleX=0, cardAngleY=0, lW=0, lH=0;

function initRope(cw){ rope=[]; const ox=cw/2; for(let i=0;i<SEG;i++) rope.push({x:ox,y:i*SEG_LEN,px:ox,py:i*SEG_LEN}); }
function resizeLanyard(){ lW=lCanvas.offsetWidth||400; lH=lCanvas.offsetHeight||560; lCanvas.width=lW; lCanvas.height=lH; initRope(lW); }

function simulateRope(){
  const ax=lW/2+(lMouseX-lW/2)*0.12;
  rope[0].x=ax;rope[0].y=20;rope[0].px=ax;rope[0].py=20;
  for(let i=1;i<SEG;i++){
    const s=rope[i];const vx=(s.x-s.px)*.95,vy=(s.y-s.py)*.95;
    s.px=s.x;s.py=s.y;s.x+=vx;s.y+=vy+0.55;s.x+=(lMouseX-lW/2)*.0008;
  }
  for(let it=0;it<6;it++){
    for(let i=0;i<SEG-1;i++){
      const a=rope[i],b=rope[i+1];const dx=b.x-a.x,dy=b.y-a.y;
      const dist=Math.sqrt(dx*dx+dy*dy)||.001;const diff=(dist-SEG_LEN)/dist*.5;
      if(i>0){a.x+=dx*diff;a.y+=dy*diff;}b.x-=dx*diff;b.y-=dy*diff;
    }
  }
}

function drawLanyard(){
  lCtx.clearRect(0,0,lW,lH);
  const bg=lCtx.createLinearGradient(0,0,0,lH);bg.addColorStop(0,'#0d1117');bg.addColorStop(1,'#05070a');lCtx.fillStyle=bg;lCtx.fillRect(0,0,lW,lH);
  const og=lCtx.createRadialGradient(lW/2,lH*.3,0,lW/2,lH*.3,lW*.55);og.addColorStop(0,'rgba(212,168,67,0.07)');og.addColorStop(1,'transparent');lCtx.fillStyle=og;lCtx.fillRect(0,0,lW,lH);
  simulateRope();
  lCtx.save();
  lCtx.beginPath();lCtx.moveTo(rope[0].x,rope[0].y);
  for(let i=1;i<SEG;i++){const mx=(rope[i].x+rope[i-1].x)/2,my=(rope[i].y+rope[i-1].y)/2;lCtx.quadraticCurveTo(rope[i-1].x,rope[i-1].y,mx,my);}
  lCtx.lineTo(rope[SEG-1].x,rope[SEG-1].y);
  const rg=lCtx.createLinearGradient(rope[0].x-8,0,rope[0].x+8,0);rg.addColorStop(0,'#1a1a1a');rg.addColorStop(.3,'#888');rg.addColorStop(.5,'#ccc');rg.addColorStop(.7,'#888');rg.addColorStop(1,'#1a1a1a');
  lCtx.strokeStyle=rg;lCtx.lineWidth=7;lCtx.lineCap='round';lCtx.lineJoin='round';lCtx.stroke();
  lCtx.beginPath();lCtx.moveTo(rope[0].x,rope[0].y);
  for(let i=1;i<SEG;i++){const mx=(rope[i].x+rope[i-1].x)/2,my=(rope[i].y+rope[i-1].y)/2;lCtx.quadraticCurveTo(rope[i-1].x,rope[i-1].y,mx,my);}
  lCtx.strokeStyle='rgba(255,255,255,0.18)';lCtx.lineWidth=2;lCtx.stroke();lCtx.restore();
  lCtx.beginPath();lCtx.arc(rope[0].x,rope[0].y,5,0,Math.PI*2);lCtx.fillStyle='#888';lCtx.fill();
  lCtx.beginPath();lCtx.arc(rope[0].x,rope[0].y,3,0,Math.PI*2);lCtx.fillStyle='#ddd';lCtx.fill();
  const cx2=rope[SEG-1].x,cy2=rope[SEG-1].y;
  const tX=(lMouseY-lH/2)/lH*24,tY=(lMouseX-lW/2)/lW*24;
  cardAngleX+=(tX-cardAngleX)*.08;cardAngleY+=(tY-cardAngleY)*.08;
  const CW=190,CH=280;
  lCtx.save();lCtx.translate(cx2,cy2+CH/2);
  lCtx.transform(Math.cos(cardAngleY*Math.PI/180),Math.sin(cardAngleX*Math.PI/180)*Math.sin(cardAngleY*Math.PI/180),0,Math.cos(cardAngleX*Math.PI/180),0,0);
  lCtx.shadowColor='rgba(0,0,0,0.6)';lCtx.shadowBlur=28;lCtx.shadowOffsetY=8;
  roundRect(lCtx,-CW/2,-CH/2,CW,CH,14);
  const cg=lCtx.createLinearGradient(-CW/2,-CH/2,CW/2,CH/2);cg.addColorStop(0,'#1c2230');cg.addColorStop(.5,'#0d1117');cg.addColorStop(1,'#111820');lCtx.fillStyle=cg;lCtx.fill();
  lCtx.shadowBlur=0;lCtx.shadowOffsetY=0;
  roundRect(lCtx,-CW/2,-CH/2,CW,CH,14);
  const bg2=lCtx.createLinearGradient(-CW/2,-CH/2,CW/2,CH/2);bg2.addColorStop(0,'rgba(212,168,67,0.6)');bg2.addColorStop(.5,'rgba(255,255,255,0.15)');bg2.addColorStop(1,'rgba(212,168,67,0.3)');lCtx.strokeStyle=bg2;lCtx.lineWidth=1.5;lCtx.stroke();
  roundRect(lCtx,-CW/2,-CH/2,CW,CH/2.2,{tl:14,tr:14,bl:0,br:0});
  const sg=lCtx.createLinearGradient(0,-CH/2,0,0);sg.addColorStop(0,'rgba(255,255,255,0.07)');sg.addColorStop(1,'transparent');lCtx.fillStyle=sg;lCtx.fill();
  if(lProduct&&lProduct._img&&lProduct._img.complete){
    lCtx.save();roundRect(lCtx,-CW/2+14,-CH/2+14,CW-28,CH*.48,8);lCtx.clip();lCtx.fillStyle='#fff';roundRect(lCtx,-CW/2+14,-CH/2+14,CW-28,CH*.48,8);lCtx.fill();
    const iw=lProduct._img.naturalWidth||1,ih=lProduct._img.naturalHeight||1,iaspect=iw/ih,bw=CW-28,bh=CH*.48;
    let dw=bw,dh=bw/iaspect;if(dh>bh){dh=bh;dw=bh*iaspect;}
    lCtx.drawImage(lProduct._img,-dw/2,(-CH/2+14)+(bh-dh)/2,dw,dh);lCtx.restore();
  }else{
    const sg2=lCtx.createLinearGradient(-CW/2+14,-CH/2+14,CW/2-14,-CH/2+14+CH*.48);sg2.addColorStop(0,'#1c2230');sg2.addColorStop(.5,'#222b3a');sg2.addColorStop(1,'#1c2230');
    roundRect(lCtx,-CW/2+14,-CH/2+14,CW-28,CH*.48,8);lCtx.fillStyle=sg2;lCtx.fill();
    lCtx.fillStyle='rgba(255,255,255,0.12)';lCtx.font='24px serif';lCtx.textAlign='center';lCtx.fillText('📦',0,-CH/2+14+CH*.24);
  }
  lCtx.strokeStyle='rgba(212,168,67,0.25)';lCtx.lineWidth=1;lCtx.beginPath();lCtx.moveTo(-CW/2+14,-CH/2+14+CH*.48+8);lCtx.lineTo(CW/2-14,-CH/2+14+CH*.48+8);lCtx.stroke();
  lCtx.fillStyle='rgba(212,168,67,0.7)';lCtx.font="500 9px 'Space Grotesk',sans-serif";lCtx.textAlign='center';
  if(lProduct)lCtx.fillText((lProduct.category||'').toUpperCase(),0,-CH/2+14+CH*.48+22);
  lCtx.fillStyle='rgba(255,255,255,0.92)';lCtx.font="600 12px 'Space Grotesk',sans-serif";
  if(lProduct) wrapText(lCtx,lProduct.title.slice(0,32)+(lProduct.title.length>32?'…':''),-CW/2+14,-CH/2+14+CH*.48+40,CW-28,16);
  lCtx.fillStyle='#fff';lCtx.font="700 18px 'Bebas Neue',sans-serif";
  if(lProduct)lCtx.fillText(fmtINR(lProduct.price),0,CH/2-36);
  const holo=lCtx.createLinearGradient(-CW/2,CH/2-20,CW/2,CH/2-20);holo.addColorStop(0,'rgba(212,168,67,0.15)');holo.addColorStop(.3,'rgba(56,182,255,0.12)');holo.addColorStop(.6,'rgba(34,201,122,0.12)');holo.addColorStop(1,'rgba(212,168,67,0.15)');lCtx.fillStyle=holo;lCtx.fillRect(-CW/2+14,CH/2-26,CW-28,6);
  lCtx.fillStyle='rgba(212,168,67,0.5)';lCtx.font="700 10px 'Bebas Neue',sans-serif";lCtx.fillText('BAZAARO',0,CH/2-14);
  lCtx.restore();
  if(lOpen)lRAF=requestAnimationFrame(drawLanyard);
}

function roundRect(ctx,x,y,w,h,r){
  if(typeof r==='number')r={tl:r,tr:r,br:r,bl:r};
  ctx.beginPath();ctx.moveTo(x+r.tl,y);ctx.lineTo(x+w-r.tr,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r.tr);ctx.lineTo(x+w,y+h-r.br);ctx.quadraticCurveTo(x+w,y+h,x+w-r.br,y+h);ctx.lineTo(x+r.bl,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r.bl);ctx.lineTo(x,y+r.tl);ctx.quadraticCurveTo(x,y,x+r.tl,y);ctx.closePath();
}
function wrapText(ctx,text,x,y,maxW,lineH){
  const words=text.split(' ');let line='';
  for(let i=0;i<words.length;i++){const test=line+words[i]+' ';if(ctx.measureText(test).width>maxW&&i>0){ctx.fillText(line,x+maxW/2,y);line=words[i]+' ';y+=lineH;}else line=test;}
  ctx.fillText(line,x+maxW/2,y);
}

lCanvas.addEventListener('mousemove',e=>{const r=lCanvas.getBoundingClientRect();lMouseX=e.clientX-r.left;lMouseY=e.clientY-r.top;});
lCanvas.addEventListener('mouseleave',()=>{lMouseX=lW/2;lMouseY=lH*.3;});

function openLanyard(product){
  lProduct=product;lOpen=true;
  if(!product._img){const img=new Image();img.crossOrigin='anonymous';img.src=product.image;img.onload=()=>{product._img=img;};product._img=img;}
  document.getElementById('liCat').textContent=product.category.toUpperCase();
  document.getElementById('liName').textContent=product.title.slice(0,60)+(product.title.length>60?'…':'');
  document.getElementById('liPrice').textContent=toINR(product.price).toLocaleString('en-IN');
  const liAdd=document.getElementById('liAdd');const inCart=cart.some(c=>c.id===product.id);
  liAdd.textContent=inCart?'✓ In Bag':'Add to Bag';liAdd.className='li-add'+(inCart?' in':'');
  liAdd.onclick=()=>{handleAdd(product.id,null);liAdd.textContent='✓ In Bag';liAdd.className='li-add in';};
  lOverlay.classList.add('open');resizeLanyard();lMouseX=lW/2;lMouseY=lH*.3;
  if(!lRAF)drawLanyard();document.body.style.overflow='hidden';
}
function closeLanyard(){
  lOpen=false;lOverlay.classList.remove('open');
  if(lRAF){cancelAnimationFrame(lRAF);lRAF=null;}lCtx.clearRect(0,0,lW,lH);document.body.style.overflow='';
}
lClose.addEventListener('click',closeLanyard);
lOverlay.addEventListener('click',e=>{if(e.target===lOverlay)closeLanyard();});
window.addEventListener('resize',()=>{if(lOpen)resizeLanyard();resizeCatGooey();});

/* ── COUNT UP ── */
function countUp(el,target,dur=1200){
  const s=performance.now();const isF=!Number.isInteger(target);
  function tick(now){const p=Math.min((now-s)/dur,1);const e2=1-Math.pow(1-p,3);el.textContent=isF?(target*e2).toFixed(1):Math.round(target*e2);if(p<1)requestAnimationFrame(tick);else el.textContent=isF?target.toFixed(1):target;}
  requestAnimationFrame(tick);
}
const cardObs=new IntersectionObserver(entries=>{
  entries.forEach(en=>{if(en.isIntersecting){en.target.querySelectorAll('.stat-chip').forEach(ch=>{if(ch.classList.contains('counted'))return;ch.classList.add('counted');countUp(ch.querySelector('.stat-chip-val'),parseFloat(ch.querySelector('.stat-chip-val').dataset.target),1000);});cardObs.unobserve(en.target);}});
},{threshold:.3});

/* ── STARS ── */
function starSVG(f){return `<span class="star ${f?'filled':''}"><svg viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg></span>`;}
function renderStars(r){return '<div class="stars-row">'+[1,2,3,4,5].map(i=>starSVG(i<=Math.round(r))).join('')+'</div>';}

/* ── SKELETONS ── */
function showSkeleton(n=8){
  document.getElementById('grid').innerHTML=Array.from({length:n},(_,i)=>`
    <div class="skel-card" style="animation-delay:${i*.06}s">
      <div class="sk-img sk"></div>
      <div class="sk-body"><div class="sk-line sk"></div><div class="sk-line w60 sk"></div><div class="sk-line w40 sk"></div><div class="sk-btn sk"></div></div>
    </div>`).join('');
}

/* ── FETCH ── */
async function fetchProducts(){
  showSkeleton();
  try{const res=await fetch('https://fakestoreapi.com/products');if(!res.ok)throw new Error('');products=await res.json();renderGrid();}
  catch{document.getElementById('grid').innerHTML=`<div class="state-msg"><div class="si">⚡</div><h3>Load Failed</h3><p>Check your connection and retry.</p><button class="retry-btn" onclick="fetchProducts()">↻ Retry</button></div>`;}
}

/* ── FILTER / SORT ── */
function getVisible(){
  let list=[...products];
  if(filterCat)list=list.filter(p=>p.category===filterCat);
  if(searchQ.trim()){const q=searchQ.toLowerCase();list=list.filter(p=>p.title.toLowerCase().includes(q)||p.category.toLowerCase().includes(q));}
  if(sortMode==='low')list.sort((a,b)=>a.price-b.price);
  if(sortMode==='high')list.sort((a,b)=>b.price-a.price);
  return list;
}

/* ── RENDER GRID ── */
function renderGrid(){
  const vis=getVisible();document.getElementById('resCount').textContent=vis.length;
  const g=document.getElementById('grid');
  if(!vis.length){g.innerHTML=`<div class="state-msg"><div class="si">🔎</div><h3>Nothing Found</h3><p>Try a different filter.</p></div>`;return;}
  g.innerHTML=vis.map((p,i)=>{
    const title=p.title.length>50?p.title.slice(0,50)+'…':p.title;
    const inCart=cart.some(c=>c.id===p.id);
    const numPart=toINR(p.price).toLocaleString('en-IN');
    const delay=(Math.min(i,7)*.055).toFixed(2);
    return `
      <div class="card" style="animation-delay:${delay}s" data-id="${p.id}" onclick="openLanyard(products.find(x=>x.id===${p.id}))">
        <div class="card-img">
          <span class="cat-tag">${p.category}</span>
          <img src="${p.image}" alt="${title}" loading="lazy"/>
          <div class="ov-acts">
            <div class="ov-btn" title="Quick View" onclick="event.stopPropagation()">👁</div>
            <div class="ov-btn" title="Wishlist" onclick="event.stopPropagation()">♡</div>
          </div>
        </div>
        <div class="card-body">
          <div class="card-name">${title}</div>
          <div class="card-stats">
            <div class="stat-chip"><span class="stat-chip-val" data-target="${p.rating.rate}">0</span><span class="stat-chip-lbl">Rating</span></div>
            <div class="stat-chip"><span class="stat-chip-val" data-target="${p.rating.count}">0</span><span class="stat-chip-lbl">Reviews</span></div>
            <div class="card-rating" style="margin-left:auto">${renderStars(p.rating.rate)}</div>
          </div>
          <div class="price-row"><span class="p-sym">₹</span><span class="p-amt">${numPart}</span></div>
          <button class="add-btn ${inCart?'in-cart':''}" data-id="${p.id}" onclick="event.stopPropagation();handleAdd(${p.id},this)">
            <div class="btn-fill"></div>
            <span class="btn-txt">${inCart?'✓ In Bag':'+ Add to Bag'}</span>
          </button>
        </div>
      </div>`;
  }).join('');
  g.querySelectorAll('.card').forEach(c=>cardObs.observe(c));
}

/* ── CART ── */
function handleAdd(id,btn){
  const p=products.find(x=>x.id===id);if(!p)return;
  const ex=cart.find(c=>c.id===id);
  if(ex){ex.qty++;showToast(`Qty updated ×${ex.qty}`,'✦');}else{cart.push({...p,qty:1});showToast(`Added: ${p.title.slice(0,28)}…`,'✓');}
  if(btn){btn.classList.add('burst');setTimeout(()=>btn.classList.remove('burst'),500);}
  updateBadge();renderGrid();
}
function updateBadge(){
  const total=cart.reduce((s,c)=>s+c.qty,0);const b=document.getElementById('cBadge');b.textContent=total;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
}
function renderCart(){
  const sub=document.getElementById('dwrSub'),body=document.getElementById('dwrBody'),foot=document.getElementById('dwrFoot');
  sub.textContent=cart.length?`(${cart.length} item${cart.length>1?'s':''})`:'';
  if(!cart.length){body.innerHTML=`<div class="cart-empty"><div class="ce-ico">🛍</div><p>Your bag is empty.</p></div>`;foot.style.display='none';return;}
  body.innerHTML=cart.map(item=>`<div class="ci"><div class="ci-img"><img src="${item.image}" alt=""/></div><div class="ci-info"><div class="ci-name">${item.title}</div><div class="ci-price">${fmtINR(item.price*item.qty)}</div></div><div class="ci-ctrl"><button class="q-btn" onclick="changeQty(${item.id},-1)">−</button><span class="q-val">${item.qty}</span><button class="q-btn" onclick="changeQty(${item.id},1)">+</button><button class="del-btn" onclick="removeItem(${item.id})">✕</button></div></div>`).join('');
  document.getElementById('totAmt').textContent=fmtINR(cart.reduce((s,c)=>s+c.price*c.qty,0));foot.style.display='block';
}
function changeQty(id,d){const it=cart.find(c=>c.id===id);if(!it)return;it.qty+=d;if(it.qty<=0)removeItem(id);else{renderCart();updateBadge();renderGrid();}}
function removeItem(id){cart=cart.filter(c=>c.id!==id);renderCart();updateBadge();renderGrid();showToast('Removed','✕');}
function openCart(){renderCart();document.getElementById('drawer').classList.add('open');document.getElementById('overlay').classList.add('open');document.body.style.overflow='hidden';}
function closeCart(){document.getElementById('drawer').classList.remove('open');document.getElementById('overlay').classList.remove('open');document.body.style.overflow='';}

/* ── TOAST ── */
function showToast(msg,ico='✓'){
  document.getElementById('toastTxt').textContent=msg;document.querySelector('.t-ico').textContent=ico;
  const t=document.getElementById('toast');t.classList.add('show');clearTimeout(toastTmr);toastTmr=setTimeout(()=>t.classList.remove('show'),2800);
}

/* ── EVENTS ── */
document.getElementById('cartToggle').addEventListener('click',openCart);
document.getElementById('closeDwr').addEventListener('click',closeCart);
document.getElementById('overlay').addEventListener('click',closeCart);
document.getElementById('searchInput').addEventListener('input',e=>{
  searchQ=e.target.value;if(document.getElementById('landingPage').classList.contains('active')&&searchQ.trim())showPage('shop');renderGrid();
});
document.getElementById('catSel').addEventListener('change',e=>{
  filterCat=e.target.value;
  pillsOverlay.querySelectorAll('.cat-pill').forEach(b=>b.classList.toggle('active',b.dataset.cat===filterCat));
  renderGrid();
});
document.getElementById('sortLow').addEventListener('click',function(){sortMode=sortMode==='low'?null:'low';this.classList.toggle('active',sortMode==='low');document.getElementById('sortHigh').classList.remove('active');renderGrid();});
document.getElementById('sortHigh').addEventListener('click',function(){sortMode=sortMode==='high'?null:'high';this.classList.toggle('active',sortMode==='high');document.getElementById('sortLow').classList.remove('active');renderGrid();});
document.getElementById('shopNowBtn').addEventListener('click',()=>showPage('shop'));
document.getElementById('viewCartBtn').addEventListener('click',openCart);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeLanyard();closeCart();}
  if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();document.getElementById('searchInput').focus();}
});

/* ── INIT ── */
resizeCatGooey();