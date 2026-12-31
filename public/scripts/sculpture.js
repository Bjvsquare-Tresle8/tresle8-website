/* Hand-built from the nine silhouettes in the supplied TRESLE8 reference. */
(() => {
  'use strict';
  const { sin, cos, hypot, PI } = Math,
    norm = (a) => {
      const n = hypot(...a) || 1;
      return a.map((x) => x / n);
    },
    sub = (a, b) => a.map((v, i) => v - b[i]),
    cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a],
    mix = (a, b, t) => a + (b - a) * t;
  function shape() {
    const V = [],
      F = [],
      groups = [],
      cut = (37 * PI) / 180,
      gap = (2.08 * PI) / 180;
    const bevel = [
      [-1, -20],
      [-1, 0],
      [-0.997, 2],
      [-0.982, 4],
      [-0.958, 5.6],
      [-0.91, 7],
      [-0.64, 12.6],
      [-0.34, 17.5],
      [-0.115, 20.7],
      [-0.032, 21.8],
      [0, 22],
      [0.032, 21.8],
      [0.115, 20.7],
      [0.34, 17.5],
      [0.64, 12.6],
      [0.91, 7],
      [0.958, 5.6],
      [0.982, 4],
      [0.997, 2],
      [1, 0],
      [1, -20],
      [0.993, -22],
      [0.972, -23.6],
      [0.936, -24.8],
      [0.9, -25],
      [-0.9, -25],
      [-0.936, -24.8],
      [-0.972, -23.6],
      [-0.993, -22],
    ];
    const rim = [
      [-1, -19],
      [-1, 0],
      [-0.998, 3],
      [-0.967, 5],
      [-0.92, 6.5],
      [-0.84, 7.5],
      [-0.46, 9.1],
      [0, 9.8],
      [0.46, 9.1],
      [0.84, 7.5],
      [0.92, 6.5],
      [0.967, 5],
      [0.998, 3],
      [1, 0],
      [1, -19],
      [0.984, -21],
      [0.94, -22.5],
      [0.87, -23.5],
      [0.8, -24],
      [-0.8, -24],
      [-0.87, -23.5],
      [-0.94, -22.5],
      [-0.984, -21],
    ];
    function part(name, steps, curve, closed = false) {
      const profile = closed ? rim : bevel,
        len = profile.length,
        base = V.length / 9,
        offset = F.length,
        id = groups.length;
      const push = (p, n, u, t) => V.push(...p.map((x) => x / 442), ...n, u, t, id);
      const pos = (a, i) => curve(a, ...profile[(i + len) % len]);
      const sign =
        cross(sub(pos(0.505, 10), pos(0.495, 10)), sub(pos(0.5, 11), pos(0.5, 9)))[2] > 0 ? 1 : -1;
      const face = (a, b, c) => F.push(a, sign > 0 ? b : c, sign > 0 ? c : b);
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        for (let k = 0; k < len; k++) {
          const q = pos(t, k),
            along = norm(sub(pos(t + 0.00001, k), pos(t - 0.00001, k))),
            prev = norm(sub(q, pos(t, k - 1))),
            next = norm(sub(pos(t, k + 1), q)),
            delta = norm(prev.map((v, i) => v + next[i]));
          const n = norm(cross(along, delta)).map((x) => x * sign),
            roll = closed ? 0 : s === 0 ? -0.49 : s === steps ? 0.49 : 0;
          push(q, norm(n.map((v, i) => v + roll * along[i])), profile[k][0], t);
          if (s < steps) {
            const a = base + s * len + k,
              b = base + s * len + ((k + 1) % len);
            face(a, a + len, b);
            face(b, a + len, b + len);
          }
        }
      }
      if (!closed)
        for (const t of [0, 1]) {
          const hub = V.length / 9,
            N = norm(cross(sub(curve(t, 1, 0), curve(t, -1, 0)), sub(curve(t, 0, 1), curve(t, 0, -1)))),
            D = sub(curve(t, 0, 0), curve(1 - t, 0, 0));
          if (D.reduce((sum, x, i) => sum + x * N[i], 0) < 0) N.forEach((x, i) => (N[i] = -x));
          push(curve(t, 0, -3), N, 0, t);
          for (let k = 0; k < len; k++) {
            push(pos(t, k), N, profile[k][0], t);
            const a = hub + k + 1,
              b = hub + 1 + ((k + 1) % len);
            face(hub, t ? a : b, t ? b : a);
          }
        }
      groups.push({ name, id, offset, count: F.length - offset });
    }
    const arc = (top, a, u, z) => {
      const cy = top ? 154 : -146,
        rx = top ? 123 + 51 * u : 132 + 54 * u,
        ry = top ? 107 + 50 * u : 120 + 51 * u,
        w = (1 - (top ? 1 : -1) * sin(a)) / 1.602,
        lift = ((34.5 * (top ? 1 : -1) * cos(a)) / cos(cut)) * w * w;
      return [rx * cos(a), cy + ry * sin(a), z + lift];
    };
    const w = cut + gap,
      k = cut - gap;
    [
      [true, w, PI - w, 'Crown'],
      [true, PI - k, PI + k, 'Upper left'],
      [true, -k, k, 'Upper right'],
      [false, -PI + w, -w, 'Base'],
      [false, PI - k, PI + k, 'Lower left'],
      [false, -k, k, 'Lower right'],
    ].forEach(([top, a, b, name]) => part(name, 92, (t, u, z) => arc(top, mix(a, b, t), u, z)));
    for (const d of [1, -1])
      part(d > 0 ? 'Overpass' : 'Underpass', 84, (t, u, z) => {
        const a = arc(true, d > 0 ? -w : PI + w, u, z),
          b = arc(false, d > 0 ? PI - w : w, -u, z);
        return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t) + d * 7 * sin(PI * t)];
      });
    part(
      'Surround',
      380,
      (t, u, z) => [(409 + 30 * u) * cos(2 * PI * t), (409 + 30 * u) * sin(2 * PI * t), z - 18],
      true
    );
    return { data: new Float32Array(V), faces: new Uint16Array(F), groups };
  }
  const vs = `
 precision highp float;
 attribute vec3 coord,normal,surface;uniform vec4 pose,flight;varying vec3 N,P,U;
 mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 vec3 turn(vec3 v){v.xz=rot(pose.x)*v.xz;v.yz=rot(pose.y)*v.yz;v.xy=rot(pose.z)*v.xy;return v;}
 void main(){
 float j=surface.z;vec3 d=vec3(0.);
 if(j<.5)d=vec3(0.,.114,.07);else if(j<1.5)d=vec3(-.18,.073,-.12);else if(j<2.5)d=vec3(.18,.073,.12);else if(j<3.5)d=vec3(0.,-.107,-.08);else if(j<4.5)d=vec3(-.18,-.073,.14);else if(j<5.5)d=vec3(.18,-.073,-.12);else if(j<6.5)d=vec3(0.,0.,.224);else if(j<7.5)d=vec3(0.,0.,-.224);else d=vec3(0.,0.,-.18);
 P=turn(coord+d*flight.x);N=turn(normal);U=surface;float w=1.-P.z/6.8;
 gl_Position=vec4(P.xy*(.901+flight.y)+flight.zw*w,-P.z*.63,w);
 }`;
  const fs = `
 precision highp float;
 varying vec3 N,P,U; uniform vec4 pose;
 float lobe(float x,float sharp){return exp2(-x*x*sharp);}
 float area(vec3 d,vec3 n,float w){return exp2((min(1.,dot(d,normalize(n)))-1.)*w);}
 void main(){
 vec3 v=normalize(vec3(0.,0.,6.8)-P);vec3 n=normalize(N);float edge=pow(1.-abs(dot(v,n)),3.);
 vec3 R=reflect(-v,n);vec3 d=normalize(R+.37*P);float x=d.x+.16*d.y+pose.w;float a=d.y+.16*d.x-.17*P.x;
 float seam=min(U.y,1.-U.y);float ring=step(7.5,U.z);float under=step(6.5,U.z)*(1.-ring);
 vec3 ice=vec3(.86,.916,1.),warm=vec3(1.,.575,.294);
 vec3 c=vec3(.065,.078,.097)+ice*(.156+.088*d.y+.06*P.y);
 c+=ice*(.35*area(d,vec3(-.55,.89,.33),6.)+.85*area(d,vec3(.48,.6,.6),10.));
 c+=ice*(.38*lobe(x+.52,14.)+.25*lobe(x+.55,280.))*smoothstep(-.87,-.17,d.y);
 c+=vec3(1.,.99,.975)*(.68*lobe(a-.21,19.)+.23*lobe(a-.12,195.));
 c+=vec3(.69,.8,.97)*(.42*lobe(x-.61,360.)+.53*lobe(x-.67,82.));c+=ice*.58*lobe(a-.72,420.);
 c+=warm*(.85*area(d,vec3(.4,-.75,-.45),11.)+.84*lobe(a+.67,225.)*smoothstep(-.55,.55,d.x));
 c+=vec3(1.,.78,.53)*(.64*area(d,vec3(-.5,-.87,.1),10.)+.46*lobe(a+.45,30.)*smoothstep(.1,.95,-P.y));
 c+=edge*(ice*.34+warm*(.47-.43*P.y));
 c*=.85-.1*ring;c=c/(1.+.48*max(c-.82,vec3(0.)));
 c*=1.-.59*under*(1.-smoothstep(.12,.28,length(P.xy)));
 c*=mix(.52+.48*smoothstep(0.,.065,seam),1.,ring);
 c+=ice*(.095*lobe(abs(U.x)-.94,3200.)+.061*lobe(U.x,1150.));
 c+=vec3(.28,.275,.26)*(1.-ring)*(1.-smoothstep(.0,.012,seam))*step(.41,n.z);
 float grain=fract(sin(dot(floor(vec2(U.x*510.,U.y*114.)),vec2(16.13,71.33)))*4358.9);c*=.98+.045*grain;
 c*=1.-.38*smoothstep(.08,.74,-n.z);c=mix(c,c*vec3(1.11,.88,.71),.45*smoothstep(.27,.93,-P.y));
 gl_FragColor=vec4(clamp(c,0.,1.),1.);
 }`;
  // Exporting the mesh without a DOM also lets the build render a matching still.
  if (typeof module !== 'undefined' && typeof document === 'undefined') {
    module.exports = { vs, fs, shape };
    return;
  }
  const canvas = document.querySelector('#sculpture'),
    holder = canvas.parentElement;
  const pause = document.querySelector('#pause-art'),
    help = document.querySelector('#drag-help');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const still = () => {
    holder.classList.remove('is-live');
    canvas.hidden = pause.hidden = help.hidden = true;
  };
  // Browsers with restricted graphics can play the same mesh, rendered to alpha video.
  function film() {
    still();
    if (media.matches || navigator.connection?.saveData) return;
    const video = document.createElement('video');
    if (!video.canPlayType('video/webm; codecs="vp9"')) return;
    video.muted = video.loop = video.playsInline = video.defaultMuted = true;
    video.disablePictureInPicture = true;
    video.setAttribute('aria-hidden', 'true');
    video.className = 'object-film';
    let userPaused = false,
      inView = hero.classList.contains('active'),
      first = true;
    function syncVideo() {
      if (!inView || userPaused || document.hidden || media.matches) video.pause();
      else
        video.play().catch(() => {
          if (first) still();
        });
      pause.classList.toggle('paused', userPaused);
      pause.setAttribute('aria-label', userPaused ? 'Play animation' : 'Pause animation');
      pause.title = pause.getAttribute('aria-label');
    }
    video.addEventListener('playing', () => {
      if (!first) return;
      first = false;
      // Some decoders can play VP9 but discard its alpha channel.
      const pixel = document.createElement('canvas').getContext('2d');
      pixel.drawImage(video, 0, 0, 2, 2, 0, 0, 1, 1);
      if (pixel.getImageData(0, 0, 1, 1).data[3] > 8) {
        userPaused = true;
        video.pause();
        video.remove();
        return;
      }
      holder.classList.add('has-video');
      pause.hidden = false;
    });
    pause.addEventListener('click', () => {
      userPaused = !userPaused;
      syncVideo();
    });
    window.addEventListener('mark-state', ({detail}) => {
      inView = detail !== 'hidden';
      syncVideo();
    });
    document.addEventListener('visibilitychange', syncVideo);
    media.addEventListener('change', syncVideo);
    holder.append(video);
    video.src = 'assets/motion/sculpture.webm';
    syncVideo();
  }
  const gl = canvas.getContext('webgl', {
    antialias: true,
    alpha: true,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  });
  if (!gl) return film();

  function init() {
    const prog = gl.createProgram();
    function attach(type, code) {
      const s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(prog, s);
      gl.deleteShader(s);
    }
    attach(gl.VERTEX_SHADER, vs);
    attach(gl.FRAGMENT_SHADER, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const geometry = shape();
    for (const [target, values] of [
      [gl.ARRAY_BUFFER, geometry.data],
      [gl.ELEMENT_ARRAY_BUFFER, geometry.faces],
    ]) {
      gl.bindBuffer(target, gl.createBuffer());
      gl.bufferData(target, values, gl.STATIC_DRAW);
    }
    ['coord', 'normal', 'surface'].forEach((name, i) => {
      const l = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 36, i * 12);
    });
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
    const pose = gl.getUniformLocation(prog, 'pose'),
      flight = gl.getUniformLocation(prog, 'flight');
    let transition, pending = 0,
      last = 0,
      time = 0,
      scroll = 0,
      turn = 0,
      tilt = 0,
      zoom = 0,
      drag = null,
      hovered = 0;
    let paused = media.matches,
      visible = hero.classList.contains('active'),
      failed = false,
      available = false;
    function schedule() {
      if (!failed && visible && !document.hidden && !pending) pending = requestAnimationFrame(paint);
    }
    function paint(ms) {
      pending = 0;
      if (!visible || document.hidden) return;
      if (!paused && !drag && ms - last < 30) return schedule();
      if (!paused && !drag) time += Math.min(ms - last, 50) / 1000;
      last = ms;
      const h = holder.offsetHeight;
      if (transition && !media.matches && !paused) {
        const t = Math.max(0, Math.min(1, (ms-transition.start) / transition.duration));
        const eased = t*t*(3-2*t);
        scroll = transition.leaving ? eased : 1-eased;
        if(t === 1) transition = null;
      } else scroll = 0;
      const orbit =
        turn +
        0.095 +
        0.31 * sin(time * 0.785398) +
        0.085 * (1 - cos(time * 0.785398)) +
        0.81 * scroll * scroll;
      tilt += (hovered - tilt) * 0.08;
      zoom = 1 + scroll * 0.2;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(
        pose,
        orbit,
        -0.06 + 0.085 * sin(time * 1.570796) + tilt,
        -0.025 + 0.038 * sin(0.785398 * time) + scroll * 0.44,
        0.14 * sin(1.570796 * time)
      );
      gl.uniform4f(flight, 0.59 * Math.pow((1 - cos(time * 0.785398)) / 2, 7) + scroll * 1.55, 0, 0, 0);
      gl.drawElements(gl.TRIANGLES, geometry.faces.length, gl.UNSIGNED_SHORT, 0);
      holder.style.transform =
        'translate3d(-50%,calc(-50% + ' +
        (scroll * h * 0.04 + sin(time * 1.2) * 4) +
        'px),0) scale(' +
        zoom +
        ')';
      if (!available) {
        available = true;
        holder.classList.add('is-live');
        pause.hidden = false;
        help.hidden = false;
      }
      if (!paused || Math.abs(hovered - tilt) > 0.001) schedule();
    }
    function resize() {
      const size = Math.min(
        innerWidth < 760 ? 740 : 1120,
        Math.round(holder.offsetWidth * Math.min(2.5, Math.max(1.75, devicePixelRatio)))
      );
      if (size > 0 && canvas.width !== size) {
        canvas.width = canvas.height = size;
        gl.viewport(0, 0, size, size);
      }
      schedule();
    }
    new ResizeObserver(resize).observe(holder);
    window.addEventListener('mark-state', ({detail}) => {
      visible = detail !== 'hidden';
      transition = detail === 'leave' || detail === 'enter'
        ? {start:performance.now(),duration:detail==='leave'?520:800,leaving:detail==='leave'}
        : null;
      if(visible) schedule();
    });
    function sync() {
      pause.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
      pause.setAttribute('title', pause.getAttribute('aria-label'));
      pause.classList.toggle('paused', paused);
      schedule();
    }
    media.addEventListener('change', () => {
      paused = media.matches;
      sync();
    });
    pause.addEventListener('click', () => {
      paused = !paused;
      sync();
    });
    document.addEventListener('visibilitychange', schedule);
    canvas.addEventListener('webglcontextlost', () => {
      failed = true;
      still();
    });
    canvas.addEventListener('pointerdown', (e) => {
      if (drag || !e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, start: turn };
      canvas.classList.add('held');
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag || !e.isPrimary) return;
      turn = drag.start + ((drag.x - e.clientX) * 5) / canvas.clientWidth;
      hovered = ((e.clientY - canvas.getBoundingClientRect().top) / canvas.clientHeight) * 0.38 - 0.19;
      schedule();
    });
    canvas.addEventListener('lostpointercapture', () => {
      drag = null;
      hovered = 0;
      canvas.classList.remove('held');
      schedule();
    });
    canvas.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) return;
      e.preventDefault();
      turn = e.key === 'Home' ? 0 : turn + (e.key === 'ArrowRight' ? -0.23 : 0.23);
      schedule();
    });
    resize();
    sync();
  }
  try {
    init();
  } catch {
    film();
  }
})();
