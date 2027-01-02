/* 1.º · Español · Rimas y trabalenguas */
(function () {
  const { azar, revuelve, cap } = Util, { letra, el, un } = Espanol;
  /* Grupos por sonido final: los distractores siempre salen de otro grupo */
  const G = [['gato', 'pato', 'dado', 'helado'], ['luna', 'cuna', 'lupa'], ['mesa', 'fresa', 'estrella', 'botella', 'vela'], ['rana', 'campana', 'casa', 'cama', 'mapa'], ['sol', 'caracol', 'flor', 'tambor', 'avión', 'camión', 'ratón', 'balón']];
  const PARES = [['gato', 'pato'], ['luna', 'cuna'], ['mesa', 'fresa'], ['rana', 'campana'], ['avión', 'camión'], ['flor', 'tambor'], ['sol', 'caracol'], ['estrella', 'botella'], ['dado', 'helado'], ['ratón', 'balón']];
  const FIN = { gato: 'ato', luna: 'una', mesa: 'esa', rana: 'ana', avión: 'ión', flor: 'or', sol: 'ol', estrella: 'ella', dado: 'ado', ratón: 'ón' };
  const otros = k => G.filter(g => !g.includes(k)).flat();
  const TRABA = [['Pepe pela papas para papá', 'p'], ['Mi mamá me mima mucho', 'm'], ['Tres tristes tigres tragaban trigo', 't'], ['Susi se seca si sale el sol', 's'], ['Lola lava la lona lila', 'l']];
  const ADIV = [['luna', 'Redonda salgo a brillar; de noche me ves pasar.'], ['gato', 'Tengo bigotes, sé maullar, y por los techos me gusta andar.'], ['pez', 'Vivo en el agua, no sé caminar; tengo escamas y sé nadar.'], ['abeja', 'De flor en flor me ves volar, y rica miel te voy a dar.'], ['caracol', 'Llevo mi casa sin descansar, y muy despacito sé avanzar.'], ['helado', 'Soy frío y dulce a más no poder, y si me da el sol, me echo a perder.']];
  const VERSO = [['La rana toca la', 'campana'], ['Bajo la luna duerme la', 'cuna'], ['El gato corre tras el', 'pato'], ['Con el sol sale el', 'caracol'], ['En el camión llevo un', 'balón'], ['En la mesa hay una', 'fresa']];
  class Rimas extends Espanol {
    static datos = { id: 'esp-rimas', personaje: 'esp', fondo: Escenarios.temaEspanol(['gato', 'pato', 'luna', 'cuna', 'sol']), etapas: ['Rimas', 'Trabalenguas', 'Adivinanzas', 'Práctica', 'Reto'], casi: Espanol.casi, geo: Espanol.geo,
      invita: '¿Quieres un reto? Un trabalenguas cada vez más rápido. Aviso que a mí se me traba el pico. Si no quieres, también está muy bien.' };
    par(a, b) { const c = k => { const f = FIN[a] || '', s = b && k.endsWith(f) ? f.length : 0; return `<div class="conjunto"><span class="dib">${dibujo(k)}</span><div class="palabra chica"><i>${k.slice(0, k.length - s)}</i><i class="v">${s ? k.slice(-s) : ''}</i></div></div>`; }; this.t.innerHTML = `<div class="ficha">${c(a)}${b ? c(b) : ''}</div>`; }
    async entrada() { this.portada('Rimas y trabalenguas', 'tambor'); await this.di('Yo hablo en rima sin querer… ¿Qué le vamos a hacer?'); this.explica(); await this.di('Hay palabras que suenan igual al final. ¡Parece que cantan!'); }
    partes() {
      return [
        { id: 'rimas', pregunta: () => { const [a, r] = this.nueva(PARES); return { r, pregunta: `¿Qué rima con ${a}?`, bien: `¡Eso! ${cap(a)} y ${r}. Riman.`, ops: this.opDibujos(r, otros(a)), ...this.leeOps(), dibuja: () => { this.t.innerHTML = `<span class="dib">${dibujo(a)}</span>`; } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Rimar es terminar con el mismo sonido.', como: 'Di las dos palabras en voz alta y escucha solamente el final.', normal: 'Escucha bien. Algo se repite… a ver si lo descubres.' });
            for (const [a, b] of m === 'normal' ? [PARES[0], PARES[3]] : [PARES[1]]) {
              this.par(a); this.apunta(this.$('.dib')); await this.di(cap(a) + '.'); this.par(a, b); await this.di(`${cap(b)}.`); const d = [...this.t.querySelectorAll('.dib')];
              if (m === 'como' || m === 'rapido') { this.texto.textContent = 'Toca los dibujos y escucha el final.'; await this.tocar(d, x => cap(x === d[0] ? a : b) + '.'); }
              this.apunta(this.$('.v')); await this.di(`${cap(a)}, ${b}. Las dos terminan igual.`); if (a === 'gato') await this.cambia();
            }
            await this.di('Cuando dos palabras terminan igual, decimos que riman.');
          } },
        { id: 'trabalenguas', pregunta: () => { const [f, r] = this.nueva(TRABA), l = [r, ...revuelve([...'pmtslbdfg'].filter(x => x !== r)).slice(0, 3)].sort(); return { r, pregunta: `${f}. ¿Con qué letra empiezan casi todas las palabras?`, escrito: '¿Con qué letra empiezan casi todas?', bien: `¡Correcto! Empiezan con ${letra(r)}.`, ops: l.map(x => [x, `<b class="solo">${x}</b>`]), leer: l.map(x => cap(letra(x)) + '.'), dibuja: () => { this.t.innerHTML = `<div class="frase">${f.split(' ').map(p => `<span>${p}</span>`).join('')}</div>`; } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Trabalenguas: palabras que hacen que la lengua se trabe, o sea, que se enrede.', como: 'Empieza muy despacito. Cuando ya te salga, lo dices más rápido.', normal: 'Un trabalenguas es una frase que enreda la lengua. Yo no los busco: ¡me encuentran!' });
            const [f, r] = TRABA[m === 'normal' ? 0 : 1]; this.t.innerHTML = `<div class="frase">${f.split(' ').map(p => `<span><em>${p[0]}</em>${p.slice(1)}</span>`).join('')}</div>`; const s = [...this.t.querySelectorAll('.frase span')]; this.apunta(s[0]);
            await this.di(f + '.', .85);
            if (m === 'como' || m === 'rapido') { this.texto.textContent = 'Toca cada palabra y repítela.'; await this.tocar(s, x => x.textContent + '.'); }
            await this.cambia(); this.apunta(this.$('em')); await this.di(`Se repite un sonido, el de la ${letra(r)}. Por eso se enreda la lengua.`);
          } },
        { id: 'adivinanzas', pregunta: () => { const [r, a] = this.nueva(ADIV); return { r, pregunta: `${a} ¿Qué es?`, escrito: '¿Qué es? Escucha y adivina.', bien: `¡Adivinaste! Es ${el(r)}.`, ops: this.opDibujos(r, ['mesa', 'camión', 'árbol', 'botella', 'casa', 'tren', 'dado', 'mochila']), dibuja: () => { this.t.innerHTML = '<div class="misterio">?</div>'; } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Una adivinanza es un juego: te digo pistas, y tú dices qué es.', como: 'Junta las pistas una por una, y piensa qué cosa las cumple todas.', normal: 'Las adivinanzas también riman. Y esconden algo, como mi portafolio.' });
            const [p1, p2, k] = m === 'normal' ? ['En el cielo voy a flotar,', 'y con lluvia te puedo mojar.', 'nube'] : ['Tengo ruedas y una vía,', 'llevo gente noche y día.', 'tren'];
            this.t.innerHTML = '<div class="misterio">?</div>'; this.apunta(this.$('.misterio')); await this.di(p1); await this.cambia(); await this.di(p2);
            this.piensa(); await this.di('¿Qué será, qué será?'); this.t.innerHTML = `<span class="dib">${dibujo(k)}</span>`; Voz.bien(); this.apunta(this.$('.dib')); await this.di(`¡Es ${el(k)}!`);
          } }
      ];
    }
    /* Di el nombre de cada dibujo para que no haya dudas */
    leeOps() { const l = this.ultimasOps; return l ? { leer: l.map(k => cap(k) + '.') } : {}; }
    opDibujos(r, o) { const x = super.opDibujos(r, o); this.ultimasOps = x.map(y => y[0]); return x; }
    async practica() {
      const v = [this.nueva(VERSO), this.nueva(VERSO)], sob = revuelve(['tren', 'nube', 'pez', 'dado']).slice(0, 2);
      await this.llenar({ html: v.map(([a, k]) => `<div class="verso-h"><span>${a}</span><i class="hueco-v foto" data-l="${k}"></i></div>`).join(''), piezas: revuelve([v[0][1], v[1][1], ...sob]).map(k => [k, dibujo(k)]), clase: 'fotos',
        dice: `Completa las rimas. ${v[0][0]}…`, bien: (k, h) => { const sig = v.find(x => x[1] !== k && this.$(`[data-l="${x[1]}"]:not(.lleno)`)); return sig ? `¡Rima! Ahora: ${sig[0]}…` : ''; }, mal: (k, h) => `${cap(k)} no rima ahí. ${v.find(x => x[1] === h.dataset.l)[0]}…` });
      this.festeja(); await this.di(`${v.map(x => x.join(' ')).join('. ')}. ¡Qué bonito suena!`);
    }
    async reto() {
      this.explicando = false; const f = 'Tres tristes tigres tragaban trigo en un trigal';
      for (const [i, [v, d]] of [[.75, 'Primero despacito. Escucha y repite.'], [1, 'Ahora normal. Escucha y repite.'], [1.3, '¡Y ahora rápido!']].entries()) {
        this.explica(); this.t.innerHTML = `<h2>${['Despacito', 'Normal', '¡Rápido!'][i]}</h2><div class="frase">${f.split(' ').map(p => `<span>${p}</span>`).join('')}</div><button class="grande" data-k="ya">¡Ya lo dije!</button>`;
        const b = this.botones(); (async () => { await this.di(d); await this.di(f + '.', v); })().catch(() => {}); await b;
      }
      const ok = await this.elegir('¿Cómo te salió?', '¿Cómo te salió? Aquí no hay respuesta mala.', '¡De corrido!', 'Me trabé'); this.festeja();
      await this.di(ok ? '¡Ni yo lo digo tan bien! Ya van tres veces que me muerdo el pico.' : '¡Bienvenido al club! Si se te traba la lengua, es que el trabalenguas funciona.'); return true;
    }
    premio(gano) { return { titulo: gano ? '¡Lengua campeona!' : '¡Ya sabes rimar!', voz: 'Lo que empieza se termina, y si suena igual, ¡rima! Busca hoy en tu casa dos cosas que rimen.', dibujo: this.medalla(gano, 'tambor') }; }
  }
  Lecciones.rimas = Rimas;
})();
