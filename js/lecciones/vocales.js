/* 1.º · Español · Las vocales y sus sonidos */
(function () {
  const { azar, revuelve, cap } = Util;
  const V = ['a', 'e', 'i', 'o', 'u'], COLOR = { a: '#ff8fa3', e: '#ffc93a', i: '#8ddb94', o: '#7fd0ea', u: '#cdb0ff' };
  const DE = { a: 'abeja', e: 'elote', i: 'iguana', o: 'oso', u: 'uva' };
  const base = l => l.normalize('NFD')[0], esV = l => V.includes(base(l));
  const INICIO = ['avión', 'estrella', 'isla', 'ojo', 'uno'], DENTRO = ['pez', 'tren', 'flor', 'gis', 'luz'];
  const DOS = { luna: 'lu… na', gato: 'ga… to', mesa: 'me… sa', nube: 'nu… be', rana: 'ra… na', dado: 'da… do' };

  class Vocales extends Leccion {
    static datos = {
      id: 'esp-vocales', personaje: 'esp', fondo: () => Escenarios.imprenta(Escenarios.temaVocales), etapas: ['Las cinco', 'Al inicio', 'Escondidas', 'Práctica', 'Reto'],
      casi: 'Casi, casi. Yo también me enredo, ¡y eso que soy profesor!', invita: '¿Quieres un reto? Hay una palabra muy presumida que esconde algo. Si no, también está muy bien.',
      geo: { alto: 340, i: 78, d: 162, y: 212 }
    };
    constructor(...x) { super(...x); this.usadas = new Set(); }
    /* Elige al azar sin repetir hasta agotar la lista */
    nueva(l) { let libres = l.filter(x => !this.usadas.has(x)); if (!libres.length) { l.forEach(x => this.usadas.delete(x)); libres = l; } const p = libres[azar(0, libres.length - 1)]; this.usadas.add(p); return p; }

    /* --- el tablero --- */
    fila(ya = 0) { return `<div class="fila-v">${V.map((v, i) => `<button class="voc ${i < ya ? 'ya' : ''}" data-v="${v}" tabindex="-1" style="--v:${COLOR[v]}" aria-label="Letra ${v}">${v}</button>`).join('')}</div>`; }
    ficha(v, ya) { this.t.innerHTML = `${this.fila(ya)}<div class="ficha"><span class="letra" style="--v:${COLOR[v]}">${v.toUpperCase()}${v}</span><span class="dib">${dibujo(DE[v])}</span></div>${this.palabra(DE[v], { solo: 0 })}`; }
    /* huecos: posiciones vacías · solo: única vocal que se pinta */
    palabra(p, { huecos = [], solo = null } = {}) {
      return `<div class="palabra" aria-label="${huecos.length ? 'Palabra incompleta' : p}">${[...p].map((l, i) => huecos.includes(i) ? `<i class="hueco-v" data-l="${base(l)}">&nbsp;</i>` : `<i class="${esV(l) && (solo === null || solo === i) ? 'v' : ''}">${l}</i>`).join('')}</div>`;
    }
    conPalabra(p, o) { this.t.innerHTML = `<div class="conjunto"><span class="dib">${dibujo(p)}</span>${this.palabra(p, o)}</div>`; }
    opciones(r) { return [r, ...revuelve(V.filter(v => v !== r)).slice(0, 3)].sort().map(v => [v, `<b class="solo">${v}</b>`]); }
    /* El niño toca cada elemento y el profesor lo dice */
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
    async juntos(q) {
      this.explica(); this.t.innerHTML = this.fila(5) + `<div class="conjunto"><span class="dib">${dibujo(q.p)}</span>${this.palabra(q.p, { solo: q.pos })}</div>`;
      await this.di(`La resolvemos juntos. ${cap(q.p)}. Toca las letras y busca la ${q.r}.`);
      const l = [...this.t.querySelectorAll('.voc')]; await this.tocar(l, x => `${cap(x.dataset.v)}, de ${DE[x.dataset.v]}.`);
      this.apunta(l[V.indexOf(q.r)]); l[V.indexOf(q.r)].classList.add('aqui');
      await this.di(`¡Aquí está! La ${q.r}, en la palabra ${q.p}. Otro día la repasamos.`);
    }

    /* --- contenido --- */
    async entrada() {
      this.t.innerHTML = `<div class="portada"><h2>Las vocales y sus sonidos</h2>${this.fila(0)}</div>`;
      await this.di('Muy buenos días, tardes o noches, según corresponda. Soy el Profesor Guajardo.');
      this.piensa(); await this.di('Yo traía cinco letras en el portafolio. Las puse aquí… o allá… Bueno, si no están aquí, ¡es que están en otro lado!');
      this.explica(); await this.di('Son las vocales. ¿Me ayudas a encontrarlas?');
    }
    partes() {
      const guia = m => m === 'rapido' || m === 'como';
      return [
        { id: 'las-cinco',
          pregunta: () => { const v = this.nueva(V); return { r: v, p: DE[v], pos: 0, ops: this.opciones(v), pregunta: `Escucha bien. ¿Cuál es la ${v}, de ${DE[v]}?`, escrito: 'Escucha y toca la vocal que digo.', bien: `¡Esa es! La ${v}, de ${DE[v]}.`, dibuja: () => { this.t.innerHTML = `<span class="dib">${dibujo(DE[v])}</span>`; } }; },
          explica: async m => {
            this.explica();
            if (m === 'palabra') { this.t.innerHTML = this.fila(5); await this.di('Una vocal es una letra que suena con la boca abierta. Prueba: di aaa. ¿Ves? Nada te estorba.'); }
            if (guia(m)) {
              this.t.innerHTML = this.fila(0); await this.di(m === 'como' ? 'Hagámoslo juntos: toca una letra, escucha, y repite conmigo.' : 'Ahora mandas tú. Toca cada letra cuando quieras.');
              await this.tocar([...this.t.querySelectorAll('.voc')], x => `${cap(x.dataset.v)}, de ${DE[x.dataset.v]}.`);
            } else for (const [i, v] of V.entries()) {
              if (i === 3) await this.camina(this.lado === 'i' ? 'd' : 'i');
              this.ficha(v, i + 1); Voz.toc(i + 1); this.apunta(this.$('.letra')); await this.di(`${cap(v)}, de ${DE[v]}.`); await this.pausa(250);
            }
            this.t.innerHTML = this.fila(5); this.festeja(); await this.di('A, e, i, o, u. ¡Las cinco, completitas y sin un rasguño!');
          } },
        { id: 'al-inicio',
          pregunta: () => { const p = this.nueva(INICIO), r = base(p[0]); return { r, p, pos: 0, ops: this.opciones(r), pregunta: `${cap(p)}. ¿Con qué vocal empieza ${p}?`, bien: `¡Muy bien! ${cap(p)} empieza con ${r}.`, escrito: '¿Con qué vocal empieza?', dibuja: () => this.conPalabra(p, { huecos: [0] }) }; },
          explica: async m => {
            const [x, y] = m === 'normal' ? ['uva', 'oso'] : ['elote', 'iguana']; this.explica();
            if (m === 'palabra') await this.di('Empezar es ir primero. La vocal del inicio es la que suena primero.');
            else if (m === 'rapido') await this.di('Despacito, que las palabras no se van a ir.');
            else if (m === 'como') await this.di('El secreto es estirar el inicio de la palabra, como si fuera un chicle.');
            else await this.di('Hay palabras que empiezan con vocal. Yo empiezo con prisa, que es distinto.');
            for (const p of [x, y]) {
              if (p === y) await this.camina(this.lado === 'i' ? 'd' : 'i');
              this.conPalabra(p, { solo: 0 }); this.apunta(this.$('.dib')); await this.di(`${cap(p)}.`);
              const v = this.$('.v'); this.apunta(v);
              if (guia(m)) { this.di('Toca la primera letra.').catch(() => {}); await this.tocar([v], () => `${cap(p[0])}… ${p}.`); }
              await this.di(`${cap(p)} empieza con ${p[0]}.`);
            }
          } },
        { id: 'escondidas',
          pregunta: () => { const p = this.nueva(DENTRO), pos = [...p].findIndex(esV), r = p[pos]; return { r, p, pos, ops: this.opciones(r), pregunta: `${cap(p)}. ¿Qué vocal se escondió en ${p}?`, bien: `¡La encontraste! En ${p} estaba la ${r}.`, escrito: '¿Qué vocal se escondió?', dibuja: () => this.conPalabra(p, { huecos: [pos] }) }; },
          explica: async m => {
            const p = m === 'normal' ? 'sol' : 'pan', v = p[1]; this.explica(); this.conPalabra(p, { huecos: [1] });
            if (m === 'palabra') await this.di('Esconderse es estar sin que te vean. La vocal no se ve, ¡pero sí se oye!');
            else if (m === 'rapido') await this.di('Otra vez, con toda la calma del mundo.');
            else if (m === 'como') await this.di('Di la palabra muy lento y fíjate cómo abres la boca. Esa es la pista.');
            else await this.di('Algunas vocales se meten en medio, como quien no quiere la cosa.');
            this.apunta(this.$('.dib')); await this.di(`Esto es ${p === 'sol' ? 'el sol' : 'un pan'}.`);
            await this.camina(this.lado === 'i' ? 'd' : 'i');
            const h = this.$('.hueco-v'); this.apunta(h); this.escritos = null;
            if (guia(m)) { this.di(`Toca el hueco para ver quién se escondió en ${p}.`).catch(() => {}); await this.tocar([h], () => { h.textContent = v; h.classList.add('lleno'); return `¡La ${v}!`; }); }
            else { await this.di(`Escucha: ${p}. ${cap(p)}. ¿La oíste?`); h.textContent = v; h.classList.add('lleno'); Voz.bien(); }
            await this.di(`Era la ${v}, de ${DE[v]}. Sin ella, la palabra se queda muda.`);
          } }
      ];
    }

    /* Práctica: poner las vocales que faltan */
    async practica(ronda) {
      const p = this.nueva(Object.keys(DOS)), huecos = [...p].map((l, i) => esV(l) ? i : -1).filter(i => i >= 0);
      this.explicando = false; this.explica(); this.conPalabra(p, { huecos });
      this.t.insertAdjacentHTML('beforeend', `<div class="piezas-v">${V.map(v => `<button class="voc" data-v="${v}" style="--v:${COLOR[v]}" aria-label="Letra ${v}">${v}</button>`).join('')}</div>`);
      let fallos = 0; const turno = () => { const h = this.$('.hueco-v:not(.lleno)'); h && h.classList.add('turno'); return h; }; turno();
      const lista = this.w(new Promise(res => {
        const pon = v => {
          const h = turno(); if (!h) return;
          if (v === h.dataset.l) {
            fallos = 0; this.t.querySelectorAll('.pista').forEach(x => x.classList.remove('pista')); h.textContent = v; h.classList.remove('turno'); h.classList.add('lleno'); Voz.toc(4);
            if (turno()) this.di(`¡La ${v}! Falta otra. Escucha: ${DOS[p]}.`, undefined, `¡La ${v}! Falta otra.`).catch(() => {}); else res();
          } else {
            Voz.casi(); this.di(`Esa es la ${v}, de ${DE[v]}. Escucha otra vez: ${DOS[p]}.`).catch(() => {});
            if (++fallos >= 2) this.$(`.piezas-v [data-v=${h.dataset.l}]`).classList.add('pista');
          }
        };
        this.t.querySelectorAll('.piezas-v .voc').forEach(x => this.arrastrable(x, () => pon(x.dataset.v), (X, Y) => { const r = this.$('.conjunto').getBoundingClientRect(); if (X > r.left - 40 && X < r.right + 40 && Y > r.top && Y < r.bottom + 10) pon(x.dataset.v); }));
      }));
      this.di(`${ronda ? 'Va otra.' : '¡A la imprenta!'} Esta palabra perdió sus vocales: ${DOS[p]}. Ponlas en su lugar.`, undefined, 'Pon las vocales en su lugar.').catch(() => {});
      await lista; Voz.bien(); this.festeja(); await this.di(`¡${cap(p)}! Quedó impresa y derechita.`);
    }

    /* Reto: la palabra con las cinco vocales */
    async reto() {
      const p = 'murciélago'; this.explicando = false; this.explica();
      this.t.innerHTML = `${this.fila(0)}<span class="dib">${dibujo(p)}</span><div class="palabra larga">${[...p].map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>`;
      this.apunta(this.$('.palabra')); await this.di('Murciélago. Vuela de noche y duerme de cabeza, como mis ideas.');
      const lista = this.w(new Promise(res => {
        let n = 0; this.t.querySelectorAll('.larga button').forEach(b => { b.onclick = () => {
          const l = b.dataset.l, v = base(l); if (b.classList.contains('contado')) return;
          if (!esV(l)) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); Voz.casi(); this.di('Esa letra no es vocal. ¡Sigue buscando!').catch(() => {}); return; }
          b.classList.add('contado'); this.$(`.fila-v [data-v=${v}]`).classList.add('ya'); Voz.toc(++n);
          this.di(l === 'é' ? 'La e. Lleva un acento de sombrero, pero sigue siendo la e.' : `La ${v}.`).then(() => { if (n === 5) res(); }).catch(() => {});
        }; });
        this.buscadas = () => n;
      }));
      this.di('Toca todas las vocales que encuentres.').catch(() => {}); await lista; Voz.bien();
      const vista = this.t.innerHTML;
      const ok = await this.quiz({ a: 3, r: 5, pregunta: '¿Cuántas vocales diferentes hay en murciélago?', bien: '¡Cinco! Las tiene todas, y no repite ninguna. ¡Qué palabra tan presumida!', dibuja: () => { this.t.innerHTML = vista; } });
      if (!ok) { this.t.innerHTML = vista; this.apunta(this.$('.fila-v')); await this.di('Mira arriba: a, e, i, o, u. ¡Son cinco! Las encontraste todas.'); }
      return ok;
    }
    premio(gano) {
      const [f, s] = gano ? ['#ffcf33', '#d99a1c'] : ['#8fd3e8', '#3b8ed0'];
      return { titulo: gano ? '¡Ganaste la pluma de oro!' : '¡Encontraste las cinco vocales!', voz: 'Con esto queda dicho todo, y lo que no, se dirá después. Encontraste las vocales, ¡y ya puedes buscarlas en tu nombre!',
        dibujo: `<svg class="vuela pluma-o" viewBox="0 0 320 170"><path d="M40 150Q90 40 290 14 262 118 96 134Z" fill="${f}"/><path d="M40 150Q120 70 290 14q-28 104-194 120Z" fill="${s}"/><path d="M24 164Q110 70 268 26" stroke="#142a5e" stroke-width="6" fill="none" stroke-linecap="round"/></svg>` };
    }
  }
  Lecciones.vocales = Vocales;
})();
