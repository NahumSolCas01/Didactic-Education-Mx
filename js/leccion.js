/* Motor de la lección: explicación -> quiz -> (¿qué no entendiste?) -> práctica -> reto */
(function () {
  const NUM = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'];
  const COL = { a: '#f6a51f', b: '#1fa39c' };
  const NOMBRES = { engrane: ['engrane', 'engranes'], paloma: ['paloma de papel', 'palomas de papel'], manzana: ['manzana', 'manzanas'] };
  const FEM = { paloma: 1, manzana: 1 };
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const revuelve = l => l.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const cuantos = (n, o) => `${n === 1 ? (FEM[o] ? 'una' : 'un') : NUM[n]} ${NOMBRES[o][n === 1 ? 0 : 1]}`;
  const SALIR = { salir: 1 }, REINICIAR = { reiniciar: 1 };

  class Leccion {
    constructor(raiz, alSalir) {
      this.r = raiz; this.alSalir = alSalir; this.pend = new Set(); this.lado = 'i'; this.repasar = [];
      raiz.innerHTML = `
        <div class="fondo">${Escenarios.taller(Escenarios.temaSumar)}</div>
        <header class="barra-lec">
          <button class="redondo" id="lec-salir" aria-label="Salir de la lección">${icono('casa')}</button>
          <ol class="camino" aria-label="Avance de la lección">${['Juntar', 'Agregar', 'El atajo', 'Práctica', 'Reto'].map(x => `<li><span>${x}</span></li>`).join('')}</ol>
          <button class="redondo" id="lec-voz" aria-label="Voz">${icono(Voz.activa ? 'voz' : 'mudo')}</button>
        </header>
        <section class="tablero" aria-live="off"></section>
        <div class="maestro"><div class="maestro-in">${Personajes.mat()}</div></div>
        <footer class="dialogo"><p id="lec-texto" aria-live="polite"></p>
          <button class="redondo" id="lec-repite" aria-label="Repetir">${icono('repite')}</button>
          <button class="redondo sig" id="lec-sigue" aria-label="Seguir">${icono('sigue')}</button></footer>`;
      this.t = raiz.querySelector('.tablero'); this.m = raiz.querySelector('.maestro'); this.leo = raiz.querySelector('.leo');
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
    async di(texto, vel = this.vel || 1) {
      this.ultimo = texto; this.texto.textContent = texto; this.m.classList.add('habla');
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
      if (!el) return; const b = el.getBoundingClientRect(), l = this.leo.getBoundingClientRect(), e = l.height / 440;
      const X = b.left + b.width / 2, Y = b.top + b.height / 2, d = X > l.left + 170 * e, sx = l.left + (d ? 226 : 114) * e, sy = l.top + 214 * e;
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

    /* --- el tablero --- */
    grupos(a, b, o, { bolsa = false, solo = false, juntos = false } = {}) {
      const it = (n, k) => Array.from({ length: n }, () => `<button class="obj" tabindex="-1" data-k="${k}" aria-label="${NOMBRES[o][0]}">${Escenarios.objetos[o](o === 'manzana' ? (k === 'a' ? '#d6353f' : '#7dbb3a') : COL[k])}<b></b></button>`).join('');
      this.t.innerHTML = `<div class="grupos ${juntos ? 'juntos' : ''}">
        <div class="grupo a ${bolsa ? 'bolsa' : ''}" style="--n:${Math.min(a, a > 6 ? 4 : 3)}">${bolsa ? `<strong>${a}</strong>` : it(a, 'a')}</div>
        <div class="grupo b ${solo ? 'oculto' : ''}" style="--n:${Math.min(b, 3)}">${it(b, 'b')}</div></div><div class="cuenta"></div>`;
    }
    $(s) { return this.t.querySelector(s); }
    cuenta(...x) { this.$('.cuenta').innerHTML = x.map(v => typeof v === 'number' ? `<b>${v}</b>` : `<i>${v}</i>`).join(''); }
    async contar(desde = 0, solo = '.obj') {
      for (const el of this.t.querySelectorAll(solo)) { this.apunta(el); el.classList.add('contado'); el.querySelector('b').textContent = ++desde; Voz.toc(desde); await this.di(cap(NUM[desde]) + '.'); await this.pausa(140); }
      return desde;
    }
    /* El niño toca cada objeto y el maestro dice el número */
    contarTocando(desde = 0, solo = '.obj') {
      const els = [...this.t.querySelectorAll(solo)]; let n = desde;
      els.forEach(x => { x.tabIndex = 0; x.classList.add('tocable'); });
      return this.w(new Promise(res => {
        const ya = el => { if (el.classList.contains('contado')) return; el.classList.add('contado'); el.classList.remove('tocable'); el.querySelector('b').textContent = ++n; Voz.toc(n); this.apunta(el); this.texto.textContent = cap(NUM[n]) + '.'; Voz.hablar(NUM[n]).then(() => { if (n === desde + els.length) res(n); }); };
        els.forEach(x => { x.onclick = () => ya(x); });
        this.prisa = () => { const x = els.find(y => !y.classList.contains('contado')); x && ya(x); };
      }));
    }

    /* --- quiz --- */
    async quiz(q) {
      this.explicando = false; q.dibuja();
      const mal = revuelve([q.r - 1, q.r + 1, q.r + 2, q.r - 2, q.a].filter((v, i, l) => v > 0 && v !== q.r && l.indexOf(v) === i)).slice(0, 3);
      const ops = [q.r, ...mal].sort((x, y) => x - y);
      this.t.insertAdjacentHTML('beforeend', `<div class="opciones">${ops.map(n => `<button class="op" data-n="${n}"><b>${n}</b><span class="puntos">${'<i></i>'.repeat(n)}</span></button>`).join('')}</div>`);
      this.piensa();
      const elige = this.w(new Promise(res => this.t.querySelectorAll('.op').forEach(b => { b.onclick = () => { this.t.querySelectorAll('.op').forEach(x => { x.disabled = true; }); res(b); }; })));
      this.di(q.pregunta).catch(() => {});
      const b = await elige, ok = +b.dataset.n === q.r; Voz.callar();
      b.classList.add(ok ? 'si' : 'no');
      if (ok) { Voz.bien(); this.festeja(); await this.di(q.bien); this.explica(); } else { Voz.casi(); this.pose({ bi: '20deg', ai: '-60deg', cej: '-3px' }); await this.di('Mmm, casi. ¡Equivocarse también es inventar!'); }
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
          this.repasar.push(p.id); q.dibuja(true); this.explica();
          await this.di('Esta la resolvemos juntos. Toca cada cosa y yo voy contando.');
          await this.contarTocando(); this.cuenta(q.a, '+', q.b, '=', q.r); this.festeja();
          await this.di(`¡${cap(NUM[q.r])}! Lo hicimos en equipo. Otro día lo repasamos.`); return;
        }
        modo = await this.queFallo(); if (modo === 'toque') fallos--;
        if (modo === 'toque') { this.toques = (this.toques || 0) + 1; if (this.toques > 2) { modo = 'como'; } }
      }
    }

    /* --- contenido: Sumar --- */
    partes() {
      const preg = (o, frase, rango, atajo) => () => {
        const a = azar(...rango[0]), b = azar(...rango[1]), r = a + b;
        return { a, b, r, pregunta: frase(a, b), bien: atajo ? `¡Eso es! Guardaste el ${NUM[a]} y seguiste contando hasta el ${NUM[r]}.` : `¡Correcto! ${cap(NUM[a])} más ${NUM[b]} son ${NUM[r]}.`,
          dibuja: ver => { this.grupos(a, b, o, { bolsa: atajo && !ver }); this.cuenta(a, '+', b, '=', '?'); } };
      };
      return [
        { id: 'juntar', pregunta: preg('engrane', (a, b) => `Si junto ${cuantos(a, 'engrane')} con ${b === 1 ? 'uno más' : 'otros ' + NUM[b]}, ¿cuántos tengo en total?`, [[2, 4], [1, 2]]),
          explica: async m => {
            const [a, b] = m === 'normal' ? [3, 2] : [2, 2], o = 'engrane';
            this.explica(); this.grupos(a, b, o);
            if (m === 'palabra') { await this.di('Te explico las palabras. Juntar es poner todo en el mismo lugar. Y total es todo lo que hay.'); }
            else if (m === 'rapido') await this.di('Vamos despacito, sin prisa. Tú marcas el paso.');
            else if (m === 'como') await this.di('Hagámoslo entre los dos. Yo junto, y tú cuentas tocando.');
            this.apunta(this.$('.a')); await this.di(`Aquí tengo ${cuantos(a, o)}.`);
            await this.camina(this.lado === 'i' ? 'd' : 'i');
            this.apunta(this.$('.b')); await this.di(`Y acá, ${cuantos(b, o)}.`);
            this.explica(); this.$('.grupos').classList.add('juntos'); await this.di('Los junto todos… ¡clac!'); await this.pausa(500);
            if (m === 'normal' || m === 'palabra') { await this.di('Y los cuento, uno por uno.'); await this.contar(); } else { await this.di('Toca cada engrane para contarlo.'); await this.contarTocando(); }
            this.explica(); await this.di(`¡${cap(NUM[a + b])} en total! ${cap(NUM[a])} y ${NUM[b]} son ${NUM[a + b]}. Juntar así se llama sumar.`);
          } },
        { id: 'agregar', pregunta: preg('paloma', (a, b) => `Hay ${cuantos(a, 'paloma')} y ${b === 1 ? 'llega una' : 'llegan ' + NUM[b]} más. ¿Cuántas hay ahora?`, [[3, 5], [1, 3]]),
          explica: async m => {
            const [a, b] = m === 'normal' ? [4, 3] : [3, 2], o = 'paloma';
            this.explica(); this.grupos(a, b, o, { solo: true });
            if (m === 'palabra') await this.di('Agregar es poner más. Si agrego, ahora hay más que antes.');
            else if (m === 'rapido') await this.di('Lo repetimos con calma. Tú vas tocando.');
            else if (m === 'como') await this.di('Mira el truco: primero veo cuántas hay, luego cuántas llegan, y al final cuento todas.');
            this.apunta(this.$('.a')); this.cuenta(a); await this.di(`En mi taller hay ${cuantos(a, o)}.`);
            await this.camina(this.lado === 'i' ? 'd' : 'i');
            this.$('.b').classList.remove('oculto'); this.apunta(this.$('.b')); await this.di(`¡Y llegan ${NUM[b]} más!`);
            this.cuenta(a, '+', b); this.apunta(this.$('.cuenta i')); await this.di('Este signo se llama más. Quiere decir: agrega.');
            this.$('.grupos').classList.add('juntos');
            if (m === 'normal' || m === 'palabra') { await this.di('El camino largo es contarlas todas.'); await this.contar(); } else { await this.di('Ahora tú: toca cada paloma.'); await this.contarTocando(); }
            this.cuenta(a, '+', b, '=', a + b); this.apunta(this.$('.cuenta b:last-child')); await this.di(`${cap(NUM[a])} más ${NUM[b]} es igual a ${NUM[a + b]}.`);
          } },
        { id: 'atajo', pregunta: preg('manzana', (a, b) => `En la canasta hay ${NUM[a]} manzanas. Agrego ${NUM[b]}. ¿Cuántas son? ¡Usa el atajo!`, [[5, 8], [2, 3]], true),
          explica: async m => {
            const [a, b] = m === 'normal' ? [6, 3] : [5, 2], o = 'manzana';
            this.explica(); this.grupos(a, b, o); this.cuenta(a, '+', b);
            if (m === 'palabra') await this.di('Un atajo es un camino más corto. Llegas al mismo lugar, pero más rápido.');
            else if (m === 'rapido') await this.di('Va de nuevo, muy despacio.');
            else if (m === 'como') await this.di('Son dos pasos: guardo el número grande, y sigo contando con el chico.');
            else await this.di('¿Contar todo otra vez? ¡No, no, no! Un inventor busca un atajo.');
            this.apunta(this.$('.a')); await this.di(`Aquí hay ${NUM[a]}. Ya lo sé, así que no las cuento de nuevo.`);
            const A = this.$('.a'); A.classList.add('bolsa'); A.innerHTML = `<strong>${a}</strong>`;
            await this.di(`Guardo el ${NUM[a]} en la canasta, y en mi cabeza.`);
            await this.camina(this.lado === 'i' ? 'd' : 'i');
            this.apunta(this.$('.b')); await this.di('Y sigo contando desde ahí.');
            if (m === 'normal' || m === 'palabra') await this.contar(a, '.b .obj'); else { await this.di(`Después del ${NUM[a]}… toca las manzanas verdes.`); await this.contarTocando(a, '.b .obj'); }
            this.cuenta(a, '+', b, '=', a + b); this.festeja(); await this.di(`¡${cap(NUM[a + b])}! Mismo resultado y en menos tiempo.`);
          } }
      ];
    }

    /* Práctica: llevar piezas a la máquina, arrastrando o tocando */
    async practica(ronda) {
      const a = azar(2, 4), b = azar(1, 3), o = 'engrane'; this.explica(); this.explicando = false;
      this.t.innerHTML = `<div class="taller-p"><div class="pedido"><span class="a">${a}</span>+<span class="b">${b}</span></div>
        <div class="maq" aria-label="Máquina"><svg viewBox="-160 -60 320 160">${Escenarios.maquina()}</svg><div class="hueco"></div></div>
        <div class="piezas">${['a', 'b'].map(k => Array.from({ length: 5 }, () => `<button class="pieza" data-k="${k}" aria-label="Engrane ${k === 'a' ? 'amarillo' : 'turquesa'}">${Escenarios.objetos.engrane(COL[k])}</button>`).join('')).join('')}</div>
        <button class="grande" id="listo">¡Listo!</button></div>`;
      const hueco = this.$('.hueco'), piezas = this.$('.piezas'), maq = this.$('.maq');
      const mueve = x => { const va = x.parentNode === piezas; (va ? hueco : piezas).append(x); Voz.toc(va ? hueco.children.length : 1); };
      this.t.querySelectorAll('.pieza').forEach(x => {
        let ini = null, arr = false, ult = 0;
        x.onpointerdown = ev => { ini = [ev.clientX, ev.clientY]; arr = false; x.setPointerCapture(ev.pointerId); };
        x.onpointermove = ev => { if (!ini) return; const dx = ev.clientX - ini[0], dy = ev.clientY - ini[1]; if (Math.hypot(dx, dy) > 8) arr = true; if (arr) { x.style.transform = `translate(${dx}px,${dy}px) scale(1.15)`; x.classList.add('arrastra'); } };
        const suelta = ev => { if (!ini) return; ini = null; x.style.transform = ''; x.classList.remove('arrastra'); if (!arr) return; ult = Date.now(); const m = maq.getBoundingClientRect(), en = ev.clientX > m.left && ev.clientX < m.right && ev.clientY > m.top && ev.clientY < m.bottom; if (en === (x.parentNode === piezas)) mueve(x); };
        x.onpointerup = suelta; x.onpointercancel = () => { ini = null; x.style.transform = ''; x.classList.remove('arrastra'); };
        x.onclick = () => { if (Date.now() - ult > 300) mueve(x); };
      });
      const pide = `${ronda ? 'Otra más.' : '¡Manos a la obra!'} Mi máquina necesita ${NUM[a]} engranes amarillos y ${b === 1 ? 'uno turquesa' : NUM[b] + ' turquesa'}. Arrástralos o tócalos.`;
      this.di(pide).catch(() => {});
      for (;;) {
        await this.w(new Promise(res => { this.$('#listo').onclick = res; }));
        const n = k => hueco.querySelectorAll(`[data-k=${k}]`).length, da = a - n('a'), db = b - n('b');
        if (!da && !db) break;
        Voz.casi(); const quien = da ? [da, 'amarillos'] : [db, 'turquesa'];
        this.di(`Revisa los engranes ${quien[1]}: ${quien[0] > 0 ? (quien[0] === 1 ? 'falta uno' : 'faltan ' + NUM[quien[0]]) : (quien[0] === -1 ? 'sobra uno' : 'sobran ' + NUM[-quien[0]])}.`).catch(() => {});
        this.ultimo = pide;
      }
      Voz.bien();
      const q = { a, b, r: a + b, pregunta: '¡Encajan perfecto! ¿Cuántos engranes pusiste en total?', bien: `¡Sí! ${cap(NUM[a])} más ${NUM[b]} son ${NUM[a + b]}. ¡La máquina ya se mueve!`, dibuja: () => { this.grupos(a, b, o, { juntos: true }); this.cuenta(a, '+', b, '=', '?'); } };
      if (!await this.quiz(q)) { q.dibuja(); this.explica(); await this.di('Cuéntalos conmigo. Toca cada uno.'); await this.contarTocando(); this.cuenta(a, '+', b, '=', a + b); await this.di(`¡${cap(NUM[a + b])}! Muy bien contado.`); }
    }

    /* Reto: completar 10 */
    async reto() {
      const [a, b] = [[8, 5], [9, 4], [8, 4], [9, 5]][azar(0, 3)], falta = 10 - a, queda = b - falta;
      this.explicando = false; this.explica();
      this.t.innerHTML = `<div class="diez"><div class="marco">${Array.from({ length: 10 }, (_, i) => `<span>${i < a ? '<i class="f a"></i>' : ''}</span>`).join('')}</div><div class="sueltas">${'<button class="f b" aria-label="Ficha turquesa"></button>'.repeat(b)}</div></div><div class="cuenta"></div>`;
      this.cuenta(a, '+', b); this.apunta(this.$('.marco'));
      await this.di(`Este es un truco de inventores. En la caja caben diez, y ya hay ${NUM[a]}.`);
      const libres = [...this.t.querySelectorAll('.marco span:empty')];
      const lleno = this.w(new Promise(res => { this.t.querySelectorAll('.sueltas button').forEach(x => { x.onclick = () => { const s = libres.shift(); if (!s) return; s.append(x); x.disabled = true; Voz.toc(10 - libres.length); if (!libres.length) res(); }; }); }));
      this.di('Toca fichas turquesa hasta llenar la caja.').catch(() => {});
      await lleno; Voz.bien(); this.t.querySelectorAll('.f').forEach(x => { x.disabled = true; });
      this.apunta(this.$('.sueltas')); await this.di(`¡Caja llena! Son diez, y ${queda === 1 ? 'quedó una suelta' : 'quedaron ' + NUM[queda] + ' sueltas'}.`);
      const vista = this.t.innerHTML;
      const ok = await this.quiz({ a, b, r: a + b, pregunta: `Diez y ${NUM[queda]}… ¿cuánto es ${NUM[a]} más ${NUM[b]}?`, bien: `¡Fabuloso! Diez y ${NUM[queda]} son ${NUM[a + b]}.`, dibuja: () => { this.t.innerHTML = vista; this.cuenta(a, '+', b, '=', '?'); } });
      if (!ok) { this.t.innerHTML = vista; this.cuenta(10, '+', queda, '=', a + b); this.apunta(this.$('.cuenta b:last-child')); await this.di(`Mira: diez y ${NUM[queda]} son ${NUM[a + b]}. Era un reto difícil, ¡y llegaste hasta el final!`); }
      return ok;
    }
    async elegir(titulo, voz, si, no) {
      this.t.innerHTML = `<div class="porque"><h2>${titulo}</h2><div class="dos"><button class="grande" data-k="1">${si}</button><button class="grande claro" data-k="">${no}</button></div></div>`;
      const el = this.w(new Promise(res => this.t.querySelectorAll('button').forEach(b => { b.onclick = () => res(!!b.dataset.k); })));
      this.di(voz).catch(() => {}); const v = await el; Voz.callar(); return v;
    }
    async correr() {
      try {
        this.etapa(0); this.explica();
        this.t.innerHTML = `<div class="portada"><svg viewBox="-160 -66 320 160">${Escenarios.maquina()}</svg><h2>Sumar: juntar y agregar</h2></div>`;
        await this.di('¡Ajá, llegaste justo a tiempo! Mi máquina voladora está a medio armar.');
        this.piensa(); await this.di('Me faltan engranes, y para saber cuántos… ¡hay que sumar! ¿Me ayudas?');
        const P = this.partes();
        for (let i = 0; i < 3; i++) { this.etapa(i); await this.parte(P[i]); }
        this.etapa(3); for (let i = 0; i < 2; i++) await this.practica(i);
        Avance.guardar('mat-sumar', { hecha: true, repasar: this.repasar });
        this.etapa(4); let reto = false;
        if (await this.elegir('¿Quieres un reto?', 'Ya sabes sumar. ¿Quieres un reto más difícil? Si no, también está muy bien.', '¡Sí, un reto!', 'Hoy no')) { reto = await this.reto(); if (reto) Avance.guardar('mat-sumar', { reto: true }); }
        this.etapa(5); Voz.fiesta(); this.festeja();
        this.t.innerHTML = `<div class="portada final"><div class="papelitos">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${azar(0, 100)}%;--d:${(i % 9) * .22}s;--c:${['#e0417f', '#f6b03c', '#2bb3ad', '#8fd3e8'][i % 4]}"></i>`).join('')}</div><svg class="vuela" viewBox="-160 -66 320 160">${Escenarios.maquina()}</svg><h2>${reto ? '¡Ganaste las alas de oro!' : '¡La máquina vuela!'}</h2><div class="dos"><button class="grande" id="fin-otra">Otra vez</button><button class="grande claro" id="fin-sal">Terminar</button></div></div>`;
        if (reto) this.$('.vuela').classList.add('oro');
        const el = this.w(new Promise(res => { this.$('#fin-otra').onclick = () => res(true); this.$('#fin-sal').onclick = () => res(false); }));
        this.di('¡Vuela, vuela! Hoy aprendiste a juntar, a agregar y a usar un atajo. ¡Tienes mente de inventor!').catch(() => {});
        const otra = await el; Voz.callar(); this.repasar = []; if (otra) return this.correr(); this.fin = true; this.alSalir();
      } catch (e) { if (e !== SALIR && e !== REINICIAR) throw e; }
    }
    cerrar() { this.cortar(SALIR); }
  }
  window.Leccion = Leccion;
})();
