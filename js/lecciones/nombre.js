/* 1.º · Español · Mi nombre */
(function () {
  const { azar, revuelve, cap } = Util, { letra, sinAcento } = Espanol;
  const NOMBRES = ['Ana', 'Beto', 'Carla', 'Diego', 'Elena', 'Fátima', 'Hugo', 'Inés', 'Julia', 'Leo', 'Mateo', 'Nora', 'Omar', 'Pilar', 'Rosa', 'Sara', 'Tomás', 'Valentina'];
  const IGUALES = [['Mateo', 'Mónica'], ['Ana', 'Arturo'], ['Luis', 'Lola'], ['Sara', 'Sergio'], ['Rosa', 'Ramón'], ['Pilar', 'Pepe'], ['Carla', 'César']];
  class Nombre extends Espanol {
    static datos = { id: 'esp-nombre', personaje: 'esp', fondo: Escenarios.temaEspanol(['A', 'B', 'mochila', 'M', 'S']), etapas: ['La inicial', 'Largo y corto', 'Se parecen', 'Práctica', 'Reto'], casi: Espanol.casi, geo: Espanol.geo,
      invita: '¿Quieres un reto? Escribir tu nombre tú solo, sin ver ninguna pista. Si no, también está muy bien.' };
    get yo() { return Espanol.nombre || 'Luna'; }
    cartel(n, { marca = -1, hueco = -1 } = {}) { return `<div class="palabra gafete ${n.length > 7 ? 'larga' : ''}">${[...n].map((l, i) => i === hueco ? '<i class="hueco-v">&nbsp;</i>' : `<i class="${i === marca ? 'v' : ''}">${l}</i>`).join('')}</div>`; }
    opsNombres(l) { return { clase: 'textos', ops: l.map(n => [n, `<span>${n}</span>`]), leer: l.map(n => n + '.') }; }
    async entrada() {
      this.portada('Mi nombre', 'mochila');
      await this.di('Yo soy el Profesor Guajardo. Y usted es… usted es… ¡Caray, no me lo han presentado!');
      const e = this.escribe({ antes: '<strong class="dice">Me llamo</strong>', valor: Espanol.nombre.toLowerCase(), max: 11, salta: 'Ahora no' });
      this.di('¿Cómo te llamas? Escríbelo aquí. Puedes pedir ayuda a alguien mayor.').catch(() => {});
      const n = await e; Voz.callar(); if (n) Espanol.nombre = cap(n);
      this.t.innerHTML = this.cartel(this.yo); this.festeja();
      await this.di(n ? `¡Mucho gusto, ${this.yo}! ¡Qué nombre tan bien puesto!` : 'No hay problema. Usaremos el nombre Luna, que es muy bonito.');
      this.explica(); await this.di('Tu nombre dice quién eres, y qué cosas son tuyas.');
    }
    partes() {
      return [
        { id: 'inicial',
          pregunta: () => { const n = this.nueva(NOMBRES), r = n[0], l = [r, ...revuelve([...'ABCDEFHIJLMNOPRSTV'].filter(x => x !== r && sinAcento(x) !== sinAcento(r))).slice(0, 3)].sort();
            return { r, pregunta: `¿Con qué letra empieza ${n}?`, bien: `¡Muy bien! ${n} empieza con ${letra(r)} mayúscula.`, ops: l.map(x => [x, `<b class="solo">${x}</b>`]), leer: l.map(x => cap(letra(x)) + '.'), dibuja: () => { this.t.innerHTML = this.cartel(n, { hueco: 0 }); } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Mayúscula quiere decir letra grande. Y la inicial es la primera letra.', como: 'El truco es mirar solamente la primera letra, la de este lado.', normal: 'Mira estos nombres. Tienen algo igual… ¿qué será?' });
            const l = m === 'normal' ? ['Ana', 'Beto', 'Diego'] : ['Omar', 'Rosa'];
            for (const n of l) { this.t.innerHTML = this.cartel(n); this.apunta(this.$('.palabra')); await this.di(`${n}.`); }
            this.t.innerHTML = l.map(n => this.cartel(n, { marca: 0 })).join(''); this.piensa(); await this.di('¿Ya lo descubriste? ¡La primera letra es grande!');
            await this.cambia(); this.t.innerHTML = this.cartel(this.yo, { marca: 0 }); this.apunta(this.$('.v'));
            await this.di(`Los nombres de las personas empiezan con mayúscula. ${this.yo} empieza con ${letra(this.yo[0])}.`);
          } },
        { id: 'largo',
          pregunta: () => { const largo = this.nueva([true, false]), por = {}; revuelve(NOMBRES).forEach(n => { por[n.length] = por[n.length] || n; });
            const l = revuelve(Object.values(por)).slice(0, 4), o = [...l].sort((a, b) => a.length - b.length), r = largo ? o[3] : o[0];
            return { r, pregunta: `¿Cuál nombre es el más ${largo ? 'largo' : 'corto'}?`, bien: `¡Eso es! ${r} es el más ${largo ? 'largo' : 'corto'}: tiene ${r.length} letras.`, ...this.opsNombres(l), dibuja: () => { this.t.innerHTML = `<h2>${largo ? 'El más largo' : 'El más corto'}</h2>`; } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Largo es que tiene muchas letras. Corto es que tiene pocas.', como: 'Cuenta las letras con el dedo, una por una.', normal: 'Hay nombres largos, largos, largos… como mis discursos. Y otros cortitos.' });
            const [a, b] = m === 'normal' ? ['Valentina', 'Leo'] : ['Fátima', 'Ana'];
            for (const n of [a, b]) {
              this.t.innerHTML = this.cartel(n); const ls = [...this.t.querySelectorAll('.palabra i')]; this.apunta(this.$('.palabra')); await this.di(`${n}.`);
              if (m === 'como' || m === 'rapido') { this.texto.textContent = 'Toca cada letra.'; let k = 0; await this.tocar(ls, x => { if (!x.dataset.n) x.dataset.n = ++k; return cap(Util.NUM[x.dataset.n]) + '.'; }); }
              else { for (const [i, x] of ls.entries()) { x.classList.add('v'); Voz.toc(i + 1); await this.pausa(230); } }
              await this.di(`Tiene ${Util.NUM[n.length]} letras.`); if (n === a) await this.cambia();
            }
            this.t.innerHTML = this.cartel(a) + this.cartel(b); await this.di(`${a} es más largo que ${b}. Y los dos son igual de importantes.`);
          } },
        { id: 'se-parecen',
          pregunta: () => { const [n, r] = revuelve(this.nueva(IGUALES)), l = revuelve([r, ...revuelve(NOMBRES.filter(x => sinAcento(x[0]) !== sinAcento(r[0]))).slice(0, 3)]);
            return { r, pregunta: `¿Cuál nombre empieza igual que ${n}?`, bien: `¡Muy bien! ${n} y ${r} empiezan con ${letra(r[0])}.`, ...this.opsNombres(l), dibuja: () => { this.t.innerHTML = this.cartel(n, { marca: 0 }); } }; },
          explica: async m => {
            await this.arranque(m, { palabra: 'Parecerse es tener algo igual. Estos nombres tienen igual el principio.', como: 'Mira la primera letra de uno, y busca otra idéntica.', normal: 'Algunos nombres son como primos: se parecen en algo.' });
            const [a, b] = m === 'normal' ? ['Mateo', 'Mónica'] : ['Lola', 'Luis'];
            this.t.innerHTML = this.cartel(a, { marca: 0 }); this.apunta(this.$('.v')); await this.di(`${a} empieza con ${letra(a[0])}.`); await this.cambia();
            this.t.innerHTML = this.cartel(a, { marca: 0 }) + this.cartel(b, { marca: 0 }); const v = this.t.querySelectorAll('.v'); this.apunta(v[1]); await this.di(`Y ${b}, también empieza con ${letra(b[0])}.`);
            this.festeja(); await this.di('¡Empiezan igual! Son primos de letra.');
          } }
      ];
    }
    /* Ordenar las letras del nombre */
    async practica(ronda) {
      const n = ronda ? this.nueva(NOMBRES.filter(x => x.length > 3 && x.length < 7 && x !== this.yo)) : this.yo, L = [...n];
      await this.llenar({
        html: `${ronda ? '' : `<small class="modelo">${n}</small>`}<div class="palabra gafete ${n.length > 7 ? 'larga' : ''}">${L.map(l => `<i class="hueco-v" data-l="${l}"></i>`).join('')}</div>`,
        piezas: revuelve(L).map(l => [l, `<b>${l}</b>`]), clase: 'letras',
        dice: ronda ? `Ahora el de alguien de tu salón: ${n}. Pon las letras en orden.` : `Las letras de ${n} se cayeron del gafete. Ponlas en orden.`,
        bien: l => cap(letra(l)) + '.', mal: (k, h) => `Esa es la ${letra(k)}. Busca la ${letra(h.dataset.l)}${h.dataset.l !== h.dataset.l.toLowerCase() ? ' mayúscula' : ''}.`
      });
      this.festeja(); await this.di(`¡${n}! Letra por letra.`);
    }
    async reto() {
      this.explicando = false; const n = this.yo; this.portada('Ponle tu nombre', 'mochila'); await this.di(`Esta mochila no tiene dueño. Escribe ${n} tú solo, para que no se pierda.`, undefined, 'Escribe el nombre tú solo.');
      for (let i = 0; i < 2; i++) {
        const v = await this.escribe({ antes: `<span class="dib chico">${dibujo('mochila')}</span>`, max: 12 }), ok = sinAcento(v) === sinAcento(n);
        this.t.innerHTML = `<div class="conjunto"><span class="dib">${dibujo('mochila')}</span>${this.cartel(n, { marca: 0 })}</div>`;
        if (ok) { Voz.bien(); this.festeja(); await this.di(`¡${n}! Esta mochila ya tiene dueño.`); return true; }
        Voz.casi(); this.apunta(this.$('.palabra')); await this.di(i ? 'Así se escribe. Practícalo en tu cuaderno y sale solito.' : 'Casi. Míralo bien, letra por letra… y vuelve a intentarlo.'); await this.pausa(900);
      }
      return false;
    }
    premio(gano) { return { titulo: gano ? '¡Firmaste tu mochila!' : '¡Ya conoces tu nombre!', voz: 'Ahora busca tu nombre en tus cuadernos. ¡Y fíjate qué letras comparte con los de tu familia!', dibujo: this.medalla(gano, 'mochila') }; }
  }
  Lecciones.nombre = Nombre;
})();
