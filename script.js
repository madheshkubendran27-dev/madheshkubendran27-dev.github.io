{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouseOK = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE = .09;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const root = document.documentElement;

const stack = ['Apex', 'LWC', 'Agentforce', 'Data Cloud', 'Sales Cloud', 'ITSM Cloud', 'Flows', 'MuleSoft', 'REST API'];
const groups = [
  ['Salesforce Development', ['Apex Classes & Triggers', 'Lightning Web Components (LWC)', 'SOQL & SOSL', 'Validation Rules', 'Approval Processes']],
  ['Automation & AI', ['Salesforce Flows', 'Agentforce', 'Prompt Templates', 'Platform Events', 'AI-powered Automation']],
  ['Cloud & Integrations', ['ITSM Cloud', 'Sales Cloud', 'Data Cloud', 'REST API Integrations', 'MuleSoft Integration']],
  ['Packaging & Deployment', ['Managed & Unmanaged Packages', 'Deployment & Production Support', 'VS Code', 'Git / GitHub']],
  ['Administration & Reporting', ['User & Permission Management', 'Reports & Dashboards']]
];

const services = [
  ['Agentforce Development', 'Develop AI-powered Salesforce automation solutions using Agentforce topics, actions, prompt templates, and intelligent workflows.',
    '<rect x="22" y="34" width="76" height="60" rx="22" fill="#220b66"/><rect x="32" y="46" width="56" height="34" rx="15" fill="#fff"/><circle cx="48" cy="63" r="6" fill="#7a35d0"/><circle cx="72" cy="63" r="6" fill="#7a35d0"/><path d="M60 34V18" stroke="#220b66" stroke-width="6"/><circle cx="60" cy="15" r="9" fill="#ff7fd2"/><path d="M12 54v20M108 54v20" stroke="#220b66" stroke-width="8" stroke-linecap="round"/>'],
  ['Salesforce Development', 'Build scalable Salesforce applications using Apex, LWC, Flows, validation logic, and platform customization.',
    '<rect x="10" y="22" width="100" height="78" rx="14" fill="#220b66"/><path d="M10 42h100" stroke="#fff" stroke-width="3"/><circle cx="24" cy="32" r="4" fill="#ff7fd2"/><circle cx="37" cy="32" r="4" fill="#fff"/><path d="M42 56 28 70l14 14M78 56l14 14-14 14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="m65 54-10 33" stroke="#ff7fd2" stroke-width="6" stroke-linecap="round"/>'],
  ['Data Cloud Solutions', 'Implement customer data management, unified insights, and scalable data-driven Salesforce solutions.',
    '<path d="M20 28v64c0 9 18 16 40 16s40-7 40-16V28z" fill="#220b66"/><path d="M20 50c0 9 18 16 40 16s40-7 40-16M20 72c0 9 18 16 40 16s40-7 40-16" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="60" cy="28" rx="40" ry="16" fill="#ff7fd2"/>'],
  ['Managed Packages', 'Develop and deploy managed/unmanaged Salesforce packages with enterprise-ready architecture.',
    '<path d="M60 10 106 34v52L60 110 14 86V34z" fill="#220b66"/><path d="M60 10 106 34 60 58 14 34z" fill="#ff7fd2"/><path d="M60 58v52" stroke="#fff" stroke-width="4"/><path d="m37 22 46 24v18" fill="none" stroke="#fff" stroke-width="7"/>']
];

const projects = [
  { type: 'Agentforce · Managed Package', name: 'AdminAssistant',
    desc: 'AI-powered Salesforce administration automation platform built using Agentforce — automates user management, metadata validation, permissions, and audit workflows at enterprise scale.',
    clients: ['Cohere', 'Simeio', 'IronRidge'],
    does: ['Automated user deactivation & record reassignment validation', 'Metadata dependency handling and validation rule management', 'Role & permission automation with approval process updates', 'Enterprise deployment, debugging & production support'],
    tags: ['Agentforce Topics', 'Agentforce Actions', 'Apex', 'Flows', 'Prompt Templates', '2GP Architecture', 'Managed Packages'] },
  { type: 'Sales Cloud · Managed Services', name: 'Sales Process Enhancement — Aeris',
    desc: 'End-to-end Sales Cloud enhancement and managed services engagement focused on optimizing sales workflows, automation logic, and production reliability.',
    clients: ['Aeris'],
    does: ['Lightning Web Components & Apex development', 'Sales process automation with Flows and approvals', 'Validation rule design and managed services support', 'Testing, deployment & production support'],
    tags: ['LWC', 'Apex', 'Flows', 'Validation Rules', 'Approval Processes'] }
];


const esc = s => s.replace(/&/g, '&amp;');

$$('.belt').forEach((b, i) => {
  const set = `<ul>${stack.map(s => `<li>${s}</li>`).join('')}</ul>`;
  b.innerHTML = set + set.replace('<ul>', '<ul aria-hidden="true">').repeat(2);
});
$('#groups').innerHTML = groups.map(([n, s], i) => `<div class="grp" data-g="${i}"><h3>${esc(n)}</h3><ul>${s.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
$('.track').insertAdjacentHTML('beforeend', services.map(([n, d, art]) => `<article class="svc tilt"><svg viewBox="0 0 120 120" aria-hidden="true">${art}</svg><h3>${n}</h3><p>${d}</p><a class="link" href="#contact" aria-label="Learn more about ${n}">Learn more</a></article>`).join(''));
$('#work').innerHTML = projects.map(p => `<article class="job"><div class="card tilt"><div><p class="type">${p.type}</p><h3>${p.name}</h3><p>${p.desc}</p><h4>Clients</h4><p class="names">${p.clients.join(', ')}</p></div><div><h4>Responsibilities</h4><ul class="does">${p.does.map(x => `<li>${esc(x)}</li>`).join('')}</ul><ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul></div></div></article>`).join('');

const words = (el, wrap) => {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => wrap ? `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>` : `<span>${esc(w)}</span>`).join(' ');
};
$$('.split').forEach(e => words(e, true));
words($('.scrub'), false);

const show = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); show.unobserve(e.target); }
}), { threshold: .2 });
$$('.split, .offer li, .grp, .does li, .path li, form').forEach(e => show.observe(e));
$$('.offer li, .does li').forEach(e => e.style.setProperty('--i', [...e.parentNode.children].indexOf(e)));

const menu = $('#menu'), nav = $('#nav');
const toggle = on => { nav.classList.toggle('show', on); menu.setAttribute('aria-expanded', on); };
menu.onclick = () => toggle(!nav.classList.contains('show'));
nav.onclick = e => { if (e.target.closest('a')) toggle(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('show')) { toggle(false); menu.focus(); } });

const shades = {
  home: ['#1d0a5c', '#5a1a96', '#c040b0', .7],
  about: ['#130a4c', '#3a22a0', '#8f74ff', .35],
  skills: ['#0d0a40', '#2b2c9c', '#8a6cff', .4],
  experience: ['#1f0a55', '#4d1f9e', '#b46cff', .4],
  services: ['#360a4e', '#861c86', '#ff6fc4', .4],
  projects: ['#1b0a50', '#55199a', '#d04bd0', .35],
  education: ['#3f0940', '#8c1f70', '#ff8fc8', .4],
  contact: ['#1d0a5c', '#5a1a96', '#ff6fc4', .6]
};
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const flat = s => [...rgb(s[0]), ...rgb(s[1]), ...rgb(s[2]), s[3]];
const names = Object.keys(shades);
const sections = names.map(n => $('#' + n));
const links = $$('#nav a');
let cur = flat(shades.home), active = -1;

const sky = $('#sky');
const gl = sky.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
let U = null;
if (gl) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;
uniform vec2 r,m;uniform float t,s,g;uniform vec3 a,b,c;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float v=0.,k=.5;for(int i=0;i<4;i++){v+=k*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;k*=.5;}return v;}
void main(){
vec2 u=gl_FragCoord.xy/r,p=u*vec2(r.x/r.y,1.)*1.7;p.y-=s*.5;
vec2 q=(u-m)*vec2(r.x/r.y,1.);float d=exp(-dot(q,q)*7.);
p+=q*d*.9;
vec2 w=vec2(f(p+t*.05),f(p+vec2(5.2,1.3)-t*.04));
float v=f(p+2.4*w+t*.03);
vec3 col=mix(a,b,smoothstep(.2,.75,v));
float band=smoothstep(.75,.0,u.y)*smoothstep(.38,.8,v+.18*w.x);
col=mix(col,c,clamp(band*g*.8,0.,.6));
col+=c*d*.10;
col+=(h(gl_FragCoord.xy+t)-.5)*.025;
gl_FragColor=vec4(col,1.);}`));
  gl.linkProgram(p);
  if (gl.getProgramParameter(p, gl.LINK_STATUS)) {
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(p, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries([...'rmtsgabc'].map(k => [k, gl.getUniformLocation(p, k)]));
  }
}
if (!U) sky.remove();

const mouse = { x: innerWidth / 2, y: innerHeight / 2, sx: .5, sy: .5, cx: 0, cy: 0 };
let wide = false, shift = 0;
const home = $('#home'), svc = $('#services'), track = $('.track'), scrub = $('.scrub'), paths = $$('.path');
const letters = $$('.name .l'), lit = $$('span', scrub), jobs = $$('.job'), belts = $$('.belt');
const resize = () => {
  wide = innerWidth > 980 && innerHeight > 620 && !calm;
  root.classList.toggle('wide', wide);
  shift = wide ? Math.max(0, track.scrollWidth - innerWidth) : 0;
  svc.style.height = wide ? innerHeight + shift + 'px' : '';
  if (!wide) { track.style.transform = ''; $$('.job .card').forEach(c => c.style.scale = ''); }
  if (U) { sky.width = Math.ceil(innerWidth * .45); sky.height = Math.ceil(innerHeight * .45); gl.viewport(0, 0, sky.width, sky.height); }
};
addEventListener('resize', resize);
document.fonts.ready.then(() => { resize(); if (calm) frame(0); });

const gone = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
const near = el => { const r = el.getBoundingClientRect(); return clamp((innerHeight * .85 - r.top) / (r.height + innerHeight * .35)); };

const globe = $('#globe');
const tags = groups.flatMap(([, s], g) => s.map(text => {
  const el = document.createElement('span');
  el.textContent = text; el.dataset.g = g; globe.append(el);
  return { el };
}));
tags.forEach((o, i) => {
  const y = 1 - 2 * (i + .5) / tags.length, k = Math.sqrt(1 - y * y), a = i * 2.39996;
  o.p = [Math.cos(a) * k, y, Math.sin(a) * k];
});
let ay = 0, ax = -.25, vy = .004, vx = 0, drag = null;
const spin = () => {
  if (!globe.offsetWidth) return;
  if (!drag && !calm) { vy += (.004 - vy) * .03; vx *= .95; ay += vy; ax = clamp(ax + vx, -1, 1); }
  const R = Math.min(globe.offsetWidth * .36, globe.offsetHeight * .46), W = globe.offsetWidth / 2, H = globe.offsetHeight / 2;
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
  tags.forEach(({ el, p }) => {
    const x = p[0] * cy + p[2] * sy, z0 = p[2] * cy - p[0] * sy;
    const y = p[1] * cx - z0 * sx, z = p[1] * sx + z0 * cx, k = (z + 1) / 2;
    el.style.transform = `translate(-50%,-50%) translate(${W + x * R}px,${H + y * R}px) scale(${.62 + k * .5})`;
    el.style.opacity = .22 + k * .78;
    el.style.zIndex = Math.round(k * 100);
  });
};
globe.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; globe.setPointerCapture(e.pointerId); });
globe.addEventListener('pointermove', e => {
  if (!drag) return;
  vy = (e.clientX - drag[0]) * .006; vx = -(e.clientY - drag[1]) * .005;
  ay += vy; ax = clamp(ax + vx, -1, 1); drag = [e.clientX, e.clientY];
  if (calm) spin();
});
['pointerup', 'pointercancel'].forEach(t => globe.addEventListener(t, () => { drag = null; }));
const pick = g => {
  tags.forEach(({ el }) => { el.classList.toggle('hit', el.dataset.g === g); el.classList.toggle('dim', g !== null && el.dataset.g !== g); });
};
$$('.grp').forEach(g => { g.addEventListener('pointerenter', () => pick(g.dataset.g)); g.addEventListener('pointerleave', () => pick(null)); });

let lastY = scrollY, speed = 0, roll = 0;
const seen = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
const frame = now => {
  const max = root.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  speed += (scrollY - lastY - speed) * .15; lastY = scrollY;

  let i = 0;
  sections.forEach((s, k) => { if (s.getBoundingClientRect().top < innerHeight * .55) i = k; });
  if (scrollY >= max - 4) i = names.length - 1;
  if (i !== active) {
    active = i;
    links.forEach((a, k) => { a.classList.toggle('now', k === i); k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  }
  const goal = flat(shades[names[i]]);
  cur = cur.map((v, k) => v + (goal[k] - v) * (calm ? 1 : EASE * .5));

  mouse.sx += (mouse.x / innerWidth - mouse.sx) * EASE;
  mouse.sy += (mouse.y / innerHeight - mouse.sy) * EASE;

  if (U) {
    gl.uniform2f(U.r, sky.width, sky.height);
    gl.uniform2f(U.m, mouse.sx, 1 - mouse.sy);
    gl.uniform1f(U.t, calm ? 10 : now / 1000 + 10);
    gl.uniform1f(U.s, calm ? 0 : scrollY / innerHeight);
    gl.uniform3f(U.a, ...cur.slice(0, 3)); gl.uniform3f(U.b, ...cur.slice(3, 6)); gl.uniform3f(U.c, ...cur.slice(6, 9));
    gl.uniform1f(U.g, cur[9]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  if (!calm) {
    if (seen(home)) {
      const p = wide ? gone(home) : 0;
      home.style.setProperty('--p', p.toFixed(4));
      home.style.setProperty('--mx', (mouse.sx - .5).toFixed(4));
      home.style.setProperty('--my', (mouse.sy - .5).toFixed(4));
      const boxes = mouseOK ? letters.map(l => [l.offsetLeft + l.offsetWidth / 2, l.offsetTop + l.offsetHeight / 2]) : [];
      const box = $('.copy').getBoundingClientRect();
      letters.forEach((l, k) => {
        let lift = 0;
        if (mouseOK && p < .1) {
          const dx = mouse.x - box.left - boxes[k][0], dy = mouse.y - box.top - boxes[k][1];
          lift = Math.exp(-(dx * dx + dy * dy) / 9000);
        }
        l.lift = (l.lift || 0) + (lift - (l.lift || 0)) * .14;
        l.style.transform = `translateY(${-l.lift * 10 - p * 18 * (k % 10 + 1)}px)`;
        l.style.color = l.lift > .02 ? `color-mix(in srgb, #ffa6e2 ${Math.round(l.lift * 100)}%, #f7f1ff)` : '';
      });
    }
    roll += .7 + Math.min(40, Math.abs(speed)) * .5;
    belts.forEach(b => {
      if (!seen(b)) return;
      const w = b.firstChild.offsetWidth, x = roll % w;
      b.style.transform = `translateX(${b.dataset.dir < 0 ? -x : x - w}px) skewX(${clamp(speed * -.25, -14, 14)}deg)`;
    });
    if (wide) {
      track.style.transform = `translateX(${-gone(svc) * shift}px)`;
      jobs.forEach((j, k) => {
        const next = jobs[k + 1];
        if (next) $('.card', j).style.scale = 1 - .08 * clamp(1 - (next.getBoundingClientRect().top - 90) / innerHeight);
      });
    }
    const q = near(scrub) * 1.25 * lit.length;
    lit.forEach((w, k) => { w.style.opacity = .3 + .7 * clamp(q - k); });
    paths.forEach(p => p.style.setProperty('--p', clamp(near(p) * 1.2).toFixed(3)));
    if (seen(globe)) spin();
    mouse.cx += (mouse.x - mouse.cx) * .2; mouse.cy += (mouse.y - mouse.cy) * .2;
    cursor.style.transform = `translate(${mouse.cx}px,${mouse.cy}px)`;
    requestAnimationFrame(frame);
  } else { spin(); }
};
const cursor = $('#cursor');
if (calm) { paths.forEach(p => p.style.setProperty('--p', 1)); addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true }); addEventListener('resize', () => requestAnimationFrame(frame)); }

if (mouseOK && !calm) {
  addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    cursor.classList.add('on');
    cursor.classList.toggle('big', !!e.target.closest('a, button, #globe'));
  }, { passive: true });
  root.addEventListener('pointerleave', () => cursor.classList.remove('on'));
  $$('.btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .35}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
  $$('.tilt').forEach(t => {
    const k = t.classList.contains('svc') ? 12 : 4;
    t.addEventListener('pointermove', e => {
      const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.style.transform = `perspective(1100px) rotateX(${(.5 - y) * k}deg) rotateY(${(x - .5) * k}deg)`;
      t.style.setProperty('--x', x * 100 + '%'); t.style.setProperty('--y', y * 100 + '%');
    });
    t.addEventListener('pointerleave', () => { t.style.transform = ''; });
  });
}
resize();
requestAnimationFrame(frame);

$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('madheshkubendran27@gmail.com'); b.textContent = 'Copied'; }
  catch { b.textContent = 'Copy failed'; }
  setTimeout(() => { b.textContent = 'Copy'; }, 1800);
};

$('#form').onsubmit = async e => {
  e.preventDefault();
  const f = e.currentTarget, b = $('#send'), st = $('#status');
  const v = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, x.trim()]));
  b.disabled = true; b.textContent = 'Sending...'; st.textContent = '';
  try {
    const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lib_version: '4.4.1', user_id: 'mCW8-Y-7ezNZxasO2', service_id: 'service_gto4m0f', template_id: 'template_14di4so', template_params: { ...v, reply_to: v.from_email } })
    });
    if (!r.ok) throw new Error(await r.text());
    st.textContent = 'Message sent. Thank you!';
    f.reset();
  } catch {
    st.textContent = 'Message could not be sent. Please email madheshkubendran27@gmail.com instead.';
  }
  b.disabled = false; b.textContent = 'Send Message';
};
}
