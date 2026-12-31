/* 1.º · Matemáticas · Sumar: juntar y agregar */
(function () {
  const { NUM, azar, cap } = Util;
  const COL = { a: '#f6a51f', b: '#1fa39c' };
  const NOMBRES = { engrane: ['engrane', 'engranes'], paloma: ['paloma de papel', 'palomas de papel'], manzana: ['manzana', 'manzanas'] };
  const FEM = { paloma: 1, manzana: 1 };
  const cuantos = (n, o) => `${n === 1 ? (FEM[o] ? 'una' : 'un') : NUM[n]} ${NOMBRES[o][n === 1 ? 0 : 1]}`;

  class Sumar extends Leccion {
    static datos = {
      id: 'mat-sumar', personaje: 'mat', fondo: () => Escenarios.taller(Escenarios.temaSumar), etapas: ['Juntar', 'Agregar', 'El atajo', 'Práctica', 'Reto'],
      casi: 'Mmm, casi. ¡Equivocarse también es inventar!', invita: 'Ya sabes sumar. ¿Quieres un reto más difícil? Si no, también está muy bien.',
      geo: { alto: 440, i: 114, d: 226, y: 214 }
    };
    /* --- el tablero --- */
    grupos(a, b, o, { bolsa = false, solo = false, juntos = false } = {}) {
      const it = (n, k) => Array.from({ length: n }, () => `<button class="obj" tabindex="-1" data-k="${k}" aria-label="${NOMBRES[o][0]}">${Escenarios.objetos[o](o === 'manzana' ? (k === 'a' ? '#d6353f' : '#7dbb3a') : COL[k])}<b></b></button>`).join('');
      this.t.innerHTML = `<div class="grupos ${juntos ? 'juntos' : ''}">
        <div class="grupo a ${bolsa ? 'bolsa' : ''}" style="--n:${Math.min(a, a > 6 ? 4 : 3)}">${bolsa ? `<strong>${a}</strong>` : it(a, 'a')}</div>
        <div class="grupo b ${solo ? 'oculto' : ''}" style="--n:${Math.min(b, 3)}">${it(b, 'b')}</div></div><div class="cuenta"></div>`;
    }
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

    async juntos(q) {
      q.dibuja(true); this.explica();
      await this.di('Esta la resolvemos juntos. Toca cada cosa y yo voy contando.');
      await this.contarTocando(); this.cuenta(q.a, '+', q.b, '=', q.r); this.festeja();
      await this.di(`¡${cap(NUM[q.r])}! Lo hicimos en equipo. Otro día lo repasamos.`);
    }
    async entrada() {
      this.t.innerHTML = `<div class="portada"><svg viewBox="-160 -66 320 160">${Escenarios.maquina()}</svg><h2>Sumar: juntar y agregar</h2></div>`;
      await this.di('¡Ajá, llegaste justo a tiempo! Mi máquina voladora está a medio armar.');
      this.piensa(); await this.di('Me faltan engranes, y para saber cuántos… ¡hay que sumar! ¿Me ayudas?');
    }
    premio(gano) {
      return { titulo: gano ? '¡Ganaste las alas de oro!' : '¡La máquina vuela!', voz: '¡Vuela, vuela! Hoy aprendiste a juntar, a agregar y a usar un atajo. ¡Tienes mente de inventor!',
        dibujo: `<svg class="vuela ${gano ? 'oro' : ''}" viewBox="-160 -66 320 160">${Escenarios.maquina()}</svg>` };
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
      this.t.querySelectorAll('.pieza').forEach(x => this.arrastrable(x, () => mueve(x), (X, Y) => {
        const m = maq.getBoundingClientRect(), en = X > m.left && X < m.right && Y > m.top && Y < m.bottom;
        if (en === (x.parentNode === piezas)) mueve(x);
      }));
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
  }
  Lecciones.sumar = Sumar;
})();
