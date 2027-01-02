/* Materias, frases de presentación y lecciones de 1.º */
window.MATERIAS = [
  { id: 'mat', ruta: 'matematicas', n: 'Matemáticas', color: '#f6b03c', quien: 'Maestro Leonardo', hola: '¡Ajá! Soy el Maestro Leonardo. ¡Tengo una máquina a medio armar y me faltan números!',
    lecciones: [['sumar', 'Sumar: juntar y agregar'], ['', 'Contar hasta 20'], ['', 'Restar: quitar y comparar'], ['', 'Figuras y tangram'], ['', 'Antes, después, ayer y mañana'], ['', 'Contar hasta 120']] },
  { id: 'esp', ruta: 'espanol', n: 'Español', color: '#8fb6ff', quien: 'Profesor Guajardo', hola: 'Soy el Profesor Guajardo, y vengo a decir unas palabras… ¡si es que las encuentro en mi portafolio!',
    lecciones: [['vocales', 'Las vocales y sus sonidos'], ['nombre', 'Mi nombre'], ['renglon', 'Leer de izquierda a derecha'], ['rimas', 'Rimas y trabalenguas'], ['describir', 'Describir cosas'], ['letreros', 'Letreros y avisos'], ['palabras', 'Palabras y dictado'], ['liebre', 'La liebre y la tortuga'], ['leon', 'El león y el ratón']] },
  { id: 'nat', n: 'Ciencias Naturales', color: '#8ddb94', quien: 'Vera, Nico y Axo', hola: '¡Somos Vera y Nico! Y el de la cubeta es Axo. ¡Siempre tiene una pregunta!' },
  { id: 'geo', n: 'Geografía', color: '#7fd0ea', quien: 'Don Tlacuache', hola: 'Yo soy Don Tlacuache. Conozco cada vereda, y con gusto camino contigo.' },
  { id: 'his', n: 'Historia', color: '#ffab6b', quien: 'Itzel Raíces', hola: '¡Hola! Soy Itzel. ¡Mira, mira! Cada objeto viejo guarda una historia. ¡Hasta los de tu casa!' },
  { id: 'civ', n: 'Cívica y Ética', color: '#ff9cc0', quien: 'Alcalde Moncho', hola: '¡Que empiece la fiesta! Soy el alcalde Moncho. Hago reglas muy raras… ¿me ayudas a mejorarlas?' },
  { id: 'mus', n: 'Música', color: '#ffc08f', quien: 'Lalo y Tepo', hola: 'Yo soy Lalo y pongo la melodía. ¡Y Tepo pone el ritmo, aunque a veces se come las baquetas!' },
  { id: 'com', n: 'Computación', color: '#b9e07a', quien: 'Doctora Tuerca', hola: '¡Soy la Doctora Tuerca! Este invento falló, ¡qué maravilla! Ahora podemos descubrir por qué.' }
];
window.ANIOS = [['1.º', 'Primero', '#f6b03c'], ['2.º', 'Segundo', '#ff8fb8'], ['3.º', 'Tercero', '#8fd3e8'], ['4.º', 'Cuarto', '#a9dc7c'], ['5.º', 'Quinto', '#ffa06b'], ['6.º', 'Sexto', '#c7b3ff']];

/* Avance: se guarda solo en este dispositivo */
window.Avance = {
  leer() { try { return JSON.parse(localStorage.getItem('dem-avance')) || {}; } catch (e) { return {}; } },
  guardar(id, datos) { const a = this.leer(); a[id] = Object.assign(a[id] || {}, datos); try { localStorage.setItem('dem-avance', JSON.stringify(a)); } catch (e) {} }
};
