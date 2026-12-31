/* Fondos temáticos en SVG. */
(function () {
  const papel = (x, y, w, h, rot, color, dentro, cls = '') =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="${cls}"><path d="M8 10H${w + 8}V${h + 10}H8Z" fill="#062a2e" opacity=".45"/><path d="M0 0H${w}V${h}H0Z" fill="${color}"/>${dentro}<circle cx="${w / 2}" cy="9" r="8" fill="#e0417f"/><circle cx="${w / 2 - 2}" cy="7" r="2.5" fill="#ffc2d8"/></g></g>`;
  const engrane = (x, y, r, col, cls = '', n = 10) =>
    `<g transform="translate(${x} ${y})"><g class="${cls}">${Array.from({ length: n }, (_, i) => `<rect x="${-r * .16}" y="${-r * 1.2}" width="${r * .32}" height="${r * .5}" rx="${r * .06}" fill="${col}" transform="rotate(${i * 360 / n})"/>`).join('')}<circle r="${r}" fill="${col}"/><circle r="${r * .62}" fill="#000" opacity=".14"/><circle r="${r * .3}" fill="#0b3a3e"/></g></g>`;
  const t = (x, y, s, f, txt, x2 = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="Grandstander,Andika,sans-serif" font-weight="800" ${x2}>${txt}</text>`;
  const maquina = (esc = 1) => `<g transform="scale(${esc})" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linejoin="round"><path d="M0 0 Q-60 -60 -150 -40 Q-130 -10 -110 0 Q-90 0 -84 16 Q-62 6 -52 24 Q-30 8 0 14Z" fill="#f1d9a0"/><path d="M0 0 Q60 -60 150 -40 Q130 -10 110 0 Q90 0 84 16 Q62 6 52 24 Q30 8 0 14Z" fill="#e3c587"/><path d="M0 4 L-110 0 M0 4 L-84 16 M0 4 L110 0 M0 4 L84 16 M0 8 L-52 24 M0 8 L52 24"/><path d="M-14 0 H14 L8 54 H-8Z" fill="#b3743a"/><path d="M-8 54 L-24 84 H24 L8 54Z" fill="#f1d9a0"/></g>`;

  function mural() {
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1600" height="900" fill="#14585c"/>
      <g stroke="#1b676b" stroke-width="3">${[150, 300, 450, 600].map(y => `<path d="M0 ${y}H1600"/>`).join('')}</g>
      ${papel(40, 40, 230, 170, -7, '#f3e3b8', `<g transform="translate(116 84) scale(.66)">${maquina()}</g>`, 'mece')}
      ${papel(20, 262, 190, 200, 5, '#8fd3e8', `<path d="M14 120 Q40 70 80 92 T170 60 V180 H14Z" fill="#7dbb5b"/><path d="M26 160 Q70 100 100 138 T160 84" stroke="#b3263e" stroke-width="5" fill="none" stroke-dasharray="4 11" stroke-linecap="round"/><path d="M152 74 l16 16 m0 -16 l-16 16" stroke="#b3263e" stroke-width="6" stroke-linecap="round"/>`)}
      ${papel(286, 24, 170, 120, 4, '#23344f', t(20, 56, 30, '#fff', '2+2=4') + t(24, 98, 26, '#ffd166', '7−3=4'), 'mece lento')}
      ${papel(500, 6, 150, 130, -4, '#fff', `<rect x="12" y="22" width="126" height="82" fill="#f7a35c"/><path d="M12 104 V92 H28 V78 H44 V64 H58 V48 H92 V64 H106 V78 H122 V92 H138 V104Z" fill="#8a4a2c"/><path d="M68 48 H82 V104 H68Z" fill="#b9703f"/><circle cx="118" cy="42" r="10" fill="#fff1b8"/>`)}
      ${papel(905, 10, 190, 120, 3, '#f9d9e4', `<g stroke="#8a3b5c" stroke-width="2">${[40, 52, 64, 76, 88].map(y => `<path d="M12 ${y}H178"/>`).join('')}</g><g fill="#5b2140"><ellipse cx="44" cy="82" rx="9" ry="7"/><path d="M50 82V44h4v38Z"/><ellipse cx="88" cy="70" rx="9" ry="7"/><path d="M94 70V32h4v38Z"/><ellipse cx="134" cy="76" rx="9" ry="7"/><path d="M140 76V38h22v7h-18v31Z"/></g>`, 'mece')}
      ${papel(1140, 26, 170, 170, -5, '#dff0c8', `<path d="M86 156 V54" stroke="#4d8f2a" stroke-width="6"/><path d="M86 120 Q30 116 28 74 Q80 74 86 120Z M86 96 Q140 92 146 48 Q92 50 86 96Z" fill="#5fae3a"/><path d="M42 82 Q66 96 84 118 M134 58 Q108 74 88 94" stroke="#3b7a22" stroke-width="3" fill="none"/>`)}
      ${papel(1350, 40, 210, 160, 6, '#ffc93a', t(20, 82, 60, '#7b2d59', 'A') + t(76, 104, 52, '#2f5fc4', 'ñ') + t(134, 84, 56, '#b3263e', 'e'), 'mece lento')}
      ${papel(1392, 250, 190, 190, -4, '#23344f', `<g fill="none" stroke="#5fd6c0" stroke-width="5" stroke-linecap="round"><path d="M22 50 H70 V100 H122 V46 H166 M22 146 H96 V120"/></g><g fill="#ffd166"><circle cx="22" cy="50" r="8"/><circle cx="166" cy="46" r="8"/><circle cx="22" cy="146" r="8"/></g><rect x="112" y="116" width="48" height="42" rx="6" fill="#e0417f"/>`)}
      ${papel(262, 470, 150, 120, -5, '#fff', `<path d="M12 22H138V106H12Z" fill="#8fd3e8"/><path d="M12 106 L56 50 H82 L138 106Z" fill="#7b4a5e"/><path d="M56 50 H82 L90 62 L78 58 L70 68 L60 58 L48 62Z" fill="#fff"/><path d="M66 48 q-14 -14 2 -20 q18 0 8 20Z" fill="#dfe6ea"/>`)}
      ${papel(560, 455, 190, 110, 3, '#23344f', t(18, 52, 30, '#8fd3e8', '5, 10, 15') + `<path d="M22 84 H166" stroke="#fff" stroke-width="4"/>` + [22, 58, 94, 130, 166].map(x => `<path d="M${x} 76V92" stroke="#fff" stroke-width="4"/>`).join(''), 'mece lento')}
      ${papel(872, 470, 140, 120, -4, '#ffe08a', `<g transform="translate(70 68)" fill="none" stroke="#a5532a" stroke-width="5"><circle r="34"/><path d="M0 -44V44M-44 0H44"/></g><path d="M70 40 l9 28 l-9 -6 l-9 6Z" fill="#b3263e"/>`)}
      ${papel(1150, 455, 170, 120, 5, '#dff0c8', `<path d="M20 90 Q48 30 84 72 T150 44" fill="none" stroke="#d6336c" stroke-width="5"/><g fill="#f0609a"><ellipse cx="66" cy="58" rx="16" ry="10"/><ellipse cx="116" cy="70" rx="16" ry="10"/></g>`, 'mece')}
      <g fill="none" stroke="#e0417f" stroke-width="3.5"><path d="M155 49 Q270 100 371 33 T575 15 M1000 19 Q1110 80 1225 35 T1455 49 M110 271 Q90 190 155 49 M1487 259 Q1520 160 1455 49"/></g>
      ${engrane(740, 36, 38, '#f6b03c', 'gira')}${engrane(817, 58, 27, '#2bb3ad', 'gira rev', 8)}
      <g class="avion"><path d="M0 0 L74 -24 L30 22 L24 6Z" fill="#fff"/><path d="M24 6 L74 -24 L30 22Z" fill="#c9dfe6"/></g>
      <path d="M0 758 H1600 V900 H0Z" fill="#a8562c"/><path d="M0 758 H1600 V778 H0Z" fill="#d97b3d"/>
      <g stroke="#8f4522" stroke-width="4" fill="none"><path d="M0 820 Q400 806 800 822 T1600 816 M0 862 Q500 876 900 858 T1600 868"/></g>
    </svg>`;
  }

  function taller(extra = '') {
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb65c"/><stop offset="1" stop-color="#ffe3a6"/></linearGradient></defs>
      <rect width="1600" height="900" fill="#7b3346"/>
      <g fill="#6c2a3c">${Array.from({ length: 26 }, (_, i) => `<rect x="${(i * 173) % 1600}" y="${60 + (i % 7) * 96}" width="92" height="30" rx="4"/>`).join('')}</g>
      <g transform="translate(90 120)"><path d="M-16 470 V150 A150 150 0 0 1 284 150 V470Z" fill="#4c1a2b"/><path d="M0 456 V150 A134 134 0 0 1 268 150 V456Z" fill="url(#cielo)"/><circle cx="196" cy="150" r="34" fill="#fff4cf"/><path d="M0 330 Q70 250 140 310 T268 280 V456 H0Z" fill="#c98a4b"/><path d="M0 390 Q90 330 170 380 T268 360 V456 H0Z" fill="#8f9a45"/><path d="M52 372 v-54 h20 v-20 l14 -16 l14 16 v20 h34 v54Z" fill="#a5532a"/><path d="M134 18 V456 M0 236 H268" stroke="#4c1a2b" stroke-width="11"/></g>
      <g transform="translate(1210 210)"><rect width="330" height="18" rx="5" fill="#d97b3d"/><rect y="170" width="330" height="18" rx="5" fill="#d97b3d"/>
        <path d="M20 0 V-64 H62 V0Z" fill="#2bb3ad"/><path d="M28 -64 h26 v-14 h-26Z" fill="#8a5a2c"/><path d="M76 0 V-88 H100 V0Z" fill="#b3263e"/><path d="M102 0 V-76 H122 V0Z" fill="#f6b03c"/><path d="M124 0 V-94 H150 V0Z" fill="#2f5fc4"/><path d="M190 0 q-14 -44 22 -58 v-22 h22 v22 q36 14 22 58Z" fill="#e3c587"/><circle cx="294" cy="-28" r="28" fill="#4f9d4a"/><path d="M272 -40 q20 -18 34 6 q-4 20 -20 16Z" fill="#8fd3e8"/>
        <path d="M28 170 l20 -72 h50 l20 72Z" fill="#e0417f"/><path d="M54 98 l-14 -56 M72 98 V34 M90 98 l18 -54" stroke="#f3e3b8" stroke-width="8" stroke-linecap="round"/><g transform="translate(220 170)"><path d="M-60 0 H70 V-100 H-60Z" fill="#4c1a2b"/><g stroke="#e3c587" stroke-width="5"><path d="M-50 -76 H60 M-50 -50 H60 M-50 -24 H60"/></g>${[[-34, -76, '#f6b03c'], [-14, -76, '#f6b03c'], [40, -76, '#f6b03c'], [-34, -50, '#2bb3ad'], [22, -50, '#2bb3ad'], [44, -50, '#2bb3ad'], [-34, -24, '#e0417f'], [-14, -24, '#e0417f'], [6, -24, '#e0417f']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="10" fill="${f}"/>`).join('')}</g></g>
      <path d="M800 0 V44" stroke="#e3c587" stroke-width="4"/><g transform="translate(800 84)"><g class="mece">${maquina(1.05)}</g></g>
      ${engrane(480, 60, 46, '#d97b3d', 'gira')}${engrane(566, 104, 34, '#f6b03c', 'gira rev', 9)}${engrane(1130, 74, 40, '#2bb3ad', 'gira rev')}
      ${extra}
      <path d="M0 720 H1600 V900 H0Z" fill="#5a2233"/><path d="M0 720 H1600 V736 H0Z" fill="#8f3f55"/>
      <g stroke="#481827" stroke-width="5"><path d="M200 736 L60 900 M520 736 L450 900 M800 736 V900 M1080 736 L1150 900 M1400 736 L1540 900"/></g>
    </svg>`;
  }
  /* Tema de la lección de sumas: canastas que se juntan y signos "más" colgando */
  const temaSumar = `<g transform="translate(330 0)"><path d="M0 0 V96" stroke="#e3c587" stroke-width="4"/><g class="mece">${`<path d="M-14 96 h28 v24 h24 v28 h-24 v24 h-28 v-24 h-24 v-28 h24Z" fill="#ffd166"/>`}</g></g><g transform="translate(1290 0)"><path d="M0 0 V26" stroke="#e3c587" stroke-width="4"/><g class="mece lento"><path d="M-12 26 h24 v20 h20 v24 h-20 v20 h-24 v-20 h-20 v-24 h20Z" fill="#8fd3e8"/></g></g>
    <g transform="translate(60 640)">${engrane(40, -8, 26, '#f6b03c')}${engrane(92, -14, 24, '#2bb3ad')}${engrane(140, -6, 26, '#e0417f')}<path d="M-6 0 H186 L168 104 H12Z" fill="#c98a4b"/><path d="M-12 -6 H192 V14 H-12Z" fill="#e3a860"/><path d="M4 40 H178 M10 70 H172" stroke="#a56a32" stroke-width="6"/></g>
    <g transform="translate(1360 640)">${engrane(44, -10, 26, '#8fd3e8')}${engrane(112, -8, 26, '#f6b03c')}<path d="M-6 0 H166 L148 104 H12Z" fill="#c98a4b"/><path d="M-12 -6 H172 V14 H-12Z" fill="#e3a860"/><path d="M4 40 H158 M10 70 H152" stroke="#a56a32" stroke-width="6"/></g>`;

  /* Miniaturas para las tarjetas de cada materia, 300 x 200 */
  const mini = {
    mat: `<path fill="#7b3346" d="M0 0H300V200H0Z"/><path d="M24 150V80a44 44 0 0 1 88 0v70Z" fill="#ffcf7d"/><path d="M24 128q40-30 88-6v28H24Z" fill="#8f9a45"/>${engrane(232, 56, 30, '#f6b03c')}${engrane(276, 100, 20, '#2bb3ad', '', 8)}<path fill="#5a2233" d="M0 150H300V200H0Z"/>`,
    his: `<path fill="#f2a65a" d="M0 0H300V200H0Z"/><circle cx="240" cy="44" r="24" fill="#fff1c4"/><path d="M160 150v-18h14v-18h14V96h14V80h40v16h14v18h14v18h14v18Z" fill="#a8562c"/><path d="M0 130 Q80 112 300 140V200H0Z" fill="#d9813f"/><path d="M16 176v-34q0-14 16-14h48q16 0 16 14v34Z" fill="#7a4124"/><path d="M16 150h80" stroke="#f6d98a" stroke-width="6"/><path d="M50 144h12v14H50Z" fill="#f6d98a"/>`,
    geo: `<path fill="#8fd3e8" d="M0 0H300V200H0Z"/><path d="M0 120 L70 40 L130 120 L190 60 L300 130V200H0Z" fill="#5a86b0"/><path d="M50 63l20-23 16 22-14 8Z" fill="#fff"/><path d="M0 130Q100 90 300 136V200H0Z" fill="#7dbb5b"/><path d="M20 190Q110 130 180 160T290 132" stroke="#fff4cf" stroke-width="7" fill="none" stroke-dasharray="4 13" stroke-linecap="round"/><path d="M218 130v-20l14-12 14 12v20ZM254 134v-16l12-10 12 10v16Z" fill="#e0533d"/>`,
    nat: `<path fill="#bfe8d4" d="M0 0H300V200H0Z"/><path d="M36 130 L64 40 L92 130ZM100 134 L122 66 L144 134ZM230 130 L258 30 L286 130Z" fill="#2f7d4f"/><path fill="#4aa564" d="M0 118Q150 96 300 122V200H0Z"/><path fill="#3b8ed0" d="M0 156Q80 140 150 156T300 152V200H0Z"/><path d="M30 176q14-9 28 0M210 180q14-9 28 0" stroke="#bfe6ff" stroke-width="4" fill="none"/>`,
    civ: `<path fill="#e0417f" d="M0 0H300V200H0Z"/><path d="M0 18Q150 50 300 18" stroke="#fff" stroke-width="3" fill="none"/>${[20, 72, 124, 176, 228].map((x, i) => `<path d="M${x} ${26 + [2, 8, 10, 8, 2][i]}h42v40l-7-7-7 7-7-7-7 7-7-7-7 7Z" fill="${['#ffd166', '#2bb3ad', '#ff8c3a', '#8fd3e8', '#ffd166'][i]}"/>`).join('')}<path d="M190 150V96l40-20 40 20v54Z" fill="#fff1d0"/><path d="M200 150v-40h12v40ZM224 150v-40h12v40ZM248 150v-40h12v40Z" fill="#b3263e"/><path fill="#8f2354" d="M0 148H300V200H0Z"/>`,
    esp: `<path fill="#2f5fc4" d="M0 0H300V200H0Z"/>${t(22, 62, 46, '#ffd166', 'a')}${t(232, 60, 54, '#fff', 'M', 'transform="rotate(12 232 60)"')}${t(196, 118, 40, '#ff9fbd', 'ñ')}${t(74, 104, 36, '#8fd3e8', 'e')}<path fill="#1d3f8a" d="M0 146H300V200H0Z"/><path d="M212 146v-24h70v24Z" fill="#e3a860"/><path d="M222 122v-18h50v18Z" fill="#fff"/>`,
    com: `<path fill="#23344f" d="M0 0H300V200H0Z"/><path d="M14 40H70V90H110M300 34H230V84H190M280 116H232" stroke="#5fd6c0" stroke-width="5" fill="none"/><circle cx="14" cy="40" r="7" fill="#ffd166"/><circle cx="110" cy="90" r="7" fill="#ffd166"/><path d="M204 96h80v54h-80Z" fill="#c9d1dc"/><path d="M212 104h64v38h-64Z" fill="#1fa39c"/><path d="M224 124l8 8 16-18" stroke="#fff" stroke-width="5" fill="none"/><path fill="#16223a" d="M0 148H300V200H0Z"/>`,
    mus: `<path fill="#ff8c5a" d="M0 0H300V200H0Z"/><path fill="#ffb36b" d="M0 60Q150 34 300 60V150H0Z"/><circle cx="150" cy="84" r="34" fill="#fff1c4"/><path d="M0 150V96h34v-20h30v40h26v34ZM300 150V88h-30v22h-34v-26h-30v66Z" fill="#6a2c62"/><path fill="#4a1c48" d="M0 148H300V200H0Z"/>`
  };
  const miniatura = k => `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${mini[k]}</svg>`;

  /* Objetos que se cuentan */
  const objetos = {
    engrane: col => `<svg viewBox="-50 -50 100 100">${engrane(0, 0, 36, col)}</svg>`,
    paloma: col => `<svg viewBox="0 0 100 100"><path d="M6 44 L52 50 L34 74Z" fill="${col}"/><path d="M52 50 L92 34 L70 80 L34 74Z" fill="${col}"/><path d="M52 50 L70 80 L34 74Z" fill="#000" opacity=".2"/><path d="M44 50 L26 8 L70 43Z" fill="${col}"/><path d="M44 50 L26 8 L56 47Z" fill="#fff" opacity=".4"/><circle cx="80" cy="45" r="3.5" fill="#1d2433"/></svg>`,
    manzana: col => `<svg viewBox="0 0 100 100"><path d="M50 32 Q22 16 12 46 Q8 82 38 92 Q50 88 62 92 Q92 82 88 46 Q78 16 50 32Z" fill="${col}"/><path d="M72 28 Q94 42 86 70 Q80 86 62 92 Q80 62 72 28Z" fill="#000" opacity=".16"/><path d="M50 34 Q48 18 56 8" stroke="#6b3f1f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M56 22 Q72 4 86 14 Q76 30 56 22Z" fill="#4f9d4a"/><ellipse cx="28" cy="50" rx="6" ry="11" fill="#fff" opacity=".5"/></svg>`
  };
  window.Escenarios = { mural, taller, temaSumar, miniatura, objetos, maquina };
})();
