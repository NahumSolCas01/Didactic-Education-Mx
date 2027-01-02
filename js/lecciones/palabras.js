/* 1.º · Español · Palabras y dictado: primero se conoce la palabra, luego se escribe */
(function () {
  const { revuelve, cap, NUM } = Util, { el, sinAcento } = Espanol;
  /* palabra: [qué es, frase para el dictado] */
  const P = {
    nido: ['Es la casita que hacen los pájaros para sus huevos.', 'El pájaro duerme en su nido.'], faro: ['Es una torre con una luz que guía a los barcos.', 'El barco vio la luz del faro.'], lupa: ['Es un lente que hace ver más grandes las cosas.', 'Miro la hormiga con mi lupa.'],
    mapa: ['Es un dibujo que te ayuda a encontrar un lugar.', 'El tesoro está en el mapa.'], vela: ['Es una barra de cera que da luz cuando alguien mayor la enciende.', 'Se fue la luz y prendimos una vela.'], balón: ['Es una pelota grande para jugar.', 'Metí un gol con el balón.']
  };
  const MAS = { luna: 'La luna sale de noche.', gato: 'Mi gato toma leche.', sol: 'Hoy salió el sol.', mesa: 'Pon el plato en la mesa.', pan: 'Me gusta el pan dulce.', rana: 'La rana salta en el lago.' };
  const TODAS = Object.keys(P), frase = k => P[k] ? P[k][1] : MAS[k];
  /* Letras de la palabra correcta que faltan o están cambiadas en la que escribió el niño */
  function fallas(buena, suya) {
    const a = [...buena], b = [...suya], t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    const mal = new Set(a.keys()); let i = 0, j = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { mal.delete(i); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++; }
    return mal;
  }
  class Palabras extends Espanol {
    static datos = { id: 'esp-palabras', personaje: 'esp', fondo: Escenarios.temaEspanol(['nido', 'faro', 'lupa', 'mapa', 'vela']), etapas: ['Conocer', 'Más palabras', 'Usarlas', 'Dictado', 'Reto'], casi: Espanol.casi, geo: Espanol.geo,
      invita: '¿Quieres un reto? Un dictado de diez palabras, como los grandes. Si no, también está muy bien.' };
    async entrada() { this.portada('Palabras y dictado', 'lupa'); await this.di('Hoy traigo el portafolio lleno de palabras nuevas. ¡Por fin encontré algo en él!'); this.explica(); await this.di('Primero las conocemos. Después te las dicto y tú las escribes.'); }
    async conoce(l, m) {
      for (const [i, k] of l.entries()) {
        this.t.innerHTML = `<div class="conjunto"><span class="dib">${dibujo(k)}</span><div class="palabra"><i>${k}</i></div></div>`; if (i === 1) await this.cambia(); this.apunta(this.$('.dib'));
        if (m === 'como' || m === 'rapido') { this.texto.textContent = 'Toca el dibujo.'; await this.tocar([this.$('.dib')], () => `${cap(k)}.`); } else await this.di(`${cap(k)}.`);
        await this.di(P[k][0]); this.apunta(this.$('.palabra')); await this.di(P[k][1]);
      }
    }
    partes() {
      const def = l => () => { const r = this.nueva(l); return { r, pregunta: `${P[r][0]} ¿Qué es?`, bien: `¡Exacto! Es ${el(r)}.`, ops: this.opDibujos(r, TODAS), dibuja: () => { this.t.innerHTML = '<div class="misterio">?</div>'; } }; };
      const A = TODAS.slice(0, 3), B = TODAS.slice(3);
      return [
        { id: 'conocer', pregunta: def(A), explica: async m => { await this.arranque(m, { palabra: 'El significado de una palabra es lo que quiere decir.', como: 'Mira el dibujo, escucha para qué sirve, y repite la palabra en voz alta.', normal: 'Aquí van tres. Mira el dibujo y escucha qué quiere decir cada una.' }); await this.conoce(A, m); await this.di('Nido, faro y lupa. ¡Ya son tuyas!'); } },
        { id: 'mas', pregunta: def(B), explica: async m => { await this.arranque(m, { palabra: 'Si una palabra no la conoces, pregunta: ¿qué quiere decir? ¡Preguntar es de sabios!', como: 'Piensa para qué se usa cada cosa. Así se queda en la memoria.', normal: 'Y otras tres, que venían hasta el fondo.' }); await this.conoce(B, m); await this.di('Mapa, vela y balón. ¡El portafolio ya pesa menos!'); } },
        { id: 'usarlas', pregunta: () => { const r = this.nueva(TODAS), f = frase(r).replace(new RegExp(r + '\\.$'), '…'); return { r, pregunta: `¿Qué palabra falta? ${f}`, bien: `¡Muy bien! ${frase(r)}`, ops: this.opDibujos(r, TODAS), dibuja: () => { this.t.innerHTML = `<div class="frase suelta">${f.replace('…', '<i class="hueco-v">&nbsp;</i>')}</div>`; } }; },
          explica: async m => { await this.arranque(m, { palabra: 'Una frase es un grupo de palabras que dice algo completo.', como: 'Prueba cada palabra en el hueco. Solo una suena con sentido.', normal: 'Una palabra guardada no sirve de nada. ¡Hay que usarla!' });
            for (const k of m === 'normal' ? ['mapa', 'nido'] : ['lupa']) { this.t.innerHTML = `<div class="conjunto"><span class="dib">${dibujo(k)}</span><div class="frase suelta">${frase(k).replace(k, `<b>${k}</b>`)}</div></div>`; this.apunta(this.$('.frase b')); await this.di(frase(k)); if (k === 'mapa') await this.cambia(); }
            await this.di('Cuando usas una palabra, ya no se te olvida.'); } }
      ];
    }
    /* Dictado completo. Devuelve las palabras que costaron trabajo. */
    async dictado(l, modo) {
      const suyas = []; this.explicando = false;
      for (const [i, k] of l.entries()) {
        this.explica(); this.secreto = true; const dice = `Palabra ${NUM[i + 1]}. ${cap(k)}. ${frase(k)} ${cap(k)}.`, pide = `Palabra ${i + 1} de ${l.length}: escucha y escribe.`, dib = `<span class="dib chico">${dibujo(k)}</span>`;
        try {
          let e; if (modo === 'teclado') e = this.escribe({ antes: dib, max: 10 }); else { this.t.innerHTML = `<div class="cuaderno"><span class="dib">${dibujo(k)}</span><b>${i + 1}</b></div><button class="grande" data-k="ya">Ya la escribí</button>`; e = this.botones(); }
          this.di(dice, .9, pide).catch(() => {}); suyas.push(await e);
        } finally { this.secreto = false; Voz.callar(); }
      }
      return this.compara(l, modo === 'teclado' ? suyas : null);
    }
    async compara(l, suyas) {
      this.explica();
      this.t.innerHTML = `<div class="compara ${l.length > 5 ? 'muchas' : ''} ${suyas ? 'dos-c' : ''}">${l.map((k, i) => `<button data-i="${i}" aria-pressed="false"><em>${i + 1}</em>${suyas ? `<span class="suya">${suyas[i]}</span>` : ''}<span class="buena">${[...k].map(x => `<i>${x}</i>`).join('')}</span></button>`).join('')}</div><button class="grande" id="compara-ya">${suyas ? 'Revisar' : 'Listo'}</button>`;
      const b = [...this.t.querySelectorAll('.compara button')]; b.forEach(x => { x.onclick = () => { x.setAttribute('aria-pressed', x.classList.toggle('distinta')); Voz.toc(2); }; });
      const ya = this.w(new Promise(res => { this.$('#compara-ya').onclick = res; }));
      this.di(suyas ? 'Así se escriben. Compara la tuya con la mía, y toca las que sean distintas.' : 'Así se escriben. Compara con tu cuaderno, y toca las que te salieron distintas.').catch(() => {}); await ya; Voz.callar();
      if (!suyas) { const m = b.filter(x => x.classList.contains('distinta')).map(x => l[x.dataset.i]); await this.di(m.length ? 'Gracias por revisar con cuidado. Eso también es aprender.' : '¡Todas bien! Y revisadas por ti.'); return m; }
      const mal = [], vio = b.every((x, i) => x.classList.contains('distinta') === (l[i] !== suyas[i]));
      b.forEach((x, i) => { x.disabled = true; x.classList.remove('distinta'); if (l[i] === suyas[i]) x.classList.add('bien'); else { mal.push(i); x.classList.add('mal'); const f = fallas(l[i], suyas[i]); x.querySelectorAll('.buena i').forEach((y, j) => y.classList.toggle('falla', f.has(j))); } });
      this.$('#compara-ya').remove(); if (!mal.length) { Voz.bien(); this.festeja(); }
      await this.di(mal.length ? (vio ? '¡Qué buen ojo! Encontraste todas las distintas.' : 'Mira: marqué las letras que hay que cuidar.') : '¡Todas correctas!');
      for (const i of mal.slice(0, 3)) { this.apunta(b[i]); b[i].classList.add('aqui'); await this.di(sinAcento(l[i]) === sinAcento(suyas[i]) ? `En ${l[i]}, las letras están bien. Solo hay que cuidar el acento.` : `Fíjate en ${l[i]}. Mira las letras marcadas.`); b[i].classList.remove('aqui'); }
      await this.pausa(700); return mal.map(i => l[i]);
    }
    async comoEscribe() { return await this.elegir('¿Dónde quieres escribir?', '¿Dónde quieres escribir? ¿En tu cuaderno, o con el teclado?', 'En mi cuaderno', 'Con el teclado') ? 'cuaderno' : 'teclado'; }
    /* Primera ronda: dictado de cinco. Segunda: solo las que costaron trabajo. */
    async practica(ronda) {
      if (!ronda) {
        const antes = ((Avance.leer()[this.D.id] || {}).dictado || []).filter(k => frase(k)), l = [...new Set([...antes, ...revuelve(TODAS)])].slice(0, 5);
        this.modo = await this.comoEscribe(); await this.di(this.modo === 'cuaderno' ? 'Ten listos tu cuaderno y tu lápiz. Vamos sin prisa.' : 'Muy bien. Las letras están en orden, de la a a la zeta. El acento se pone después de la vocal.');
        this.malas = await this.dictado(revuelve(l), this.modo);
      } else if (this.malas.length) {
        await this.di('Ahora escribimos otra vez las que costaron trabajo. Así se quedan.'); this.malas = await this.dictado(this.malas.slice(0, 3), this.modo);
        await this.di(this.malas.length ? 'Otro día las volvemos a practicar.' : '¡Ahora sí, todas bien!');
      }
      Avance.guardar(this.D.id, { dictado: this.malas });
    }
    async reto() {
      const l = [...TODAS, ...revuelve(Object.keys(MAS)).slice(0, 4)], modo = await this.comoEscribe(), m = await this.dictado(revuelve(l), modo);
      Avance.guardar(this.D.id, { dictado: [...new Set([...(this.malas || []), ...m])] }); this.festeja(); await this.di(m.length ? 'Diez palabras escritas. ¡Qué aguante! Las difíciles las guardo para otro día.' : '¡Diez de diez! Te presto mi portafolio cuando quieras.'); return m.length <= 2;
    }
    premio(gano) { return { titulo: gano ? '¡Dictado de diez!' : '¡Seis palabras nuevas!', voz: 'Hoy usa una de estas palabras al platicar con tu familia. ¡Las palabras se cuidan usándolas!', dibujo: this.medalla(gano, 'lupa') }; }
  }
  Lecciones.palabras = Palabras;
})();
