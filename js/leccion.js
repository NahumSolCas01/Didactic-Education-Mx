/* Motor común de las lecciones: ¿te acuerdas? -> explicación -> quiz -> (¿qué no entendiste?) -> práctica -> ¿qué aprendí? -> reto.
   Cada lección vive en js/lecciones/ y extiende esta clase. */
(function () {
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const revuelve = l => l.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const hoy = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
  /* Quita el festejo inicial («¡Muy bien!») para usar la misma frase como explicación */
  const sinFiesta = s => s.replace(/^¡[^!]*!\s*/, '') || s;
  const SALIR = { salir: 1 }, REINICIAR = { reiniciar: 1 };

  class Leccion {
    /* Cada lección define: static datos = { id, personaje, fondo(), etapas, casi, geo } */
    constructor(raiz, alSalir) {
      this.usadas = new Set(); this.r = raiz; this.alSalir = alSalir; this.pend = new Set(); this.lado = 'i'; this.repasar = []; const D = this.D = this.constructor.datos;
      const etapas = D.corrida ? D.etapas : [...D.etapas.slice(0, 4), '¿Qué aprendí?', ...D.etapas.slice(4)];
      raiz.innerHTML = `
        <div class="fondo">${D.fondo()}</div>
        <header class="barra-lec">
          <button class="redondo" id="lec-salir" aria-label="Salir de la lección">${icono('casa')}</button>
          <ol class="camino" aria-label="Avance de la lección">${etapas.map(x => `<li><span>${x}</span></li>`).join('')}</ol>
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
      raiz.querySelector('#lec-repite').onclick = () => { if (this.explicando) this.cortar(REINICIAR); else if (this.lee) this.lee(); else if (this.ultimo) this.di(this.ultimo).catch(() => {}); };
    }
    /* --- control del tiempo --- */
    w(prom) { return new Promise((res, rej) => { if (this.fin) return rej(SALIR); this.pend.add(rej); prom.then(v => { this.pend.delete(rej); res(v); }); }); }
    cortar(por) { if (por === SALIR) this.fin = true; const l = [...this.pend]; this.pend.clear(); Voz.callar(); l.forEach(f => f(por)); }
    pausa(ms) { return this.w(new Promise(res => { const t = setTimeout(res, ms); this.prisa = () => { clearTimeout(t); res(); }; })); }
    async di(texto, vel = this.vel || 1, escrito = null) {
      /* 'escrito' muestra otro texto cuando sí hay voz, para no dar la respuesta por escrito */
      if (escrito === null && this.escritos && this.escritos[0] === texto) escrito = this.escritos[1];
      if (escrito) this.escritos = [texto, escrito];
      this.ultimo = texto; this.texto.textContent = escrito && (this.secreto || (Voz.activa && Voz.disponible)) ? escrito : texto; this.m.classList.add('habla');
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
    /* Muestra la pregunta y espera la respuesta. 'q.leer' lee en voz alta cada opción. 'fuera' quita opciones (pista). */
    async responde(q, antes = '', fuera = []) {
      this.explicando = false; q.dibuja();
      const ops = (q.ops || this.opcionesNumero(q));
      this.t.insertAdjacentHTML('beforeend', `<div class="opciones ${q.clase || ''}">${ops.map(([k, html]) => `<button class="op" data-n="${k}" ${fuera.includes(String(k)) ? 'disabled' : ''}>${html}</button>`).join('')}</div>`);
      this.piensa(); const bs = [...this.t.querySelectorAll('.op')]; let listo = false, vuelta = 0;
      const elige = this.w(new Promise(res => bs.forEach(b => { b.onclick = () => { listo = true; bs.forEach(x => { x.disabled = true; x.classList.remove('lee'); }); res(b); }; })));
      const lee = async () => {
        const mia = ++vuelta, sigue = () => !listo && mia === vuelta; bs.forEach(x => x.classList.remove('lee'));
        try {
          await this.di(antes + q.pregunta, undefined, q.escrito || null); if (!q.leer) return;
          for (const [i, x] of q.leer.entries()) { if (!sigue()) return; if (bs[i].disabled) continue; bs[i].classList.add('lee'); await this.di(x); bs[i].classList.remove('lee'); if (sigue()) await this.pausa(180); }
          if (sigue()) this.texto.textContent = q.escrito && Voz.disponible ? q.escrito : q.pregunta;
        } catch (e) { /* la lección se cerró */ }
      };
      this.lee = lee; lee();
      try { const b = await elige; Voz.callar(); return b; } finally { this.lee = null; listo = true; }
    }
    async quiz(q) {
      const b = await this.responde(q), ok = b.dataset.n === String(q.r);
      b.classList.add(ok ? 'si' : 'no');
      if (ok) { Voz.bien(); this.festeja(); await this.di(q.bien); this.explica(); } else { Voz.casi(); this.pose({ bi: '20deg', ai: '-60deg', cej: '-3px' }); await this.di(this.D.casi); }
      return ok;
    }
    /* Enseña la respuesta correcta de una pregunta */
    async aclara(q, antes = '') {
      this.explicando = false; q.dibuja(); const ops = q.ops || this.opcionesNumero(q);
      this.t.insertAdjacentHTML('beforeend', `<div class="opciones ${q.clase || ''}">${ops.map(([k, html]) => `<button class="op ${String(k) === String(q.r) ? 'si' : 'apagada'}" disabled>${html}</button>`).join('')}</div>`);
      this.apunta(this.$('.op.si')); await this.di(antes + sinFiesta(q.bien)); await this.pausa(500);
    }
    async juntos(q) { this.explica(); await this.aclara(q, 'La vemos juntos. '); await this.di('Otro día la repasamos.'); }

    /* --- repaso de otros días --- */
    /* Usa las preguntas de otra lección sobre este mismo tablero */
    prestada(C) { const o = Object.create(C.prototype); return Object.assign(o, this, { D: C.datos, usadas: new Set() }); }
    hechas(mat) {
      const av = Avance.leer();
      return Object.values(Lecciones).filter(C => C.datos.id.startsWith(mat + '-') && (av[C.datos.id] || {}).hecha).map(C => ({ C, id: C.datos.id, a: av[C.datos.id] }));
    }
    /* Arma n preguntas de varias lecciones; primero las partes que costaron trabajo */
    surtido(lista, n) {
      const mazos = revuelve(lista).map(({ C, id, a }) => {
        const P = this.prestada(C).partes(), malas = a.repasar || [];
        return { id, P: [...revuelve(P.filter(p => malas.includes(p.id))), ...revuelve(P.filter(p => !malas.includes(p.id)))], i: 0 };
      }).sort((x, y) => (lista.find(l => l.id === y.id).a.repasar || []).length - (lista.find(l => l.id === x.id).a.repasar || []).length);
      const r = []; for (let k = 0; r.length < n && mazos.length; k++) { const m = mazos[k % mazos.length], p = m.P[m.i++ % m.P.length]; r.push({ id: m.id, parte: p.id, q: p.pregunta() }); }
      return r;
    }
    /* Anota si una parte ya quedó o si hay que repasarla */
    anota(id, parte, ok) { const r = new Set((Avance.leer()[id] || {}).repasar || []); ok ? r.delete(parte) : r.add(parte); Avance.guardar(id, { repasar: [...r] }); }
    async recuerda() {
      const l = this.hechas(this.D.personaje).filter(x => x.a.dia !== hoy()); if (!l.length) return;
      this.explica(); this.t.innerHTML = '<div class="portada"><h2>¿Te acuerdas?</h2><p class="nota">Dos preguntas de otro día</p></div>';
      await this.di('Antes de empezar, dos preguntas de otro día. A ver qué tanto te acuerdas.');
      for (const { id, parte, q } of this.surtido(l, 2)) {
        let b = await this.responde(q), ok = b.dataset.n === String(q.r); const primera = ok;
        if (!ok) {
          b.classList.add('no'); Voz.casi(); await this.di('Casi. Te doy una pista: quito dos respuestas que no son.');
          const fijas = [...this.t.querySelectorAll('.op')].map(x => [x.dataset.n, x.innerHTML]), otra = fijas.map(x => x[0]).find(k => k !== String(q.r) && k !== b.dataset.n);
          b = await this.responde({ ...q, ops: fijas }, '', [b.dataset.n, otra]); ok = b.dataset.n === String(q.r);
        }
        this.anota(id, parte, primera);
        if (ok) { b.classList.add('si'); Voz.bien(); this.festeja(); await this.di('¡Lo recordaste!'); } else await this.aclara(q);
      }
      this.explica(); await this.di('¡Bien! Ahora sí, lo nuevo.');
    }

    /* --- ¿qué aprendí? --- preguntas seguidas, sin ayuda; lo que falló se aclara al final */
    async examinar(lista, paso = () => {}) {
      const mal = []; let n = 0;
      for (const x of lista) { paso(n++); const b = await this.responde(x.q); x.ok = b.dataset.n === String(x.q.r); b.classList.add('marcada'); Voz.toc(3); if (!x.ok) mal.push(x); await this.pausa(380); }
      return mal;
    }
    async veredicto(mal, total) {
      const nivel = !mal.length ? 2 : mal.length <= total * .4 ? 1 : 0;
      const [h, v] = [['Vamos a repasarlo', 'Gracias por intentarlo. Esto lo vamos a repasar, y cada vez saldrá mejor.'], ['¡Vas muy bien!', '¡Vas muy bien! Solo hay algo que vale la pena volver a mirar.'], ['¡Ya lo dominas!', '¡Ya lo dominas! Te acordaste de todo.']][nivel];
      if (nivel) { Voz.fiesta(); this.festeja(); } else this.explica();
      this.t.innerHTML = `<div class="portada"><h2>${h}</h2><div class="hojas n${nivel}">${'<i></i>'.repeat(3)}</div></div>`; await this.di(v);
      for (const x of mal) await this.aclara(x.q);
      return nivel;
    }
    async examen() {
      this.explica(); this.t.innerHTML = '<div class="portada"><h2>¿Qué aprendí?</h2><p class="nota">Cinco preguntas. Al final vemos las respuestas.</p></div>';
      await this.di('Ahora, cinco preguntas de lo que vimos. Contesta con calma: al final revisamos todo.');
      const P = this.partes(), l = revuelve([0, 1, 2, ...revuelve([0, 1, 2]).slice(0, 2)]).map(i => ({ parte: P[i].id, q: P[i].pregunta() }));
      const mal = await this.examinar(l); await this.veredicto(mal, 5);
      this.repasar = [...new Set([...this.repasar, ...mal.map(x => x.parte)])];
      Avance.guardar(this.D.id, { examen: 5 - mal.length, repasar: this.repasar });
    }

    /* Elige sin repetir hasta agotar la lista */
    nueva(l) { const c = x => typeof x === 'string' ? x : JSON.stringify(x); let libres = l.filter(x => !this.usadas.has(c(x))); if (!libres.length) { l.forEach(x => this.usadas.delete(c(x))); libres = l; } const p = libres[azar(0, libres.length - 1)]; this.usadas.add(c(p)); return p; }
    /* Cuatro dibujos como respuesta */
    opDibujos(r, otros) { return revuelve([r, ...revuelve(otros.filter(x => x !== r)).slice(0, 3)]).map(k => [k, `<span class="dib-op">${dibujo(k)}</span>`]); }
    /* Cuatro textos como respuesta; se leen en voz alta */
    opTextos(r, otros) { const l = revuelve([r, ...revuelve(otros.filter(x => x !== r)).slice(0, 3)]); return { clase: 'textos', leer: l.map(x => cap(x) + '.'), ops: l.map(x => [x, `<span>${x}</span>`]) }; }

    /* Huecos que se llenan tocando o arrastrando piezas. html: con .hueco-v[data-l]; piezas: [[clave, html, voz?]] */
    async llenar({ html, piezas, dice, escrito = null, bien = () => 'Sí.', mal = () => 'Esa no va aquí. Prueba otra.', gasta = true, clase = '' }) {
      this.explicando = false; this.explica();
      this.t.innerHTML = `<div class="zona ${clase}">${html}</div><div class="piezas-l ${clase}">${piezas.map(([k, h], i) => `<button data-k="${k}" data-i="${i}">${h}</button>`).join('')}</div>`;
      let fallos = 0, errores = 0, tocada = false; const Q = s => [...this.t.querySelectorAll(s)];
      const turno = () => { Q('.turno').forEach(x => x.classList.remove('turno')); const h = this.$('.hueco-v:not(.lleno)'); h && h.classList.add('turno'); return h; }; turno();
      const lista = this.w(new Promise(res => {
        const pon = (x, h = turno()) => {
          if (!h || x.disabled) return; const k = x.dataset.k; tocada = true; Q('.lee').forEach(y => y.classList.remove('lee'));
          if (k === h.dataset.l) {
            fallos = 0; Q('.pista').forEach(y => y.classList.remove('pista')); h.innerHTML = piezas[x.dataset.i][1]; h.classList.remove('turno'); h.classList.add('lleno');
            if (gasta) { x.disabled = true; x.classList.add('usada'); } Voz.toc(3 + Q('.lleno').length); const s = bien(k, h);
            if (turno()) { if (s) this.di(s).catch(() => {}); } else res();
          } else {
            errores++; Voz.casi(); x.classList.remove('no'); void x.offsetWidth; x.classList.add('no'); this.di(mal(k, h, x.dataset.i)).catch(() => {});
            if (++fallos >= 2) Q('.piezas-l button:not(:disabled)').filter(y => y.dataset.k === h.dataset.l).slice(0, 1).forEach(y => y.classList.add('pista'));
          }
        };
        Q('.piezas-l button').forEach(x => this.arrastrable(x, () => pon(x), (X, Y) => {
          const d = Q('.hueco-v:not(.lleno)').find(h => { const r = h.getBoundingClientRect(); return X > r.left - 12 && X < r.right + 12 && Y > r.top - 12 && Y < r.bottom + 12; });
          const z = this.$('.zona').getBoundingClientRect(); if (d) pon(x, d); else if (X > z.left && X < z.right && Y > z.top && Y < z.bottom) pon(x);
        }));
      }));
      let listo = false, vuelta = 0;
      const lee = async () => { const mia = ++vuelta; try {
        await this.di(dice, undefined, escrito);
        for (const [i, p] of piezas.entries()) { if (!p[2] || listo || tocada || mia !== vuelta) continue; const b = this.$(`.piezas-l [data-i="${i}"]`); if (!b || b.disabled) continue; b.classList.add('lee'); await this.di(p[2]); b.classList.remove('lee'); }
      } catch (e) { /* la lección se cerró */ } };
      this.lee = () => { tocada = false; lee(); }; lee();
      try { await lista; } finally { listo = true; this.lee = null; } Voz.bien(); return errores;
    }

    /* Teclado propio: sin sugerencias ni corrector. También sirve el teclado de la computadora. */
    async escribe({ antes = '', max = 12, boton = 'Listo', valor = '', salta = '' } = {}) {
      const L = 'abcdefghijklmnñopqrstuvwxyz', AC = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' }; let v = valor;
      this.t.innerHTML = `<div class="escribe-fila">${antes}<div class="renglon" aria-label="Lo que escribes"></div><button class="grande" id="teclas-ya">${boton}</button>${salta ? `<button class="grande claro" id="teclas-no">${salta}</button>` : ''}</div><div class="teclado">${[...L].map(l => `<button data-t="${l}">${l}</button>`).join('')}<button data-t="acento" aria-label="Poner o quitar acento">´</button><button data-t="borra" class="borra">Borrar</button></div>`;
      const pinta = () => { this.$('.renglon').innerHTML = `${[...v].map(l => `<i>${l}</i>`).join('')}<u></u>`; this.$('#teclas-ya').disabled = !v; };
      const mete = t => {
        if (t === 'borra') v = [...v].slice(0, -1).join('');
        else if (t === 'acento') { const u = v.slice(-1), q = Object.keys(AC).find(k => AC[k] === u); if (AC[u]) v = v.slice(0, -1) + AC[u]; else if (q) v = v.slice(0, -1) + q; }
        else if (v.length < max) v += t;
        Voz.toc(2); pinta();
      };
      pinta(); this.t.querySelectorAll('.teclado button').forEach(b => { b.onclick = () => mete(b.dataset.t); });
      let fin; const fisico = ev => {
        if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
        if (ev.key === 'Backspace') { ev.preventDefault(); mete('borra'); } else if (ev.key === 'Enter' && v) { ev.preventDefault(); fin(v); } else if (/^[a-zñáéíóú]$/i.test(ev.key)) { ev.preventDefault(); mete(ev.key.toLowerCase()); }
      };
      addEventListener('keydown', fisico, true);
      try { return await this.w(new Promise(res => { fin = res; this.$('#teclas-ya').onclick = () => v && res(v); if (salta) this.$('#teclas-no').onclick = () => res(''); })); } finally { removeEventListener('keydown', fisico, true); }
    }
    /* Botones sobre el tablero; devuelve la clave del que toque */
    botones(sel = 'button[data-k]') { return this.w(new Promise(res => this.t.querySelectorAll(sel).forEach(b => { b.onclick = () => { Voz.callar(); res(b.dataset.k); }; }))); }
    /* El niño toca cada elemento y el personaje lo dice */
    tocar(els, decir) {
      els.forEach(x => { x.tabIndex = 0; x.classList.add('tocable'); }); let faltan = els.length;
      return this.w(new Promise(res => {
        const ya = x => {
          const nuevo = x.classList.contains('tocable'); x.classList.remove('tocable', 'contado'); void x.offsetWidth; x.classList.add('contado');
          if (nuevo) { faltan--; Voz.toc(els.length - faltan); } this.apunta(x);
          const s = decir(x); this.texto.textContent = s; Voz.hablar(s).then(() => { if (!faltan) res(); });
        };
        els.forEach(x => { x.onclick = () => ya(x); });
        this.prisa = () => { const x = els.find(y => y.classList.contains('tocable')); x ? ya(x) : Voz.callar(); };
      }));
    }
    async cambia() { await this.camina(this.lado === 'i' ? 'd' : 'i'); }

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
        await this.recuerda(); this.etapa(0); this.explica(); await this.entrada();
        const P = this.partes();
        for (let i = 0; i < 3; i++) { this.etapa(i); await this.parte(P[i]); }
        this.etapa(3); for (let i = 0; i < 2; i++) await this.practica(i);
        this.etapa(4); await this.examen();
        Avance.guardar(this.D.id, { hecha: true, repasar: this.repasar, dia: hoy() });
        this.etapa(5); let gano = false;
        if (await this.elegir('¿Quieres un reto?', this.D.invita, '¡Sí, un reto!', 'Hoy no')) { gano = await this.reto(); if (gano) Avance.guardar(this.D.id, { reto: true }); }
        this.etapa(6); Voz.fiesta(); this.festeja();
        const f = this.premio(gano);
        this.t.innerHTML = `<div class="portada final">${this.papelitos()}${f.dibujo}<h2>${f.titulo}</h2><div class="dos"><button class="grande" id="fin-otra">Otra vez</button><button class="grande claro" id="fin-sal">Terminar</button></div></div>`;
        const el = this.w(new Promise(res => { this.$('#fin-otra').onclick = () => res(true); this.$('#fin-sal').onclick = () => res(false); }));
        this.di(f.voz).catch(() => {});
        const otra = await el; Voz.callar(); this.repasar = []; if (otra) return this.correr(); this.fin = true; this.alSalir();
      } catch (e) { if (e !== SALIR && e !== REINICIAR) throw e; }
    }
    cerrar() { this.cortar(SALIR); }
  }
  /* Quiz de una materia: 10 preguntas de las lecciones que el niño ya terminó */
  class Repaso extends Leccion {
    async correr() {
      try {
        const l = this.hechas(this.D.personaje), T = 10; this.explica();
        this.t.innerHTML = `<div class="portada"><h2>Quiz de ${this.D.nombre}</h2><p class="nota">${T} preguntas</p></div>`;
        await this.di(`Diez preguntas de ${l.length === 1 ? 'la lección que ya terminaste' : 'las lecciones que ya terminaste'}. Al final vemos las respuestas.`);
        const X = revuelve(this.surtido(l, T)), mal = await this.examinar(X, n => this.etapa(n)); this.etapa(T);
        /* Una parte queda para repasar si falló alguna de sus preguntas */
        const partes = new Map(); X.forEach(x => { const k = x.id + '|' + x.parte; partes.set(k, (partes.has(k) ? partes.get(k) : true) && x.ok); });
        partes.forEach((ok, k) => this.anota(...k.split('|'), ok));
        await this.veredicto(mal, T);
        const nom = id => this.D.lecciones.find(x => this.D.personaje + '-' + x[0] === id)[1], flojas = [...new Set(mal.map(x => x.id))], fuertes = [...new Set(X.map(x => x.id))].filter(id => !flojas.includes(id));
        Avance.guardar('quiz-' + this.D.personaje, { aciertos: T - mal.length, dia: hoy() });
        this.t.innerHTML = `<div class="portada"><h2>${flojas.length ? 'Conviene repasar' : '¡Todo dominado!'}</h2><div class="resumen">${flojas.map(id => `<button class="grande claro" data-k="${id.split('-')[1]}">${nom(id)}</button>`).join('')}${fuertes.length ? `<p class="nota">${fuertes.length > 3 ? `Ya dominas ${fuertes.length} lecciones más.` : `Ya dominas: ${fuertes.map(nom).join(' · ')}`}</p>` : ''}</div><div class="dos"><button class="grande" data-k="otra">Otro quiz</button><button class="grande claro" data-k="">Terminar</button></div></div>`;
        const el = this.botones(); this.di(flojas.length ? `Te conviene repasar ${nom(flojas[0])}. Puedes tocarla para ir ahora, o dejarlo para otro día.` : '¡Qué memoria! Hoy contestaste todo bien.').catch(() => {});
        const k = await el; if (k === 'otra') return this.correr(); this.fin = true; k ? (location.hash = k) : this.alSalir();
      } catch (e) { if (e !== SALIR && e !== REINICIAR) throw e; }
    }
  }
  /* Crea el quiz de una materia */
  window.quizDe = (m, raiz, alSalir) => { const base = Object.values(Lecciones).find(C => C.datos.id.startsWith(m.id + '-')).datos; class Q extends Repaso {} Q.datos = { id: 'quiz-' + m.id, corrida: true, nombre: m.n, lecciones: m.lecciones, personaje: m.id, geo: base.geo, casi: base.casi, fondo: () => m.id === 'mat' ? Escenarios.taller() : Escenarios.imprenta(), etapas: Array.from({ length: 10 }, (_, i) => String(i + 1)) }; return new Q(raiz, alSalir); };
  window.Leccion = Leccion; window.Lecciones = {};
  window.Util = { NUM, azar, revuelve, cap, hoy };
})();
