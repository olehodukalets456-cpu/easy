/* Глобус в блоке гео: WebGL2 без библиотек.
   main.js вызывает globe.set(коды стран) и globe.focus(код), клик по стране вызывает toggleGeo(). */
(() => {
  const find = code => COUNTRIES[code]; // [id в текстуре, широта, долгота, …]

  const box = document.querySelector('.geo');
  const cv = document.querySelector('#globe-canvas');
  const gl = cv.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
  if (!gl) return; // останется фотография

  const VS = `#version 300 es
  void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0.,1.); }`;
  const FS = `#version 300 es
  precision highp float;
  uniform vec2 uC, uRot; uniform float uR;
  uniform sampler2D uEarth, uDist, uId, uLit;
  out vec4 o;
  const float PI = 3.14159265;
  float lit(float id){ return texelFetch(uLit, ivec2(int(id*255.+.5),0),0).r*2.; }
  void main(){
    vec2 p = (gl_FragCoord.xy-uC)/uR; float r = length(p), px = 1.5/uR;
    vec2 dir = p/max(r,1e-4);
    float hot = smoothstep(-.35,1.,dot(dir,vec2(-.30,-.954)));
    float h = exp(-max(r-1.,0.)*9.)*hot*.55 + exp(-max(r-1.,0.)*60.)*hot*.6;
    vec4 halo = vec4(vec3(1.,.50,.16)*h, h*.55);
    if (r > 1.+px) { o = halo; return; }
    float q = min(r,.9999); vec3 n = vec3(dir*q, sqrt(1.-q*q));
    float cl = cos(uRot.y), sl = sin(uRot.y);
    float y = n.y*cl+n.z*sl, z = -n.y*sl+n.z*cl;
    float lat = asin(clamp(y,-1.,1.)), lon = uRot.x+atan(n.x,z);
    vec2 uv = vec2(fract(lon/(2.*PI)+.5), .5-lat/PI);
    float a = textureLod(uEarth,uv,0.).r;
    float v = clamp(uv.y,.001,.999)*.5;
    float d1 = textureLod(uDist,vec2(uv.x,v),0.).r*10.-1.;
    float d2 = textureLod(uDist,vec2(uv.x,v+.5),0.).r*10.-1.;
    vec4 id = texelFetch(uId, ivec2(uv*vec2(2048.,1024.)),0);
    float l1 = lit(id.r), l2 = lit(id.g);

    float land = smoothstep(.06,.30,a);
    vec3 col = vec3(.040,.019,.021) + a*a*vec3(.50,.33,.25)*.62 + land*a*vec3(.10,.055,.035);
    col *= .55+.45*n.z;
    float warm = pow(max(dot(n,normalize(vec3(-.42,-.80,.36))),0.),2.6);
    col += warm*vec3(1.,.40,.11)*(a*1.15+.12);
    col += pow(1.-n.z,2.2)*max(n.y,0.)*vec3(.20,.21,.30)*(.35+a);
    col += smoothstep(.16,.02,abs(d1))*land*vec3(.11,.055,.03)*n.z;

    float glow = l1*exp(-max(d1,0.)*.95)+l2*exp(-max(d2,0.)*.95);
    col += vec3(1.,.16,.02)*glow*.62;
    float in1 = smoothstep(.0,.22,-d1), k = clamp(l1,0.,1.);
    vec3 gold = mix(vec3(.66,.15,.02), vec3(1.,.70,.26), smoothstep(.25,1.,l1));
    gold *= .72+.75*a; gold += max(l1-1.,0.)*vec3(.55,.45,.30);
    col = mix(col, gold, in1*smoothstep(0.,.28,k));
    col += exp(-pow((d1+.16)/.17,2.))*smoothstep(0.,.3,k)*l1*vec3(.95,.62,.28)*.8;

    col += pow(1.-n.z,3.6)*hot*vec3(1.5,.80,.32);
    col += pow(1.-n.z,9.)*(1.-hot)*vec3(.35,.10,.07)*.6;
    float e = smoothstep(1.+px,1.-px,r);
    o = mix(halo, vec4(min(col,1.),1.), e);
  }`;
  const prog = gl.createProgram();
  [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, s]) => {
    const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(prog, sh);
  });
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return console.warn('globe:', gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const U = n => gl.getUniformLocation(prog, n);
  const uC = U('uC'), uR = U('uR'), uRot = U('uRot');
  ['uEarth', 'uDist', 'uId', 'uLit'].forEach((n, i) => gl.uniform1i(U(n), i));

  const tex = (unit, filter, wrap) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };
  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  /* состояние */
  const RAD = Math.PI / 180, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const listed = new Map();           // id -> код страны из CONFIG
  Object.values(CONFIG.geo).flat().forEach(n => { const g = find(n); if (g) listed.set(g[0], n); });
  const hotIds = new Set(CONFIG.hotGeo.map(n => find(n)?.[0]));
  const level = new Float32Array(256), flash = new Float32Array(256), bytes = new Uint8Array(256);
  let chosen = new Set(), ids = null;
  let lon = 62, lat = 14, goal = null, hold = 0, vel = 0, drag = null;
  let W = 0, H = 0, cx = 0, cy = 0, R = 1, dpr = 1, visible = false, ready = false, raf = 0, prev = 0;

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.75 : 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    if (innerWidth <= 760) { R = Math.min(W * .47, 190); cx = W * .56; cy = R + 18; }
    else { R = Math.min(W * .268, H * .42); cx = W - R * .94; cy = H * .5; }
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(uC, cx * dpr, (H - cy) * dpr);
    gl.uniform1f(uR, R * dpr);
  };
  const near = d => ((d + 540) % 360 + 360) % 360 - 180;

  function frame(t) {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min((t - prev) / 1000 || 0, .05); prev = t;
    if (goal) {
      const k = still ? 1 : 1 - Math.exp(-dt * 3.6);
      const dx = near(goal[1] - lon);
      lon += dx * k; lat += (goal[0] - lat) * k;
      if (Math.abs(dx) < .4 && Math.abs(goal[0] - lat) < .4) { goal = null; hold = t + 3500; }
    } else if (!drag) {
      vel *= Math.exp(-dt * 2.6); lon += vel * dt;
      if (!still && t > hold) { const s = Math.min((t - hold) / 1500, 1); lon -= 4.5 * s * dt; lat += (14 - lat) * .5 * s * dt; }
    }
    for (let i = 1; i < 256; i++) {
      let want = 0;
      if (chosen.has(i)) want = 1.06;
      else if (hotIds.has(i)) want = .66 + (still ? 0 : .10 * Math.sin(t / 620));
      else if (listed.has(i)) want = .36;
      level[i] += (want - level[i]) * (1 - Math.exp(-dt * 6));
      flash[i] *= Math.exp(-dt * 2.4);
      bytes[i] = Math.min(255, (level[i] + flash[i]) * 127.5);
    }
    gl.activeTexture(gl.TEXTURE3);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 1, gl.RED, gl.UNSIGNED_BYTE, bytes);
    gl.uniform2f(uRot, lon * RAD, lat * RAD);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (ready && visible && !document.hidden && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } };

  /* страна под курсором */
  const pick = e => {
    const b = cv.getBoundingClientRect();
    const x = (e.clientX - b.left - cx) / R, y = -(e.clientY - b.top - cy) / R, rr = x * x + y * y;
    if (rr > 1 || !ids) return rr > 1 ? null : 0;
    const z = Math.sqrt(1 - rr), c = Math.cos(lat * RAD), s = Math.sin(lat * RAD);
    const la = Math.asin(y * c + z * s) / RAD, lo = lon + Math.atan2(x, z * c - y * s) / RAD;
    const at = (a, o) => ids[((Math.floor((90 - a) / 180 * 1024) * 2048) + Math.floor((((o + 180) % 360 + 360) % 360) / 360 * 2048)) * 4];
    for (const [da, dl] of [[0, 0], [1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]]) { const i = at(la + da, lo + dl); if (listed.has(i)) return i; }
    return 0;
  };
  cv.addEventListener('pointerdown', e => {
    if (pick(e) === null) return;
    drag = { x: e.clientX, y: e.clientY, lon, lat, moved: false, px: e.clientX, pt: e.timeStamp };
    goal = null; vel = 0; cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => {
    if (!drag) { const i = pick(e); cv.style.cursor = i ? 'pointer' : i === 0 ? 'grab' : ''; return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 5) drag.moved = true;
    if (!drag.moved) return;
    cv.style.cursor = 'grabbing';
    lon = drag.lon - dx / R / RAD;
    if (e.pointerType === 'mouse') lat = Math.max(-50, Math.min(60, drag.lat + dy / R / RAD));
    vel = -(e.clientX - drag.px) / R / RAD / Math.max((e.timeStamp - drag.pt) / 1000, .008);
    vel = Math.max(-160, Math.min(160, vel));
    drag.px = e.clientX; drag.pt = e.timeStamp;
  });
  const drop = e => {
    if (!drag) return;
    const tap = !drag.moved && e.type === 'pointerup';
    if (still || e.timeStamp - drag.pt > 90) vel = 0;
    drag = null; hold = performance.now() + 2500;
    if (tap) { const i = pick(e); if (i) toggleGeo(listed.get(i)); }
  };
  cv.addEventListener('pointerup', drop);
  cv.addEventListener('pointercancel', drop);

  window.globe = {
    set(list) { chosen = new Set(list.map(n => find(n)?.[0]).filter(Boolean)); },
    focus(code) {
      const g = find(code);
      if (!g) return;
      goal = [Math.max(-35, Math.min(45, g[1] * .8)), g[2]]; vel = 0; flash[g[0]] = still ? 0 : .9;
    },
  };
  globe.set(geoCodes());

  /* текстуры грузим, только когда блок близко */
  let started = false;
  const start = async () => {
    if (started) return; started = true;
    const [earth, dist, id] = await Promise.all(['earth', 'geo-dist', 'geo-id'].map(n => load(`assets/geo/${n}.webp`)));
    const c = document.createElement('canvas'); c.width = 2048; c.height = 1024;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(id, 0, 0);
    ids = x.getImageData(0, 0, 2048, 1024).data;
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    tex(0, gl.LINEAR, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, earth);
    tex(1, gl.LINEAR, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, dist);
    tex(2, gl.NEAREST, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, id);
    tex(3, gl.NEAREST, gl.CLAMP_TO_EDGE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 1, 0, gl.RED, gl.UNSIGNED_BYTE, bytes);
    resize(); ready = true; box.classList.add('geo--live'); wake();
  };
  new ResizeObserver(() => { if (ready) resize(); }).observe(cv);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start().catch(() => {}); wake(); }, { rootMargin: '300px 0px' }).observe(box);
  document.addEventListener('visibilitychange', wake);
  cv.addEventListener('webglcontextlost', () => { ready = false; box.classList.remove('geo--live'); });
})();
