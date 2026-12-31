/* Motor común de las lecciones: explicación -> quiz -> (¿qué no entendiste?) -> práctica -> reto.
   Cada lección vive en js/lecciones/ y extiende esta clase. */
(function () {
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const revuelve = l => l.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const SALIR = { salir: 1 }, REINICIAR = { reiniciar: 1 };

  class Leccion {
    /* Cada lección define: static datos = { id, personaje, fondo(), etapas, casi, geo } */
    constructor(raiz, alSalir) {
      this.r = raiz; this.alSalir = alSalir; this.pend = new Set(); this.lado = 'i'; this.repasar = []; const D = this.D = this.constructor.datos;
      raiz.innerHTML = `
        <div class="fondo">${D.fondo()}</div>
        <header class="barra-lec">
          <button class="redondo" id="lec-salir" aria-label="Salir de la lección">${icono('casa')}</button>
          <ol class="camino" aria-label="Avance de la lección">${D.etapas.map(x => `<li><span>${x}</span></li>`).join('')}</ol>
          <button class="redondo" id="lec-voz" aria-label="Voz">${icono(Voz.activa ? 'voz' : 'mudo')}</button>
        </header>
        <section class="tablero" aria-live="off"></section>
        <div class="maestro"><div class="maestro-in">${Personajes[D.personaje]()}</div></div>
        <footer class="dialogo"><p id="lec-texto" aria-live="polite"></p>
          <button class="redondo" id="lec-repite" aria-label="Repetir">${icono('repite')}</button>
          <button class="redondo sig" id="lec-sigue" aria-label="Seguir">${icono('sigue')}</button></footer>`;
      this.t = raiz.querySelector('.tablero'); this.m = raiz.querySelector('.maestro'); this.leo = raiz.querySelector('.maestro .pj');
      this.texto = raiz.querySelector('#lec-texto');
      raiz.querySelector('#lec-salir').onclick = () => { this.cortar(SALIR); alSalir(); };
      raiz.querySelector('#lec-voz').onclick = ev => { ev.currentTarget.innerHTML = icono(Voz.alternar() ? 'voz' : 'mudo'); };
      raiz.querySelector('#lec-sigue').onclick = () => { this.prisa && this.prisa(); };
      raiz.querySelector('#lec-repite').onclick = () => { if (this.explicando) this.cortar(REINICIAR); else if (this.ultimo) this.di(this.ultimo).catch(() => {}); };
    }
    /* --- control del tiempo --- */
    w(prom) { return new Promise((res, rej) => { if (this.fin) return rej(SALIR); this.pend.add(rej); prom.then(v => { this.pend.delete(rej); res(v); }); }); }
    cortar(por) { if (por === SALIR) this.fin = true; const l = [...this.pend]; this.pend.clear(); Voz.callar(); l.forEach(f => f(por)); }
    pausa(ms) { return this.w(new Promise(res => { const t = setTimeout(res, ms); this.prisa = () => { clearTimeout(t); res(); }; })); }
    async di(texto, vel = this.vel || 1, escrito = null) {
      /* 'escrito' muestra otro texto cuando sí hay voz, para no dar la respuesta por escrito */
      if (escrito === null && this.escritos && this.escritos[0] === texto) escrito = this.escritos[1];
      if (escrito) this.escritos = [texto, escrito];
      this.ultimo = texto; this.texto.textContent = escrito && Voz.activa && Voz.disponible ? escrito : texto; this.m.classList.add('habla');
      this.prisa = () => Voz.callar();
      try { await this.w(Voz.hablar(texto, vel)); } finally { this.m.classList.remove('habla'); }
    }
    /* --- el maestro --- */
    pose(v = {}) { const s = this.leo.style; for (const k of ['bi', 'bd', 'ai', 'ad', 'cab', 'cej']) v[k] ? s.setProperty('--' + k, v[k]) : s.removeProperty('--' + k); this.leo.classList.remove('apunta-i', 'apunta-d'); }
    explica() { this.pose({ bi: '34deg', ai: '-118deg', bd: '-30deg', ad: '104deg', cab: '3deg' }); this.mira(0, 0); }
    piensa() { this.pose({ bd: '-24deg', ad: '146deg', cab: '-6deg', cej: '-4px' }); }
    festeja() { this.pose({ bi: '150deg', ai: '14deg', bd: '-150deg', ad: '-14deg', cej: '-6px' }); this.m.classList.add('salta'); setTimeout(() => this.m.classList.remove('salta'), 1300); }
    mira(x, y) { this.leo.style.setProperty('--mx', x + 'px'); this.leo.style.setProperty('--my', y + 'px'); }
    apunta(el) {
      if (!el) return; const b = el.getBoundingClientRect(), l = this.leo.getBoundingClientRect(), G = this.D.geo, e = l.height / G.alto;
      const X = b.left + b.width / 2, Y = b.top + b.height / 2, d = X > l.left + (G.i + G.d) / 2 * e, sx = l.left + (d ? G.d : G.i) * e, sy = l.top + G.y * e;
      let a = Math.atan2(-(X - sx), Y - sy) * 180 / Math.PI;
      this.pose(d ? { bd: a + 'deg', ad: '0deg', bi: '16deg', ai: '-70deg', cab: '3deg' } : { bi: a + 'deg', ai: '0deg', bd: '-16deg', ad: '70deg', cab: '-3deg' });
      this.leo.classList.add(d ? 'apunta-d' : 'apunta-i'); this.mira(d ? 4 : -4, Y < sy ? -3 : 2);
    }
    async camina(lado) {
      if (lado === this.lado) return; this.lado = lado; this.pose(); this.mira(lado === 'd' ? 4 : -4, 0);
      this.m.classList.add('camina'); this.m.dataset.lado = lado;
      try { await this.pausa(1250); } finally { this.m.classList.remove('camina'); } this.mira(0, 0);
    }
    etapa(n) { this.r.querySelectorAll('.camino li').forEach((li, i) => { li.className = i < n ? 'hecho' : i === n ? 'aqui' : ''; }); }

    $(s) { return this.t.querySelector(s); }
    /* --- quiz --- q = { r, pregunta, bien, dibuja(), ops: [[clave, html]] o números } */
    opcionesNumero(q) {
      const mal = revuelve([q.r - 1, q.r + 1, q.r + 2, q.r - 2, q.a].filter((v, i, l) => v > 0 && v !== q.r && l.indexOf(v) === i)).slice(0, 3);
      return [q.r, ...mal].sort((x, y) => x - y).map(n => [n, `<b>${n}</b><span class="puntos">${'<i></i>'.repeat(n)}</span>`]);
    }
    async quiz(q) {
      this.explicando = false; q.dibuja();
      const ops = q.ops || this.opcionesNumero(q);
      this.t.insertAdjacentHTML('beforeend', `<div class="opciones">${ops.map(([k, html]) => `<button class="op" data-n="${k}">${html}</button>`).join('')}</div>`);
      this.piensa();
      const elige = this.w(new Promise(res => this.t.querySelectorAll('.op').forEach(b => { b.onclick = () => { this.t.querySelectorAll('.op').forEach(x => { x.disabled = true; }); res(b); }; })));
      this.di(q.pregunta, undefined, q.escrito || null).catch(() => {});
      const b = await elige, ok = b.dataset.n === String(q.r); Voz.callar();
      b.classList.add(ok ? 'si' : 'no');
      if (ok) { Voz.bien(); this.festeja(); await this.di(q.bien); this.explica(); } else { Voz.casi(); this.pose({ bi: '20deg', ai: '-60deg', cej: '-3px' }); await this.di(this.D.casi); }
      return ok;
    }
    async queFallo() {
      this.explicando = false; this.piensa();
      this.t.innerHTML = `<div class="porque"><h2>¿Qué no entendiste?</h2><div>${[['palabra', 'No entendí una palabra'], ['rapido', 'Fue muy rápido'], ['como', 'No sé cómo se hace'], ['toque', 'Me equivoqué al tocar']].map(([k, x]) => `<button data-k="${k}">${icono(k)}<span>${x}</span></button>`).join('')}</div></div>`;
      const el = this.w(new Promise(res => this.t.querySelectorAll('.porque button').forEach(b => { b.onclick = () => { this.t.querySelectorAll('.porque button').forEach(x => { x.disabled = true; x.classList.toggle('elegido', x === b); }); res(b.dataset.k); }; })));
      this.di('¿Qué no entendiste? ¿Una palabra? ¿Fue muy rápido? ¿No sabes cómo se hace? ¿O te equivocaste al tocar?').catch(() => {});
      const k = await el; Voz.callar(); return k;
    }
    /* Una parte: explica, pregunta y, si hace falta, explica de otra manera */
    async parte(p) {
      let modo = 'normal', fallos = 0;
      for (;;) {
        if (modo !== 'toque') {
          for (;;) { try { this.explicando = true; this.vel = modo === 'rapido' ? .8 : 1; await p.explica(modo); break; } catch (e) { if (e !== REINICIAR) throw e; } finally { this.vel = 1; } }
        } else await this.di('¡No pasa nada! Va otra pregunta.');
        const q = p.pregunta(); if (await this.quiz(q)) return;
        if (++fallos >= 2) {
this.repasar.push(p.id); await this.juntos(q); return;
        }
        modo = await this.queFallo(); if (modo === 'toque') fallos--;
        if (modo === 'toque') { this.toques = (this.toques || 0) + 1; if (this.toques > 2) { modo = 'como'; } }
      }
    }

    /* Pieza que se puede arrastrar o tocar */
    arrastrable(x, toca, suelta) {
      let ini = null, arr = false, ult = 0;
      const fin = () => { ini = null; x.style.transform = ''; x.classList.remove('arrastra'); };
      x.onpointerdown = ev => { ini = [ev.clientX, ev.clientY]; arr = false; x.setPointerCapture(ev.pointerId); };
      x.onpointermove = ev => { if (!ini) return; const dx = ev.clientX - ini[0], dy = ev.clientY - ini[1]; if (Math.hypot(dx, dy) > 8) arr = true; if (arr) { x.style.transform = `translate(${dx}px,${dy}px) scale(1.15)`; x.classList.add('arrastra'); } };
      x.onpointerup = ev => { if (!ini) return; fin(); if (arr) { ult = Date.now(); suelta(ev.clientX, ev.clientY); } };
      x.onpointercancel = fin;
      x.onclick = () => { if (Date.now() - ult > 300) toca(); };
    }
    async elegir(titulo, voz, si, no) {
      this.t.innerHTML = `<div class="porque"><h2>${titulo}</h2><div class="dos"><button class="grande" data-k="1">${si}</button><button class="grande claro" data-k="">${no}</button></div></div>`;
      const el = this.w(new Promise(res => this.t.querySelectorAll('button').forEach(b => { b.onclick = () => res(!!b.dataset.k); })));
      this.di(voz).catch(() => {}); const v = await el; Voz.callar(); return v;
    }
    papelitos() { return `<div class="papelitos">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${azar(0, 100)}%;--d:${(i % 9) * .22}s;--c:${['#e0417f', '#f6b03c', '#2bb3ad', '#8fd3e8'][i % 4]}"></i>`).join('')}</div>`; }
    /* Recorrido completo. La lección aporta: entrada(), partes(), practica(n), reto(), premio(gano) y D.invita */
    async correr() {
      try {
        this.etapa(0); this.explica(); await this.entrada();
        const P = this.partes();
        for (let i = 0; i < 3; i++) { this.etapa(i); await this.parte(P[i]); }
        this.etapa(3); for (let i = 0; i < 2; i++) await this.practica(i);
        Avance.guardar(this.D.id, { hecha: true, repasar: this.repasar });
        this.etapa(4); let gano = false;
        if (await this.elegir('¿Quieres un reto?', this.D.invita, '¡Sí, un reto!', 'Hoy no')) { gano = await this.reto(); if (gano) Avance.guardar(this.D.id, { reto: true }); }
        this.etapa(5); Voz.fiesta(); this.festeja();
        const f = this.premio(gano);
        this.t.innerHTML = `<div class="portada final">${this.papelitos()}${f.dibujo}<h2>${f.titulo}</h2><div class="dos"><button class="grande" id="fin-otra">Otra vez</button><button class="grande claro" id="fin-sal">Terminar</button></div></div>`;
        const el = this.w(new Promise(res => { this.$('#fin-otra').onclick = () => res(true); this.$('#fin-sal').onclick = () => res(false); }));
        this.di(f.voz).catch(() => {});
        const otra = await el; Voz.callar(); this.repasar = []; if (otra) return this.correr(); this.fin = true; this.alSalir();
      } catch (e) { if (e !== SALIR && e !== REINICIAR) throw e; }
    }
    cerrar() { this.cortar(SALIR); }
  }
  window.Leccion = Leccion; window.Lecciones = {};
  window.Util = { NUM, azar, revuelve, cap };
})();
