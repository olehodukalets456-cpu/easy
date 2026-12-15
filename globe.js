/* Глобус в блоке гео: WebGL2 без библиотек.
   main.js вызывает globe.set(список) и globe.focus(название), клик по стране вызывает toggleGeo(). */
(() => {
  const NAMES = {"зимбабве":[1,-19.0,29.9],"замбия":[2,-13.5,27.8],"йемен":[3,15.9,47.5],"вьетнам":[4,16.7,106.3],"венесуэла":[5,7.1,-66.2],"ватикан":[6,41.9,12.4],"вануату":[7,-15.2,166.8],"узбекистан":[8,41.8,63.1],"уругвай":[9,-32.8,-56.0],"федеративные штаты микронезии":[10,6.9,158.2],"маршалловы о-ва":[11,7.1,171.2],"северные марианские о-ва":[12,15.2,145.7],"виргинские о-ва (сша)":[13,17.7,-64.8],"гуам":[14,13.4,144.8],"американское самоа":[15,-14.3,-170.7],"пуэрто-рико":[16,18.2,-66.5],"соединенные штаты":[17,39.5,-99.1],"южная георгия и южные сандвичевы о-ва":[18,-54.4,-36.7],"британская территория в индийском океане":[19,-7.3,72.4],"о-в св. елены":[20,-16.0,-5.7],"о-ва питкэрн":[21,-24.4,-128.3],"ангилья":[22,18.2,-63.1],"фолклендские о-ва":[23,-51.7,-58.8],"о-ва кайман":[24,19.3,-81.3],"бермудские о-ва":[25,32.3,-64.8],"виргинские о-ва (великобритания)":[26,18.4,-64.6],"тёркс и кайкос":[27,21.8,-71.7],"монтсеррат":[28,16.7,-62.2],"джерси":[29,49.2,-2.1],"гернси":[30,49.5,-2.6],"о-в мэн":[31,54.2,-4.5],"великобритания":[32,53.9,-2.5],"оаэ":[33,23.9,54.3],"украина":[34,49.2,31.3],"уганда":[35,1.3,32.4],"туркменистан":[36,39.1,59.4],"турция":[37,39.0,35.4],"тунис":[38,34.1,9.5],"тринидад и тобаго":[39,10.4,-61.3],"тонга":[40,-21.2,-175.2],"того":[41,8.5,1.0],"восточный тимор":[42,-8.8,125.9],"таиланд":[43,15.1,101.0],"танзания":[44,-6.3,34.8],"таджикистан":[45,38.5,71.0],"тайвань":[46,23.8,121.0],"сирия":[47,35.0,38.5],"швейцария":[48,46.8,8.2],"швеция":[49,62.8,16.7],"эсватини":[50,-26.6,31.5],"суринам":[51,4.1,-55.9],"южный судан":[52,7.3,30.2],"судан":[53,16.0,29.9],"шри-ланка":[54,7.6,80.7],"испания":[55,40.4,-3.6],"республика корея":[56,36.5,127.9],"южно-африканская республика":[57,-29.0,25.2],"сомали":[58,4.8,45.7],"соломоновы о-ва":[60,-9.6,160.2],"словакия":[61,48.7,19.5],"словения":[62,46.1,14.8],"сингапур":[63,1.4,103.8],"сьерра-леоне":[64,8.6,-11.8],"сейшельские о-ва":[65,-4.7,55.5],"сербия":[66,44.2,20.8],"сенегал":[67,14.4,-14.5],"саудовская аравия":[68,24.1,44.5],"сан-томе и принсипи":[69,0.2,6.6],"сан-марино":[70,43.9,12.5],"самоа":[71,-13.6,-172.4],"сент-винсент и гренадины":[72,13.3,-61.2],"сент-люсия":[73,13.9,-61.0],"сент-китс и невис":[74,17.3,-62.7],"руанда":[75,-2.0,29.9],"россия":[76,56.4,193.2],"румыния":[77,45.9,25.0],"катар":[78,25.3,51.2],"португалия":[79,39.7,-8.0],"польша":[80,52.1,19.4],"филиппины":[81,16.0,121.4],"перу":[82,-9.2,-74.4],"парагвай":[83,-23.2,-58.4],"папуа — новая гвинея":[84,-6.6,144.2],"панама":[85,8.5,-80.1],"палау":[86,7.5,134.6],"пакистан":[87,29.9,69.3],"оман":[88,20.6,56.1],"норвегия":[89,64.2,13.9],"кндр":[90,40.2,127.2],"нигерия":[91,9.6,8.1],"нигер":[92,17.4,9.4],"никарагуа":[93,12.8,-85.0],"новая зеландия":[94,-44.0,170.5],"ниуэ":[95,-19.0,-169.9],"о-ва кука":[96,-21.2,-159.8],"нидерланды":[97,52.3,5.6],"аруба":[98,12.5,-70.0],"кюрасао":[99,12.2,-69.0],"непал":[100,28.2,83.9],"науру":[101,-0.5,166.9],"намибия":[102,-22.1,17.2],"мозамбик":[103,-17.3,35.5],"марокко":[104,29.8,-8.5],"западная сахара":[105,24.2,-12.2],"черногория":[106,42.8,19.2],"монголия":[107,46.8,103.1],"молдова":[108,47.2,28.5],"монако":[109,43.8,7.4],"мексика":[110,23.9,-102.5],"маврикий":[111,-20.3,57.6],"мавритания":[112,20.3,-10.3],"мальта":[113,35.9,14.4],"мали":[114,17.3,-3.5],"мальдивы":[115,4.2,73.5],"малайзия":[116,3.6,114.7],"малави":[117,-13.2,34.3],"мадагаскар":[118,-19.4,46.7],"северная македония":[119,41.6,21.7],"люксембург":[120,49.8,6.1],"литва":[121,55.3,23.9],"лихтенштейн":[122,47.1,9.5],"ливия":[123,27.0,18.0],"либерия":[124,6.5,-9.3],"лесото":[125,-29.6,28.2],"ливан":[126,33.9,35.9],"латвия":[127,56.9,24.9],"лаос":[128,18.5,103.7],"киргизия":[129,41.5,74.5],"кувейт":[130,29.3,47.6],"кирибати":[132,1.9,-157.4],"кения":[133,0.6,37.8],"казахстан":[134,48.2,67.3],"иордания":[135,31.2,36.8],"япония":[136,36.7,138.0],"ямайка":[137,18.2,-77.3],"италия":[138,43.5,12.1],"израиль":[139,31.5,35.0],"палестинские территории":[140,31.9,35.2],"ирландия":[141,53.2,-8.1],"ирак":[142,33.0,43.7],"иран":[143,32.6,54.3],"индонезия":[144,-0.2,114.0],"индия":[145,22.9,79.6],"исландия":[146,65.0,-18.6],"венгрия":[147,47.2,19.4],"гондурас":[148,14.8,-86.6],"гаити":[149,18.9,-72.7],"гайана":[150,4.8,-59.0],"гвинея-бисау":[151,12.1,-14.9],"гвинея":[152,10.4,-10.9],"гватемала":[153,15.7,-90.4],"гренада":[154,12.1,-61.7],"греция":[155,39.5,22.6],"гана":[156,8.0,-1.2],"германия":[157,51.1,10.4],"грузия":[158,42.2,43.5],"гамбия":[159,13.4,-15.4],"габон":[160,-0.6,11.8],"франция":[161,46.6,2.5],"сен-пьер и микелон":[162,46.9,-56.3],"уоллис и футуна":[163,-14.3,-178.1],"сен-мартен":[164,18.1,-63.1],"сен-бартелеми":[165,17.9,-62.8],"французская полинезия":[166,-17.7,-149.4],"новая каледония":[167,-21.3,165.5],"французские южные территории":[168,-49.3,69.5],"аландские о-ва":[169,60.2,19.9],"финляндия":[170,64.5,26.3],"фиджи":[171,-16.5,-29.2],"эфиопия":[172,8.6,39.6],"эстония":[173,58.7,25.8],"эритрея":[174,15.4,38.8],"экваториальная гвинея":[175,1.6,10.5],"сальвадор":[176,13.7,-88.9],"египет":[177,26.5,29.9],"эквадор":[178,-1.4,-78.4],"доминиканская республика":[179,18.9,-70.5],"доминика":[180,15.4,-61.4],"джибути":[181,11.7,42.6],"гренландия":[182,74.7,-41.4],"фарерские о-ва":[183,62.2,-6.9],"дания":[184,56.2,9.4],"чехия":[185,49.7,15.3],"кипр":[187,34.9,33.0],"куба":[188,21.6,-78.9],"хорватия":[189,45.2,16.4],"кот-д'ивуар":[190,7.6,-5.6],"коста-рика":[191,10.0,-84.2],"конго - киншаса":[192,-2.9,23.6],"конго - браззавиль":[193,-0.8,15.2],"коморы":[194,-11.7,43.3],"колумбия":[195,3.9,-73.1],"китай":[196,36.6,103.8],"макао (сар)":[197,22.2,113.5],"гонконг (сар)":[198,22.4,114.1],"чили":[199,-35.7,-71.3],"чад":[200,15.3,18.6],"центрально-африканская республика":[201,6.6,20.5],"кабо-верде":[202,15.1,-23.6],"канада":[203,57.9,-102.4],"камерун":[204,5.7,12.7],"камбоджа":[205,12.7,104.9],"мьянма (бирма)":[206,21.2,96.5],"бурунди":[207,-3.4,29.9],"буркина-фасо":[208,12.3,-1.8],"болгария":[209,42.8,25.2],"бруней":[210,4.5,114.6],"бразилия":[211,-10.8,-53.1],"ботсвана":[212,-22.2,23.8],"босния и герцеговина":[213,44.2,17.8],"боливия":[214,-16.7,-64.7],"бутан":[215,27.4,90.4],"бенин":[216,9.6,2.3],"белиз":[217,17.2,-88.7],"бельгия":[218,50.6,4.6],"беларусь":[219,53.5,28.0],"барбадос":[220,13.2,-59.6],"бангладеш":[221,23.9,90.2],"бахрейн":[222,26.0,50.5],"багамы":[223,24.7,-78.0],"азербайджан":[224,40.3,47.7],"австрия":[225,47.6,14.1],"австралия":[230,-12.4,123.6],"о-ва херд и макдональд":[228,-53.1,73.5],"о-в норфолк":[229,-29.1,167.9],"армения":[231,40.3,44.9],"аргентина":[232,-35.2,-65.2],"антигуа и барбуда":[233,17.1,-61.8],"ангола":[234,-12.3,17.6],"андорра":[235,42.5,1.6],"алжир":[236,28.2,2.6],"албания":[237,41.1,20.0],"афганистан":[238,33.8,66.0],"антарктида":[240,-79.4,-47.8],"синт-мартен":[241,18.1,-63.1],"кыргызстан":[129,41.5,74.5],"сша":[17,39.5,-99.1],"дрк":[192,-2.9,23.6],"конго":[193,-0.8,15.2],"юар":[57,-29.0,25.2],"корея":[56,36.5,127.9],"южная корея":[56,36.5,127.9],"кот-дивуар":[190,7.6,-5.6],"англия":[32,53.9,-2.5]}; // название: [id в текстуре, широта, долгота]
  const find = n => NAMES[n.trim().toLowerCase().replace(/’/g, "'")];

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
  const listed = new Map();           // id -> название из CONFIG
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
    focus(name) {
      const g = find(name);
      if (!g) return;
      goal = [Math.max(-35, Math.min(45, g[1] * .8)), g[2]]; vel = 0; flash[g[0]] = still ? 0 : .9;
    },
  };
  globe.set(geoList());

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
