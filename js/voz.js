/* Voz del dispositivo y efectos de sonido. Si no hay voz en español, la lección avanza por tiempo de lectura. */
(function () {
  const synth = window.speechSynthesis;
  let activa = true, voz = null, turno = 0, ctx = null;
  try { activa = localStorage.getItem('dem-voz') !== 'no'; } catch (e) {}

  function elegir() {
    if (!synth) return;
    const v = synth.getVoices().filter(x => /^es/i.test(x.lang));
    const puntos = x => (/^es[-_]MX/i.test(x.lang) ? 4 : /^es[-_](US|419)/i.test(x.lang) ? 3 : 0) + (x.localService ? 2 : 0);
    voz = v.sort((a, b) => puntos(b) - puntos(a))[0] || null;
  }
  if (synth) { elegir(); synth.addEventListener && synth.addEventListener('voiceschanged', elegir); }

  const espera = (texto, vel) => Math.max(900, texto.split(/\s+/).length * 390 + 350) / vel;

  /* Devuelve una promesa que se cumple al terminar de hablar (o al callar). */
  let terminar = null;
  function hablar(texto, vel = 1) {
    callar();
    const mio = ++turno;
    return new Promise(res => {
      let reloj;
      const fin = () => { if (mio !== turno) return; clearTimeout(reloj); terminar = null; res(); };
      terminar = () => { clearTimeout(reloj); res(); };
      if (!activa || !voz) { reloj = setTimeout(fin, espera(texto, vel)); return; }
      const u = new SpeechSynthesisUtterance(texto);
      u.voice = voz; u.lang = voz.lang; u.rate = .92 * vel; u.pitch = 1;
      u.onend = u.onerror = fin;
      window.__voz = u; // evita que algunos navegadores descarten la frase a la mitad
      reloj = setTimeout(fin, espera(texto, vel) * 2.2 + 1500);
      synth.speak(u);
    });
  }
  function callar() {
    turno++;
    if (synth && (synth.speaking || synth.pending)) synth.cancel();
    if (terminar) { const t = terminar; terminar = null; t(); }
  }

  /* iPhone y iPad solo permiten sonido después de un toque */
  addEventListener('pointerdown', () => {
    if (synth) { try { synth.speak(new SpeechSynthesisUtterance('')); } catch (e) {} }
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) {}
  }, { once: true, capture: true });

  function notas(lista, tipo = 'triangle') {
    if (!activa || !ctx) return;
    lista.forEach(([f, cuando, dur]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + cuando;
      o.type = tipo; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + .02);
    });
  }
  window.Voz = {
    hablar, callar,
    get activa() { return activa; },
    get disponible() { return !!voz; },
    alternar() { activa = !activa; callar(); try { localStorage.setItem('dem-voz', activa ? 'si' : 'no'); } catch (e) {} return activa; },
    toc: (n = 1) => notas([[300 + n * 42, 0, .16]]),
    bien: () => notas([[523, 0, .2], [659, .11, .2], [784, .22, .34]]),
    casi: () => notas([[330, 0, .2], [294, .15, .28]], 'sine'),
    fiesta: () => notas([[523, 0, .2], [659, .12, .2], [784, .24, .2], [1047, .36, .5], [784, .5, .2], [1047, .64, .6]])
  };
})();
