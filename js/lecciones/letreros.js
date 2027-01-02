/* 1.º · Español · Letreros y avisos */
(function () {
  const { revuelve, cap } = Util;
  const S = { l_salida: 'Salida: por aquí se sale', l_baño: 'Baño', l_basura: 'Basura: se tira aquí', l_silencio: 'Silencio: aquí se habla bajito', l_mojado: 'Cuidado: piso mojado', l_caliente: 'Cuidado: está caliente', l_alto: 'Alto: detente', l_cruce: 'Cuidado: cruzan niños' };
  const DICE = [['l_salida', 'Terminó la película y te quieres ir.'], ['l_baño', 'Tienes muchas ganas de hacer pipí.'], ['l_basura', 'Te comiste un plátano y traes la cáscara.'], ['l_silencio', 'Estás en un lugar donde todos leen calladitos.']];
  const CUIDA = [['l_mojado', 'Acaban de trapear, y te puedes resbalar.'], ['l_caliente', 'Hay una olla que quema.'], ['l_alto', 'Los coches tienen que detenerse por completo.'], ['l_cruce', 'Cerca de la escuela, los niños cruzan la calle.']];
  const CARTEL = [['Feria del libro', 'sábado', 'en la biblioteca', 'p_biblioteca'], ['Partido de futbol', 'domingo', 'en la cancha', 'balón'], ['Tarde de cuentos', 'viernes', 'en el patio', 'árbol'], ['Gran concierto', 'jueves', 'en la plaza', 'tambor']];
  const LUGAR = [[['p_biblioteca', 'l_silencio', 'la biblioteca'], ['p_bote', 'l_basura', 'el bote'], ['p_puerta', 'l_salida', 'la puerta']], [['p_piso', 'l_mojado', 'el piso recién trapeado'], ['p_olla', 'l_caliente', 'la olla'], ['p_calle', 'l_cruce', 'la calle de la escuela']]];
  class Letreros extends Espanol {
    static datos = { id: 'esp-letreros', personaje: 'esp', fondo: Escenarios.temaEspanol(['l_alto', 'l_basura', 'l_cruce', 'l_baño', 'l_mojado']), etapas: ['Letreros', 'Avisos', 'Carteles', 'Práctica', 'Reto'], casi: Espanol.casi, geo: Espanol.geo,
      invita: '¿Quieres un reto? Hacer tu propio cartel para invitar a una fiesta. Si no, también está muy bien.' };
    async entrada() { this.portada('Letreros y avisos', 'l_salida'); await this.di('Ayer entré por la salida y salí por la entrada. ¡Casi doy la vuelta al mundo!'); this.explica(); await this.di('Todo por no leer los letreros. Ellos nos hablan sin hacer ruido.'); }
    cartel([q, d, l, k], n = '') { return `<div class="cartel"><span class="dib">${dibujo(k)}</span><div><b data-p="0">${q}</b><p data-p="1">${d ? `El ${d}` : ''}</p><p data-p="2">${cap(l)}</p>${n ? `<small>Invita: ${n}</small>` : ''}</div></div>`; }
    async muestra(l, m) {
      if (m === 'como' || m === 'rapido') { this.t.innerHTML = `<div class="letreros">${l.map(k => `<button data-s="${k}">${dibujo(k)}</button>`).join('')}</div>`; this.di('Toca cada uno y te digo qué dice.').catch(() => {}); await this.tocar([...this.t.querySelectorAll('.letreros button')], x => S[x.dataset.s] + '.'); return; }
      for (const [i, k] of l.entries()) { this.t.innerHTML = `<span class="dib grande-d">${dibujo(k)}</span>`; if (i === 2) await this.cambia(); this.apunta(this.$('.dib')); await this.di(S[k] + '.'); }
    }
    partes() {
      const sit = (L, frase) => () => { const [r, p] = this.nueva(L); return { r, pregunta: `${p} ${frase}`, bien: `¡Ese es! ${S[r]}.`, ops: revuelve(L.map(x => x[0])).map(k => [k, `<span class="dib-op">${dibujo(k)}</span>`]), dibuja: () => { this.t.innerHTML = '<div class="misterio">?</div>'; } }; };
      return [
        { id: 'letreros', pregunta: sit(DICE, '¿Qué letrero buscas?'), explica: async m => { await this.arranque(m, { palabra: 'Un letrero es un texto cortito, puesto donde todos lo vean.', como: 'Mira primero el dibujo: te dice de qué trata. Luego la palabra.', normal: 'Mira estos letreros. Casi no tienen palabras, pero dicen mucho.' }); await this.muestra(DICE.map(x => x[0]), m); await this.di('Pocas palabras y un dibujo. ¡Yo debería hablar así!'); } },
        { id: 'avisos', pregunta: sit(CUIDA, '¿Qué aviso lo dice?'), explica: async m => { await this.arranque(m, { palabra: 'Un aviso te dice algo antes de que pase, para cuidarte.', como: 'Fíjate en el color y la forma. El amarillo con negro dice: ¡cuidado!', normal: 'Otros sirven para cuidarnos. ¿Notas algo igual en casi todos?' }); await this.muestra(CUIDA.map(x => x[0]), m); await this.di('Amarillo con negro quiere decir cuidado. Y el rojo de alto, que te detengas.'); } },
        { id: 'carteles', pregunta: () => { const c = this.nueva(CARTEL), i = this.nueva([0, 1, 2]), r = c[i]; return { r, pregunta: [`¿Qué va a haber el ${c[1]}?`, `¿Qué día es: ${c[0].toLowerCase()}?`, `¿Dónde es: ${c[0].toLowerCase()}?`][i], bien: `¡Muy bien! ${[`Habrá: ${c[0].toLowerCase()}`, `Es el ${r}`, `Es ${r}`][i]}.`, ...this.opTextos(r, CARTEL.map(x => x[i])), dibuja: () => { this.t.innerHTML = this.cartel(c); } }; },
          explica: async m => { await this.arranque(m, { palabra: 'Informar es contarle a la gente algo que necesita saber.', como: 'Busca tres cosas: qué es, qué día, y en qué lugar.', normal: 'Un cartel invita a la gente. Y tiene que decir tres cosas, o nadie llega.' });
            const c = CARTEL[m === 'normal' ? 0 : 2]; this.t.innerHTML = this.cartel(c); const p = [...this.t.querySelectorAll('[data-p]')], f = ['¿Qué es? ', '¿Cuándo? ', '¿Dónde? '];
            if (m === 'como' || m === 'rapido') { this.texto.textContent = 'Toca cada parte del cartel.'; await this.tocar(p, x => f[x.dataset.p] + x.textContent + '.'); }
            else for (const [i, x] of p.entries()) { this.apunta(x); x.classList.add('aqui'); await this.di(`${f[i]}${x.textContent}.`); x.classList.remove('aqui'); if (!i) await this.cambia(); }
            await this.di('Qué, cuándo y dónde. Con eso, ¡nadie se pierde la fiesta!'); } }
      ];
    }
    async practica(ronda) {
      const L = LUGAR[ronda]; await this.llenar({ html: `<div class="lugares">${L.map(([p, l]) => `<div><span class="dib">${dibujo(p)}</span><i class="hueco-v foto" data-l="${l}"></i></div>`).join('')}</div>`, piezas: revuelve(L.map(x => x[1])).map(k => [k, dibujo(k)]), clase: 'fotos',
        dice: `El viento tiró los letreros. ¿Cuál va en ${L[0][2]}?`, bien: k => { const i = L.findIndex(x => !this.$(`[data-l="${x[1]}"]`).classList.contains('lleno')); return i < 0 ? '' : `¡Ahí va! ¿Y cuál va en ${L[i][2]}?`; }, mal: k => `Ese dice: ${S[k].toLowerCase()}. Aquí no va.` });
      this.festeja(); await this.di('¡Cada letrero en su lugar!');
    }
    async reto() {
      this.explicando = false; const c = ['', '', '', 'helado'];
      const P = [['¿Qué vas a hacer?', [['Fiesta de helados', 'helado'], ['Carrera de tortugas', 'tortuga'], ['Noche de estrellas', 'estrella']]], ['¿Qué día?', [['viernes'], ['sábado'], ['domingo']]], ['¿En qué lugar?', [['en mi casa', 'casa'], ['en el parque', 'árbol'], ['en la escuela', 'mochila']]]];
      for (const [i, [h, o]] of P.entries()) {
        this.explica(); this.t.innerHTML = `<h2>${h}</h2><div class="opciones textos tres">${o.map(([x, k]) => `<button class="op" data-k="${x}">${k ? `<span class="dib-op">${dibujo(k)}</span>` : ''}<span>${cap(x)}</span></button>`).join('')}</div>`;
        const b = this.botones(); (async () => { await this.di(h); for (const [x] of o) await this.di(cap(x) + '.'); })().catch(() => {}); const k = await b; c[i] = k; if (!i) c[3] = o.find(x => x[0] === k)[1];
      }
      this.t.innerHTML = this.cartel(c, Espanol.nombre); Voz.bien(); this.festeja(); await this.di(`${c[0]}. El ${c[1]}, ${c[2]}. ¡Tu cartel dice qué, cuándo y dónde! Hazlo también en una hoja, con tus colores.`); await this.pausa(900); return true;
    }
    premio(gano) { return { titulo: gano ? '¡Hiciste tu cartel!' : '¡Ya lees letreros!', voz: 'Cuando salgas a la calle, busca tres letreros y di qué dicen. ¡Los letreros están en todas partes!', dibujo: this.medalla(gano, 'l_salida') }; }
  }
  Lecciones.letreros = Letreros;
})();
