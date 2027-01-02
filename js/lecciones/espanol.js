/* Lo que comparten las lecciones de Español */
(function () {
  const LETRA = { a: 'a', b: 'be grande', c: 'ce', d: 'de', e: 'e', f: 'efe', g: 'ge', h: 'hache', i: 'i', j: 'jota', k: 'ka', l: 'ele', m: 'eme', n: 'ene', ñ: 'eñe', o: 'o', p: 'pe', q: 'cu', r: 'erre', s: 'ese', t: 'te', u: 'u', v: 've chica', w: 'doble u', x: 'equis', y: 'ye', z: 'zeta' };
  const AC = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
  const sinAcento = s => [...s.toLowerCase()].map(l => AC[l] || l).join('');
  const FEM = ['abeja', 'iguana', 'uva', 'estrella', 'isla', 'flor', 'luz', 'luna', 'mesa', 'nube', 'rana', 'cuna', 'fresa', 'campana', 'botella', 'lupa', 'vela', 'casa', 'cama', 'mochila', 'liebre', 'tortuga', 'red', 'meta'];
  class Espanol extends Leccion {
    static geo = { alto: 340, i: 78, d: 162, y: 212 };
    static casi = 'Casi, casi. Yo también me enredo, ¡y eso que soy profesor!';
    static letra = l => LETRA[sinAcento(l)];
    static sinAcento = sinAcento;
    static un = k => (FEM.includes(k) ? 'una ' : 'un ') + k;
    static el = k => (FEM.includes(k) ? 'la ' : 'el ') + k;
    /* El nombre se guarda solo en este dispositivo */
    static get nombre() { try { return localStorage.getItem('dem-nombre') || ''; } catch (e) { return ''; } }
    static set nombre(n) { try { localStorage.setItem('dem-nombre', n); } catch (e) {} }
    medalla(gano, k) { return `<div class="premio vuela">${dibujo(k)}${gano ? `<span>${dibujo('i_medalla')}</span>` : ''}</div>`; }
    portada(titulo, k) { this.t.innerHTML = `<div class="portada"><h2>${titulo}</h2><span class="dib">${dibujo(k)}</span></div>`; }
    /* Frase de arranque según lo que el niño dijo que no entendió */
    async arranque(m, { palabra, como, normal }) { this.explica(); await this.di(m === 'palabra' ? palabra : m === 'rapido' ? 'Otra vez, con toda la calma del mundo.' : m === 'como' ? como : normal); }
  }
  window.Espanol = Espanol;
})();
