/* 1.º · Español · Describir cosas */
(function () {
  const { revuelve, cap } = Util, { el } = Espanol;
  const COSAS = [['sol', 'Es amarillo, redondo y muy brillante.'], ['fresa', 'Es roja, pequeña y tiene puntitos.'], ['nube', 'Es blanca, suave, y flota en el cielo.'], ['elote', 'Es amarillo, alargado, y tiene muchos granos.'], ['balón', 'Es redondo, y es blanco con negro.']];
  const VIVOS = [['tortuga', 'Tiene caparazón y camina muy despacio.'], ['liebre', 'Tiene las orejas largas y corre muy rápido.'], ['león', 'Tiene melena y ruge muy fuerte.'], ['abeja', 'Tiene alas y rayas, y hace miel.'], ['rana', 'Es verde, salta mucho y dice croac.'], ['pato', 'Tiene pico, sabe nadar y dice cuac.']];
  const COMO = [['luna', 'redonda', ['cuadrada', 'peluda', 'con ruedas']], ['oso', 'peludo', ['transparente', 'de metal', 'con alas']], ['helado', 'frío', ['caliente', 'peludo', 'ruidoso']], ['tren', 'largo', ['dulce', 'peludo', 'mojado']], ['campana', 'ruidosa', ['dulce', 'peluda', 'con plumas']]];
  const ARMA = [['oso', ['grande', 'peludo', 'café'], ['azul', 'de papel']], ['fresa', ['roja', 'dulce', 'pequeña'], ['peluda', 'con ruedas']], ['tren', ['largo', 'pesado', 'ruidoso'], ['dulce', 'con plumas']], ['tortuga', ['lenta', 'tranquila', 'verde'], ['cuadrada', 'con ruedas']]];
  const QUIEN = [['caracol', ['Soy pequeño.', 'Camino muy despacio.', 'Llevo mi casa en la espalda.']], ['elote', ['Me puedes comer.', 'Soy alargado.', 'Tengo granos amarillos y hojas verdes.']], ['campana', ['Estoy en lo alto.', 'Soy de metal.', 'Cuando me mueven, digo din, don.']], ['murciélago', ['Tengo alas, pero no soy un pájaro.', 'Salgo de noche.', 'Duermo de cabeza.']]];
  class Describir extends Espanol {
    static datos = { id: 'esp-describir', personaje: 'esp', fondo: Escenarios.temaEspanol(['fresa', 'nube', 'tortuga', 'oso', 'elote']), etapas: ['Las cosas', 'Los animales', '¿Cómo es?', 'Práctica', 'Reto'], casi: Espanol.casi, geo: Espanol.geo,
      invita: '¿Quieres un reto? Alguien misterioso te dará pistas, y tienes que descubrirlo con las menos posibles. Si no, también está muy bien.' };
    async entrada() { this.portada('Describir cosas', 'mochila'); await this.di('Perdí una cosa. ¿Cómo era? Pues era… así, mire… como una cosa.'); this.piensa(); await this.di('Así nadie la va a encontrar. Hay que decir cómo es. ¡Hay que describirla!'); }
    misterio(r, pista, lista, fin) { return { r, pregunta: `${pista} ¿Qué es?`, bien: fin, ops: this.opDibujos(r, lista), dibuja: () => { this.t.innerHTML = '<div class="misterio">?</div>'; } }; }
    async pistas(k, l, tocan) {
      this.t.innerHTML = `<div class="ficha"><span class="dib">${dibujo(k)}</span><div class="etiquetas">${l.map(x => `<span class="${tocan ? '' : 'oculta'}">${x}</span>`).join('')}</div></div>`; const e = [...this.t.querySelectorAll('.etiquetas span')];
      this.apunta(this.$('.dib')); await this.di(`Mira ${el(k)}.`);
      if (tocan) { this.texto.textContent = 'Toca cada palabra.'; await this.tocar(e, x => cap(x.textContent) + '.'); } else for (const x of e) { x.classList.remove('oculta'); this.apunta(x); await this.di(cap(x.textContent) + '.'); }
    }
    partes() {
      const toca = m => m === 'como' || m === 'rapido';
      return [
        { id: 'cosas', pregunta: () => { const [r, p] = this.nueva(COSAS); return this.misterio(r, p, ['gato', 'camión', 'casa', 'árbol', 'pez', 'mochila', 'cama', 'faro'], `¡Eso es! Es ${el(r)}.`); },
          explica: async m => { await this.arranque(m, { palabra: 'Describir es decir cómo es algo, para que otro se lo imagine.', como: 'Hazte tres preguntas: ¿de qué color es?, ¿qué forma tiene?, ¿es grande o pequeño?', normal: 'Para describir una cosa, di su color, su forma y su tamaño.' });
            await this.pistas(...(m === 'normal' ? ['uva', ['morada', 'redonda', 'pequeña']] : ['queso', ['amarillo', 'con agujeros', 'suave']]), toca(m)); await this.cambia(); await this.di('Color, forma y tamaño. ¡Con eso, cualquiera se la imagina!'); } },
        { id: 'animales', pregunta: () => { const [r, p] = this.nueva(VIVOS); return this.misterio(r, p, [...VIVOS.map(x => x[0]), 'oso', 'pez'], `¡Muy bien! Es ${el(r)}.`); },
          explica: async m => { await this.arranque(m, { palabra: 'Un ser vivo nace, crece y se mueve o se alimenta. Los animales son seres vivos.', como: 'Piensa qué tiene en el cuerpo y qué sabe hacer.', normal: 'A los animales los describimos por lo que tienen, y por lo que hacen.' });
            await this.pistas(...(m === 'normal' ? ['gato', ['tiene bigotes', 'tiene cola', 'dice miau']] : ['ratón', ['tiene orejas grandes', 'es pequeño', 'come queso']]), toca(m)); await this.cambia(); await this.di('Lo que tiene y lo que hace. ¡Listo, descrito y sin enredos!'); } },
        { id: 'como-es', pregunta: () => { const [k, r, o] = this.nueva(COMO); return { r, pregunta: `¿Cómo es ${el(k)}?`, bien: `¡Sí! ${cap(el(k))} es ${r}.`.replace(/es con/, 'está con'), ...this.opTextos(r, o), dibuja: () => { this.t.innerHTML = `<span class="dib">${dibujo(k)}</span>`; } }; },
          explica: async m => { await this.arranque(m, { palabra: 'Las palabras que dicen cómo es algo son como etiquetas.', como: 'Mira el dibujo y pregúntate: ¿esta palabra le queda, o no le queda?', normal: 'Hay palabras que le quedan a una cosa… y otras que no le quedan ni por equivocación.' });
            const [k, si, no] = m === 'normal' ? ['dado', 'duro', 'peludo'] : ['estrella', 'brillante', 'mojada'];
            this.t.innerHTML = `<div class="conjunto"><span class="dib">${dibujo(k)}</span><div class="etiquetas fila"><span>${si}</span><span>${no}</span></div></div>`; const [a, b] = this.t.querySelectorAll('.etiquetas span');
            this.apunta(a); await this.di(`¿${cap(el(k))} es ${si}? Sí, le queda.`); a.classList.add('bien'); await this.cambia(); this.apunta(b); await this.di(`¿Es ${no}? ¡No, no, no! Eso sería otra cosa.`); b.classList.add('mal'); await this.di(`${cap(el(k))} es ${si}.`); } }
      ];
    }
    async practica() {
      const [k, si, no] = this.nueva(ARMA), P = revuelve([...si.map(x => ['si', x]), ...no.map(x => ['no', x])]);
      await this.llenar({ html: `<div class="conjunto"><span class="dib">${dibujo(k)}</span><div class="etiquetas fila">${si.map(() => '<i class="hueco-v" data-l="si"></i>').join('')}</div></div>`, piezas: P.map(([c, x]) => [c, `<span>${x}</span>`, cap(x) + '.']), clase: 'palabras',
        dice: `Ponle tres etiquetas: ¿cómo es ${el(k)}?`, bien: () => '¡Le queda!', mal: (c, h, i) => `¿${cap(P[i][1])}? No, así no es ${el(k)}.` });
      this.festeja(); await this.di(`${cap(el(k))} es ${si[0]}, ${si[1]} y ${si[2]}. ¡Hasta con los ojos cerrados lo veo!`);
    }
    async reto() {
      this.explicando = false; const [r, l] = this.nueva(QUIEN), o = revuelve([r, ...revuelve(['tortuga', 'abeja', 'pan', 'tambor', 'pez', 'estrella', 'ratón', 'vela']).slice(0, 5)]); let n = 0;
      this.t.innerHTML = `<h2>¿Quién soy?</h2><div class="etiquetas fila pistas"></div><div class="galeria">${o.map(k => `<button class="op" data-k="${k}" ${k === r ? 'data-ok="1"' : ''}>${dibujo(k)}</button>`).join('')}</div><button class="grande claro" id="otra-pista">Otra pista</button>`;
      const da = antes => { const p = l[n++]; this.$('.pistas').insertAdjacentHTML('beforeend', `<span>${p}</span>`); if (n === l.length) this.$('#otra-pista').disabled = true; this.di(antes + p).catch(() => {}); };
      const fin = this.w(new Promise(res => this.t.querySelectorAll('.galeria .op').forEach(b => { b.onclick = () => { if (b.dataset.k === r) { b.classList.add('si'); res(); return; } b.disabled = true; b.classList.add('no'); Voz.casi(); n < l.length ? da('No soy yo. Otra pista: ') : this.di('No soy yo. Lee otra vez mis pistas.').catch(() => {}); }; })));
      this.$('#otra-pista').onclick = () => da(''); this.piensa(); da('Adivina con pocas pistas. '); await fin; Voz.bien(); this.festeja(); const mal = this.t.querySelectorAll('.galeria .no').length;
      await this.di(`¡Sí! Es ${el(r)}. ${n === 1 ? '¡Y con una sola pista!' : `Lo lograste con ${Util.NUM[n]} pistas.`}`); return mal < 2;
    }
    premio(gano) { return { titulo: gano ? '¡Detective de pistas!' : '¡Ya sabes describir!', voz: 'Juega en tu casa: describe algo sin decir su nombre, y que tu familia adivine qué es.', dibujo: this.medalla(gano, 'lupa') }; }
  }
  Lecciones.describir = Describir;
})();
