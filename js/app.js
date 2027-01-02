/* Menús y navegación. Vistas: #inicio, #primero, una por materia (#matematicas, #espanol) y una por lección (#sumar, #vocales), más #quiz y #quiz-esp */
(function () {
  const app = document.getElementById('app'); let lec = null, ultimoPuntero = 'mouse';
  const I = {
    casa: '<path d="M4 12 12 4l8 8M6 10.500V20h12v-9.500"/>', atras: '<path d="M14.500 5 8 12l6.500 7"/>', sigue: '<path d="M6 5l7 7-7 7M13 5l7 7-7 7"/>',
    voz: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500ZM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', mudo: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500ZM16 9.500l5 5m0-5-5 5"/>',
    repite: '<path d="M19 12a7 7 0 1 1-2.200-5.100M19 3.500V8h-4.500"/>', palabra: '<path d="M4 5h16v11h-8l-4 4v-4H4ZM10 8.500q2-1.500 3.500 0t-1.500 3M12 13.500v.1"/>',
    rapido: '<path d="M13 3 5 13.500h6L10 21l8-10.500h-6Z"/>', como: '<path d="M12 8.500a3.500 3.500 0 1 0 .01 0M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>',
    toque: '<path d="M9 12V5.500a1.500 1.500 0 0 1 3 0V11l5 1q2 .5 1.700 2.500L18 20h-7l-4.500-5q0-2 2.500-.500M5.500 8a5 5 0 0 1 0-5M15.500 8a5 5 0 0 0 0-5"/>'
  };
  window.icono = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
  const ir = v => { location.hash = v; };
  const M = window.MATERIAS;

  function figura(m) { return `<button class="figura ${m.id}" data-m="${m.id}" aria-label="${m.quien}, ${m.n}">${Personajes[m.id]()}</button>`; }
  let cierraGlobo;
  function saluda(el, m) {
    app.querySelectorAll('.salta,.habla').forEach(x => x.classList.remove('salta', 'habla'));
    void el.offsetWidth; el.classList.add('salta', 'habla'); setTimeout(() => el.classList.remove('salta'), 1250);
    const g = app.querySelector('.globo'); g.innerHTML = `<b>${m.quien}</b>${m.hola}`; g.classList.add('ver');
    const mio = cierraGlobo = {};
    Voz.hablar(m.hola).then(() => { el.classList.remove('habla'); setTimeout(() => { if (cierraGlobo === mio) g.classList.remove('ver'); }, 900); });
  }
  const botonVoz = () => `<button class="redondo" id="voz" aria-label="Voz">${icono(Voz.activa ? 'voz' : 'mudo')}</button>`;
  const ponVoz = () => { app.querySelector('#voz').onclick = e => { e.currentTarget.innerHTML = icono(Voz.alternar() ? 'voz' : 'mudo'); }; };

  function inicio() {
    app.className = 'v-inicio';
    app.innerHTML = `<div class="fondo">${Escenarios.mural()}</div>
      <header><h1>¿Qué descubrimos hoy?</h1>${botonVoz()}</header>
      <nav class="anios" aria-label="Años escolares">${ANIOS.map(([n, nom, col], i) => `<button class="anio" data-i="${i}" style="--c:${col}" aria-expanded="false"><b>${n}</b><span>${nom}</span>${i ? '<em>Muy pronto</em>' : '<em class="ya">¡Entra!</em>'}</button>`).join('')}</nav>
      <div class="tira" aria-live="polite"></div>
      <div class="globo" role="status"></div>
      <div class="elenco">${M.map(figura).join('')}</div>`;
    const tira = app.querySelector('.tira'); let abierto = -1;
    const abre = i => {
      if (i === abierto) return; abierto = i;
      app.querySelectorAll('.anio').forEach((b, k) => { b.classList.toggle('abierto', k === i); b.setAttribute('aria-expanded', k === i); });
      tira.style.setProperty('--c', ANIOS[i][2]);
      tira.innerHTML = `<div class="papel">${M.map(m => `<button data-m="${m.id}" ${i ? 'disabled' : ''} style="--c:${m.color}">${m.n}</button>`).join('')}</div>`;
      tira.querySelectorAll('button').forEach(b => {
        const f = app.querySelector(`.figura.${b.dataset.m}`);
        b.onpointerenter = () => f.classList.add('asoma'); b.onpointerleave = () => f.classList.remove('asoma');
        b.onclick = () => { const m = M.find(x => x.id === b.dataset.m); m.ruta ? ir(m.ruta) : saluda(f, m); };
      });
    };
    app.querySelectorAll('.anio').forEach((b, i) => {
      b.onpointerdown = e => { ultimoPuntero = e.pointerType; b.dataset.antes = abierto === i ? '1' : ''; };
      b.onpointerenter = e => { if (e.pointerType === 'mouse') abre(i); };
      b.onfocus = () => { if (b.matches(':focus-visible')) abre(i); };
      b.onclick = e => {
        const tactil = e.detail && ultimoPuntero !== 'mouse';
        if (tactil && !b.dataset.antes) return abre(i);
        abre(i); if (!i) ir('primero'); else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); }
      };
    });
    app.querySelectorAll('.figura').forEach(f => { f.onclick = () => saluda(f, M.find(m => m.id === f.dataset.m)); });
    ponVoz();
  }

  function primero() {
    app.className = 'v-anio'; const hechas = Avance.leer();
    app.innerHTML = `<header><button class="redondo" id="atras" aria-label="Volver al inicio">${icono('atras')}</button><h1>Primer año</h1><button class="a-quiz">Quiz por materia</button>${botonVoz()}</header>
      <div class="materias">${M.map(m => { const n = Object.keys(hechas).filter(k => k.startsWith(m.id + '-') && hechas[k].hecha).length;
        return `<button class="materia ${m.id} ${m.ruta ? 'lista' : ''}" data-m="${m.id}" style="--c:${m.color}"><span class="escena">${Escenarios.miniatura(m.id)}<span class="quien">${Personajes[m.id]()}</span></span><strong>${m.n}</strong><small>${m.lecciones ? (n ? `${n} de ${m.lecciones.length} lecciones` : '¡Empieza aquí!') : 'Muy pronto'}</small></button>`; }).join('')}</div><div class="globo" role="status"></div>`;
    app.querySelector('#atras').onclick = () => ir('inicio'); app.querySelector('.a-quiz').onclick = () => ir('quiz');
    app.querySelectorAll('.materia').forEach(b => { b.onclick = () => { const m = M.find(x => x.id === b.dataset.m); m.ruta ? ir(m.ruta) : saluda(b, m); }; });
    ponVoz();
  }

  /* Un quiz de 10 preguntas por materia, con las lecciones ya terminadas */
  const terminadas = m => { const a = Avance.leer(); return (m.lecciones || []).filter(l => l[0] && (a[m.id + '-' + l[0]] || {}).hecha).length; };
  function abreQuiz(el, m) { if (terminadas(m)) ir('quiz-' + m.id); else saluda(el, { ...m, hola: m.ruta ? 'Primero termina una lección conmigo. ¡Después jugamos al quiz!' : 'Mi quiz todavía se está preparando. ¡Vuelve pronto!' }); }
  function quizzes() {
    app.className = 'v-anio v-quiz'; const a = Avance.leer();
    app.innerHTML = `<header><button class="redondo" id="atras" aria-label="Volver a primer año">${icono('atras')}</button><h1>Quiz de primer año</h1>${botonVoz()}</header>
      <div class="materias">${M.map(m => { const n = terminadas(m), z = a['quiz-' + m.id];
        return `<button class="materia ${m.id} ${n ? 'lista' : ''}" data-m="${m.id}" style="--c:${m.color}"><span class="escena">${Escenarios.miniatura(m.id)}<span class="quien">${Personajes[m.id]()}</span></span><strong>${m.n}</strong><small>${n ? (z ? (z.aciertos === 10 ? '¡Dominado! Juega otra vez' : 'Juega otra vez') : '10 preguntas') : m.ruta ? 'Termina una lección' : 'Muy pronto'}</small></button>`; }).join('')}</div><div class="globo" role="status"></div>`;
    app.querySelector('#atras').onclick = () => ir('primero');
    app.querySelectorAll('.materia').forEach(b => { b.onclick = () => abreQuiz(b, M.find(x => x.id === b.dataset.m)); });
    ponVoz();
  }

  const FONDO = { mat: () => Escenarios.taller(), esp: () => Escenarios.imprenta() };
  function materia(m) {
    app.className = 'v-materia m-' + m.id; const av = Avance.leer();
    const sello = a => a.hecha ? `<em>${a.repasar && a.repasar.length ? 'Terminada · para repasar' : a.reto ? 'Terminada · reto ganado' : '¡Terminada!'}</em>` : '<em class="ya">Empezar</em>';
    app.innerHTML = `<div class="fondo">${FONDO[m.id]()}</div>
      <header><button class="redondo" id="atras" aria-label="Volver a las materias">${icono('atras')}</button><h1>${m.n}</h1><button class="a-quiz">Quiz</button>${botonVoz()}</header>
      <div class="lecciones">${m.lecciones.map(([id, n]) => `<button class="plano" ${id ? `data-l="${id}"` : 'disabled'}><strong>${n}</strong>${id ? sello(av[m.id + '-' + id] || {}) : '<em>Muy pronto</em>'}</button>`).join('')}</div>
      <div class="globo" role="status"></div><button class="figura ${m.id}" aria-label="${m.quien}">${Personajes[m.id]()}</button>`;
    app.querySelector('#atras').onclick = () => ir('primero'); app.querySelector('.a-quiz').onclick = () => abreQuiz(app.querySelector('.figura'), m);
    app.querySelectorAll('[data-l]').forEach(b => { b.onclick = () => ir(b.dataset.l); });
    app.querySelector('.figura').onclick = e => saluda(e.currentTarget, m);
    ponVoz();
  }
  function leccion(id) {
    const m = M.find(x => x.lecciones && x.lecciones.some(l => l[0] === id));
    app.className = 'v-leccion m-' + m.id; lec = new Lecciones[id](app, () => ir(m.ruta)); lec.correr();
  }

  function ruta() {
    if (lec) { lec.cerrar(); lec = null; } cierraGlobo = null; Voz.callar();
    const v = location.hash.slice(1), m = M.find(x => x.ruta === v);
    const z = M.find(x => 'quiz-' + x.id === v);
    if (v === 'primero') primero(); else if (v === 'quiz' || (z && !terminadas(z))) quizzes(); else if (z) { app.className = 'v-leccion m-' + z.id; lec = quizDe(z, app, () => ir('quiz')); lec.correr(); } else if (m) materia(m); else if (Object.hasOwn(Lecciones, v)) leccion(v); else inicio();
    scrollTo(0, 0);
  }
  addEventListener('hashchange', ruta);
  /* Los personajes siguen el cursor con la mirada */
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || app.classList.contains('v-leccion')) return;
    app.querySelectorAll('.pj').forEach(s => { const b = s.getBoundingClientRect(), dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height * .35, d = Math.hypot(dx, dy) || 1; s.style.setProperty('--mx', dx / d * 4 + 'px'); s.style.setProperty('--my', dy / d * 4 + 'px'); });
  }, { passive: true });
  ruta();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
