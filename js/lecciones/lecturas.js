/* 1.º · Español · Lecturas: fábulas de Esopo contadas con palabras propias.
   Leer -> preguntas -> por qué -> lo importante -> línea de tiempo -> resumen -> mapa de ideas */
(function () {
  const { revuelve, cap } = Util;
  const ORDEN = ['Primero', 'Después', 'Luego', 'Al final'];
  function lectura(C) {
    class Lectura extends Espanol {
      static datos = { id: 'esp-' + C.id, personaje: 'esp', fondo: C.fondo, etapas: ['La lectura', 'Por qué', 'Lo importante', 'Ordenar', 'Mapa'], casi: Espanol.casi, geo: Espanol.geo,
        invita: '¿Quieres un reto? Hacer un mapa de ideas con todo el cuento. Si no, también está muy bien.' };
      pagina(i, letrero = '') { const [, x] = C.paginas[i]; this.t.innerHTML = `<div class="pagina"><div class="escena-c">${escena(C.id + (i + 1))}</div><p>${x}</p>${letrero}<span class="num">${i + 1} de 4</span></div>`; }
      async leer(modo, vel) {
        for (let i = 0; i < 4; i++) {
          if (i === 2) { await this.cambia(); }
          if (modo === 'escuchar') { this.pagina(i); this.secreto = true; try { await this.di(C.paginas[i][1], vel, 'Escucha y sigue las palabras con la vista.'); } finally { this.secreto = false; } await this.pausa(350); }
          else {
            this.pagina(i, `<div class="dos"><button class="grande" data-k="ya">Ya la leí</button><button class="grande claro" id="leemelo">Léemela</button></div>`); const b = this.botones();
            this.$('#leemelo').onclick = () => { this.di(C.paginas[i][1]).catch(() => {}); };
            this.di(modo === 'voz' ? (i ? 'Sigue leyendo en voz alta.' : 'Lee en voz alta. Yo te escucho, no te corrijo.') : (i ? 'Sigue leyendo en silencio.' : 'Lee en silencio, para ti.')).catch(() => {}); await b;
          }
        }
      }
      /* Permite volver al texto mientras contesta (solo al aprender, no en el examen) */
      base(html) {
        this.t.innerHTML = `${html}${this.conLibro ? '<button class="releer">Ver el cuento</button>' : ''}`; if (!this.conLibro) return;
        this.$('.releer').onclick = () => {
          const d = document.createElement('div'); d.className = 'libro'; d.innerHTML = `<button class="grande claro">Cerrar el cuento</button>${C.paginas.map(([, x], i) => `<div>${escena(C.id + (i + 1))}<p>${x}</p></div>`).join('')}`; d.firstChild.onclick = () => d.remove(); this.t.append(d);
        };
      }
      async entrada() {
        this.t.innerHTML = `<div class="portada"><h2>${C.titulo}</h2><p class="nota">Fábula de Esopo</p><div class="ficha">${C.quienes.map(k => `<span class="dib">${dibujo(k)}</span>`).join('')}</div></div>`;
        await this.di(C.hola); this.explica();
        this.t.innerHTML = `<h2>¿Cómo quieres leer?</h2><div class="opciones textos tres">${[['escuchar', 'Escuchar'], ['voz', 'Leer en voz alta'], ['silencio', 'Leer en silencio']].map(([k, x]) => `<button class="op" data-k="${k}"><span>${x}</span></button>`).join('')}</div>`;
        const b = this.botones(); this.di('¿Cómo quieres leer? ¿Escuchar el cuento, leerlo en voz alta, o leerlo en silencio?').catch(() => {}); this.modo = await b; this.conLibro = true;
      }
      examen() { this.conLibro = false; return super.examen(); }
      partes() {
        const texto = L => () => { const [pregunta, r, o] = this.nueva(L); return { r, pregunta, bien: `¡Muy bien! ${cap(r)}.`, ...this.opTextos(r, o), dibuja: () => this.base(`<h2 class="pregunta-t">${pregunta}</h2>`) }; };
        return [
          { id: 'lectura', pregunta: () => { const [pregunta, r, o, bien] = this.nueva(C.literal); return { r, pregunta, bien: '¡Eso es! ' + bien, ops: this.opDibujos(r, o), dibuja: () => this.base(`<h2 class="pregunta-t">${pregunta}</h2>`) }; },
            explica: async m => {
              if (m !== 'normal') await this.arranque(m, { palabra: C.palabra, como: 'Mientras escuchas, pregúntate: ¿quién es?, ¿dónde está?, ¿qué pasó?', normal: '' }); else await this.di('Presta atención: quién sale, dónde están y qué pasa.');
              await this.leer(m === 'normal' ? this.modo || 'escuchar' : 'escuchar', m === 'normal' ? undefined : .85); await this.di('Y colorín, colorado… ahora vamos a pensar.');
            } },
          { id: 'por-que', pregunta: texto(C.porque), explica: async m => {
            await this.arranque(m, { palabra: 'Por qué pregunta la razón: lo que hizo que algo pasara.', como: 'Busca qué pasó justo antes. Ahí suele estar la razón.', normal: 'En los cuentos, las cosas no pasan nada más porque sí. Una provoca a la otra.' });
            for (const [i, x] of C.causa.entries()) { this.t.innerHTML = `<div class="pagina"><div class="escena-c">${escena(C.id + x[0])}</div><p>${x[1]}</p></div>`; this.apunta(this.$('.escena-c')); await this.di(x[1]); if (!i) { await this.cambia(); this.piensa(); await this.di('¿Y eso qué provocó?'); } }
            this.explica(); await this.di('Una cosa fue la razón de la otra.');
          } },
          { id: 'importante', pregunta: () => { const r = this.nueva(C.si); return { r, pregunta: '¿Qué es lo más importante del cuento?', bien: `¡Exacto! ${r}. Sin eso, el cuento cambia.`, ...this.opTextos(r, C.no), dibuja: () => this.base('<h2 class="pregunta-t">¿Qué es lo más importante?</h2>') }; },
            explica: async m => {
              await this.arranque(m, { palabra: 'Un detalle es una cosita que adorna el cuento.', como: 'Quítalo en tu mente. Si el cuento sigue igual, era un detalle.', normal: 'No hay que repetir todo el cuento. Hay que encontrar lo importante.' });
              this.t.innerHTML = `<div class="tarjetas"><span>${C.no[0]}</span><span>${C.si[0]}</span></div>`; const [a, b] = this.t.querySelectorAll('.tarjetas span');
              this.apunta(a); a.classList.add('aqui'); await this.di(`${C.no[0]}. ¿Y si lo quito? El cuento sigue igual. Era un detalle.`); a.className = 'mal'; await this.cambia();
              this.apunta(b); b.classList.add('aqui'); await this.di(`${C.si[0]}. Si quito esto… ¡ya no hay cuento! Es importante.`); b.className = 'bien';
            } }
        ];
      }
      async practica(ronda) {
        if (!ronda) {
          await this.llenar({ html: `<div class="linea">${ORDEN.map((o, i) => `<div><small>${o}</small><i class="hueco-v" data-l="${i + 1}"></i></div>`).join('')}</div>`, piezas: revuelve([1, 2, 3, 4]).map(i => [i, escena(C.id + i)]), clase: 'escenas',
            dice: 'Esta es una línea de tiempo. ¿Qué pasó primero?', bien: k => k < 4 ? ['¿Y después?', '¿Qué pasó luego?', '¿Y al final?'][k - 1] : '', mal: () => 'Eso pasó en otro momento. Recuerda el cuento.' });
          this.festeja(); await this.di('¡En orden! Así se cuenta una historia.'); return;
        }
        const P = revuelve([...C.resumen.map((x, i) => [i + 1, x]), [9, C.sobra]]);
        await this.llenar({ html: `<div class="resumen-c">${['Primero', 'Después', 'Al final'].map((o, i) => `<div><small>${o}</small><i class="hueco-v" data-l="${i + 1}"></i></div>`).join('')}</div>`, piezas: P.map(([k, x]) => [k, `<span>${x}</span>`, x]), clase: 'frases',
          dice: 'Ahora el resumen: el cuento completo, en tres frases. Una sobra.', bien: k => k < 3 ? ['¿Y después?', '¿Y al final?'][k - 1] : '', mal: k => k === '9' ? 'Eso es un detalle. El resumen solo lleva lo importante.' : 'Esa va en otro lugar. ¿Qué pasó antes?' });
        this.festeja(); await this.di(`Primero, ${C.resumen[0].toLowerCase()} Después, ${C.resumen[1].toLowerCase()} Al final, ${C.resumen[2].toLowerCase()}`);
      }
      async reto() {
        const R = C.mapa, e = await this.llenar({ html: `<div class="mapa-i"><strong>${C.titulo}</strong>${R.map(([n, k]) => `<div><small>${n}</small><i class="hueco-v foto" data-l="${k}"></i></div>`).join('')}</div>`, piezas: revuelve([...R.map(x => x[1]), 'cama', 'camión']).map(k => [k, dibujo(k)]), clase: 'fotos',
          dice: `Un mapa de ideas junta todo en una hoja. ${R[0][2]}`, bien: k => { const i = R.findIndex(x => !this.$(`[data-l="${x[1]}"]`).classList.contains('lleno')); return i < 0 ? '' : `${R.find(x => x[1] === k)[3]} ${R[i][2]}`; }, mal: (k, h) => `Ese no. ${R.find(x => x[1] === h.dataset.l)[2]}` });
        this.festeja(); await this.di(`${C.ensena} ¡Tu mapa quedó completo!`); await this.pausa(800); return e <= 2;
      }
      premio(gano) { return { titulo: gano ? '¡Mapa completo!' : '¡Cuento comprendido!', voz: 'Ahora cuéntaselo a alguien con tus propias palabras: primero, después y al final.', dibujo: this.medalla(gano, C.quienes[1]) }; }
    }
    Lecciones[C.id] = Lectura;
  }

  lectura({
    id: 'liebre', titulo: 'La liebre y la tortuga', fondo: Escenarios.campoLiebre, quienes: ['liebre', 'tortuga'], palabra: 'Una carrera es para ver quién llega primero. Y la meta es el lugar donde termina.',
    hola: 'Este cuento es viejísimo. ¡Más viejo que mi portafolio! Lo contaba un señor llamado Esopo.',
    paginas: [['', 'Una liebre se reía de la tortuga porque era lenta. La tortuga le dijo: «Te reto a una carrera».'], ['', 'Empezó la carrera. La liebre corrió tan rápido que dejó muy atrás a la tortuga.'], ['', 'La liebre creyó que ya había ganado y se durmió junto a un nopal. La tortuga siguió, paso a paso.'], ['', 'Cuando la liebre despertó, corrió y corrió. ¡Pero la tortuga ya estaba en la meta!']],
    literal: [['¿Junto a qué se durmió la liebre?', 'nopal', ['árbol', 'casa', 'cama'], 'Se durmió junto a un nopal.'], ['¿Quién llegó primero a la meta?', 'tortuga', ['liebre', 'ratón', 'pato'], 'Llegó primero la tortuga.'], ['¿Quién se reía al principio?', 'liebre', ['tortuga', 'león', 'rana'], 'Se reía la liebre.']],
    porque: [['¿Por qué ganó la tortuga?', 'Porque no dejó de avanzar', ['Porque era más rápida', 'Porque hizo trampa', 'Porque alguien la cargó']], ['¿Por qué se durmió la liebre?', 'Porque creyó que ya había ganado', ['Porque ya era de noche', 'Porque estaba enferma', 'Porque se lo pidió la tortuga']], ['¿Cómo se sintió la liebre al final?', 'Sorprendida', ['Con frío', 'Con hambre', 'Aburrida']]],
    causa: [[3, 'La liebre se confió y se durmió.'], [4, 'Por eso, la tortuga llegó primero.']],
    si: ['La tortuga ganó porque no se detuvo', 'La liebre se confió y perdió la carrera'], no: ['Había un nopal en el camino', 'Ese día hacía sol', 'La liebre tenía orejas largas', 'La meta tenía cuadritos'],
    resumen: ['La liebre y la tortuga hicieron una carrera.', 'La liebre se confió y se durmió.', 'La tortuga no se detuvo y ganó.'], sobra: 'Las flores del nopal eran rosas.',
    mapa: [['¿Quién gana?', 'tortuga', '¿Quién gana la carrera?', 'Gana la tortuga.'], ['¿Dónde?', 'nopal', '¿Qué había en el campo?', 'En el campo, junto al nopal.'], ['¿Qué pasó?', 'i_siesta', '¿Cuál fue el error de la liebre?', 'La liebre se durmió.'], ['Enseñanza', 'i_medalla', '¿Cuál es el premio por no rendirse?', 'No te rindas.']],
    ensena: 'Este cuento enseña a no burlarse, y a avanzar paso a paso.'
  });
  lectura({
    id: 'leon', titulo: 'El león y el ratón', fondo: Escenarios.selvaLeon, quienes: ['león', 'ratón'], palabra: 'Atrapar es agarrar a alguien y no dejarlo ir. Y liberar es lo contrario: dejarlo salir.',
    hola: 'Otro cuento del señor Esopo. Sale alguien muy grande y alguien muy chiquito. ¡Como yo y mi paciencia!',
    paginas: [['', 'Un ratón despertó a un león que dormía la siesta. El león, enojado, lo atrapó con su pata.'], ['', '«Déjame ir, y un día te ayudaré», dijo el ratón. El león se rio, pero lo soltó.'], ['', 'Días después, el león cayó en una red. Rugió muy fuerte, pero no podía salir.'], ['', 'El ratón lo oyó, mordió las cuerdas y lo liberó. ¡Desde entonces son amigos!']],
    literal: [['¿En qué quedó atrapado el león?', 'red', ['cama', 'casa', 'mochila'], 'Quedó atrapado en una red.'], ['¿Quién mordió las cuerdas?', 'ratón', ['pato', 'tortuga', 'león'], 'Las mordió el ratón.'], ['¿Quién rugió muy fuerte?', 'león', ['ratón', 'oso', 'gato'], 'Rugió el león.']],
    porque: [['¿Por qué ayudó el ratón al león?', 'Porque el león lo había dejado ir', ['Porque quería queso', 'Porque se equivocó de animal', 'Porque el león le pagó']], ['¿Por qué rugió el león?', 'Porque no podía salir de la red', ['Porque estaba cantando', 'Porque tenía sueño', 'Porque vio a un pato']], ['¿Cómo se sintió el león al final?', 'Agradecido', ['Aburrido', 'Con frío', 'Con hambre']]],
    causa: [[2, 'El león dejó ir al ratón.'], [4, 'Por eso, el ratón quiso ayudarlo.']],
    si: ['El ratón salvó al león, aunque era pequeño', 'El león soltó al ratón, y después recibió su ayuda'], no: ['El árbol tenía frutas rojas', 'El ratón tenía orejas grandes', 'El león tenía mucha melena', 'El cielo estaba amarillo'],
    resumen: ['El león atrapó a un ratón y lo dejó ir.', 'El león cayó en una red.', 'El ratón rompió la red y lo salvó.'], sobra: 'El ratón tenía orejas grandes.',
    mapa: [['¿Quién ayuda?', 'ratón', '¿Quién ayuda al león?', 'Ayuda el ratón.'], ['¿Dónde?', 'árbol', '¿Qué había en el lugar donde vivían?', 'En la selva, entre los árboles.'], ['Problema', 'red', '¿Cuál fue el problema del león?', 'Cayó en una red.'], ['Enseñanza', 'i_corazon', '¿Qué nació entre ellos?', 'Una amistad.']],
    ensena: 'Este cuento enseña que ser amable vale la pena, y que hasta el más pequeño puede ayudar.'
  });
})();
