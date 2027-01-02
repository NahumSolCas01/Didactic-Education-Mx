/* 1.º · Español · Leer de izquierda a derecha */
(function () {
  const { azar, revuelve, cap, NUM } = Util;
  const FRASES = ['El gato toma leche', 'La rana salta mucho', 'Mi mamá hace pan', 'Un pez nada solo', 'Hoy comemos elote asado'];
  const CUENTA = ['Veo la luna', 'El oso duerme', 'La abeja busca una flor', 'Mi gato es gris', 'El tren va muy lejos'];
  const VERSOS = [['Sale el sol,', 'canta el gallo,', 'abro un ojo', '¡y me desmayo!'], ['Cae la lluvia,', 'salta el sapo,', 'corre el pato', 'sin su zapato.']];
  const COLOR = [['rojo', '#ff8fa3'], ['amarillo', '#ffc93a'], ['verde', '#8ddb94'], ['azul', '#7fd0ea']];
  class Renglon extends Espanol {
    static datos = { id: 'esp-renglon', personaje: 'esp', fondo: Escenarios.temaEspanol(['isla', 'tren', 'gato', 'pan', 'sol']), etapas: ['De lado a lado', 'Hacia abajo', 'Espacios', 'Práctica', 'Reto'], casi: Espanol.casi, geo: Espanol.geo,
      invita: '¿Quieres un reto? Leer un verso completo, palabra por palabra, sin perder el camino. Si no, también está muy bien.' };
    frase(f) { return `<div class="frase">${f.split(' ').map(p => `<span>${p}</span>`).join('')}</div>`; }
    async lee1(sel = '.frase span') { for (const x of this.t.querySelectorAll(sel)) { x.classList.add('aqui'); this.apunta(x); await this.di(x.textContent.replace(/[¡!,.]/g, '')); x.classList.remove('aqui'); x.classList.add('leida'); } }
    verso(v, c) { return `<div class="verso">${v.map((r, i) => `<p style="--c:${c[i][1]}"><span>${r}</span></p>`).join('')}</div>`; }
    async entrada() {
      this.portada('Leer de izquierda a derecha', 'tren');
      await this.di('Ayer leí el periódico al revés. ¡Decía que el gato paseaba a la señora!');
      this.explica(); await this.di('Resulta que las palabras tienen un camino. Si te sales, no se entiende nada.');
    }
    partes() {
      return [
        { id: 'de-lado', pregunta: () => { const f = this.nueva(FRASES), l = f.split(' '), pri = this.nueva(['primero', 'al final']) === 'primero', r = pri ? l[0] : l[l.length - 1], o = revuelve(l);
            return { r, pregunta: `¿Qué palabra se lee ${pri ? 'primero' : 'al final'}?`, bien: `¡Muy bien! Se lee ${pri ? 'primero' : 'al final'}: ${r}.`, clase: 'textos', ops: o.map(x => [x, `<span>${x}</span>`]), leer: o.map(x => cap(x) + '.'), dibuja: () => { this.t.innerHTML = this.frase(f); } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Izquierda es este lado, donde empieza el renglón. Derecha es el otro, donde termina.', como: 'Pon tu dedo en la primera palabra, y muévelo hacia el otro lado.', normal: 'Un renglón es como una vía de tren. Empieza de un lado, y corre hacia el otro.' });
            this.t.innerHTML = `<span class="dib chico tren-va">${dibujo('tren')}</span>${this.frase(m === 'normal' ? 'La luna brilla mucho' : 'Mi perro come pan')}`;
            const f = [...this.t.querySelectorAll('.frase span')]; this.apunta(f[0]); await this.di('Se empieza aquí, a la izquierda.');
            if (m === 'como' || m === 'rapido') { this.texto.textContent = 'Toca las palabras en orden.'; await this.tocar(f, x => x.textContent + '.'); } else await this.lee1();
            await this.cambia(); this.apunta(f[f.length - 1]); await this.di('Y se termina acá, a la derecha.');
          } },
        { id: 'hacia-abajo', pregunta: () => { const v = this.nueva(VERSOS), c = revuelve(COLOR), t = this.nueva(['primero', 'al final', 'sigue']), i = t === 'primero' ? 0 : t === 'al final' ? 3 : azar(1, 2), r = c[i][0];
            return { r, pregunta: t === 'sigue' ? `¿Qué renglón se lee después del ${c[i - 1][0]}?` : `¿Qué renglón se lee ${t}?`, bien: `¡Así es! Se lee ${t === 'sigue' ? 'después ' : t + ' '}el ${r}.`, ops: COLOR.map(x => [x[0], `<i class="color" style="background:${x[1]}"></i><span>${x[0]}</span>`]), leer: COLOR.map(x => cap(x[0]) + '.'), dibuja: () => { this.t.innerHTML = this.verso(v, c); } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Un renglón es una fila de palabras, acostadita.', como: 'Cuando se acaba un renglón, baja un escalón y vuelve a empezar a la izquierda.', normal: '¿Y cuando se acaba el renglón? No, no se cae uno del libro. ¡Se baja al siguiente!' });
            this.t.innerHTML = this.verso(VERSOS[m === 'normal' ? 0 : 1], COLOR); const p = [...this.t.querySelectorAll('.verso p')];
            if (m === 'como' || m === 'rapido') { this.texto.textContent = 'Toca los renglones, de arriba hacia abajo.'; await this.tocar(p, x => x.textContent); }
            else for (const x of p) { x.classList.add('aqui'); this.apunta(x); await this.di(x.textContent); x.classList.remove('aqui'); }
            await this.di('De arriba hacia abajo, como quien baja una escalera.');
          } },
        { id: 'espacios', pregunta: () => { const f = this.nueva(CUENTA), r = f.split(' ').length; return { r, pregunta: '¿Cuántas palabras hay en este renglón?', bien: `¡Correcto! Hay ${NUM[r]} palabras.`, dibuja: () => { this.t.innerHTML = this.frase(f); } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'El espacio es el huequito vacío entre una palabra y otra.', como: 'Cada vez que veas un huequito, ahí empieza otra palabra.', normal: 'Las palabras son buenas vecinas: cada una vive en su casa, con un espacio en medio.' });
            const f = m === 'normal' ? 'Mi tren es azul' : 'Ana come uvas'; this.t.innerHTML = this.frase(f); await this.di(`${f}.`);
            const s = [...this.t.querySelectorAll('.frase span')]; s.forEach(x => x.classList.add('casita'));
            if (m === 'como' || m === 'rapido') { let k = 0; this.texto.textContent = 'Toca cada palabra para contarla.'; await this.tocar(s, x => { x.dataset.n = x.dataset.n || ++k; return cap(NUM[x.dataset.n]) + '.'; }); }
            else for (const [i, x] of s.entries()) { this.apunta(x); x.classList.add('aqui'); Voz.toc(i + 1); await this.di(cap(NUM[i + 1]) + '.'); }
            await this.di(`Son ${NUM[s.length]} palabras, cada una en su casa.`);
          } }
      ];
    }
    async practica(ronda) {
      const f = this.nueva(ronda ? ['La abeja busca una flor', 'El tren va muy lejos', 'Hoy veo dos estrellas blancas'] : FRASES.slice(0, 4)), l = f.split(' ');
      await this.llenar({ html: `<div class="frase huecos">${l.map(p => `<i class="hueco-v" data-l="${p}"></i>`).join('')}</div>`, piezas: revuelve(l).map(p => [p, `<span>${p}</span>`, cap(p) + '.']), clase: 'palabras',
        dice: `${ronda ? 'Otra, un poquito más larga.' : 'Se me revolvieron las palabras.'} Ordénalas: ${f}.`, escrito: 'Ordena la frase que escuchas.', bien: p => cap(p) + '.', mal: k => `Esa dice ${k}. Todavía no le toca. Escucha: ${f}.` });
      this.festeja(); await this.di(`${f}. ¡Derechito, por su camino!`);
    }
    async reto() {
      this.explicando = false; this.explica(); const v = this.nueva(VERSOS); let n = 0, mal = 0;
      this.t.innerHTML = `<div class="verso toca">${v.map((r, i) => `<p style="--c:${COLOR[i][1]}">${r.split(' ').map(p => `<button data-ord="${n++}">${p}</button>`).join(' ')}</p>`).join('')}</div>`;
      const b = [...this.t.querySelectorAll('.verso button')]; let va = 0;
      const fin = this.w(new Promise(res => b.forEach((x, i) => { x.onclick = () => {
        if (i < va) return; if (i !== va) { mal++; Voz.casi(); x.classList.remove('no'); void x.offsetWidth; x.classList.add('no'); this.di('Esa todavía no. Vuelve a la última que tocaste.').catch(() => {}); return; }
        va++; x.classList.add('contado'); Voz.toc(va % 10); this.di(x.textContent.replace(/[¡!,.]/g, '')).then(() => { if (va === b.length) res(); }).catch(() => {}); if (va === b.length) setTimeout(res, 1500);
      }; })));
      this.di('Toca todas las palabras en el orden en que se leen. ¡Sin salirte del camino!').catch(() => {}); await fin; Voz.bien(); this.festeja(); await this.di(v.join(' ')); return mal < 3;
    }
    premio(gano) { return { titulo: gano ? '¡No te saliste de la vía!' : '¡Ya conoces el camino!', voz: 'De izquierda a derecha, y de arriba hacia abajo. Cuando alguien te lea un cuento, sigue las palabras con tu dedo.', dibujo: this.medalla(gano, 'tren') }; }
  }
  Lecciones.renglon = Renglon;
})();
