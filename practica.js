// Ejercicios prácticos de Prevención de Riesgos Laborales (PRL).

const CONCEPTOS_PRL = [
  "Accidente de trabajo",
  "Incidente",
  "Riesgo laboral",
  "Fatiga laboral",
  "Equipo de protección individual (EPI)"
];

// Actividad 1: emparejar definiciones y conceptos (a = posición en CONCEPTOS_PRL)
const PRACTICA_CONCEPTOS = [
  {
    n: 1,
    q: "Estado de agotamiento físico, mental y emocional que puede ser el resultado del estrés prolongado en el trabajo.",
    a: 3,
    j: "Según la ficha de clase, corresponde a fatiga laboral."
  },
  {
    n: 2,
    q: "Toda lesión corporal que el trabajador sufra con ocasión o por consecuencia del trabajo que ejecute por cuenta ajena.",
    a: 0,
    j: "Corresponde al concepto de accidente de trabajo."
  },
  {
    n: 3,
    q: "Posibilidad de que una persona trabajadora sufra un determinado daño derivado del trabajo.",
    a: 2,
    j: "Definición legal de riesgo laboral."
  },
  {
    n: 4,
    q: "Equipos y elementos que la persona trabajadora debe utilizar correctamente para proteger su seguridad y salud.",
    a: 4,
    j: "Se refiere al equipo de protección individual (EPI)."
  },
  {
    n: 5,
    q: "Suceso anormal, brusco e imprevisto que no produce lesiones ni daños materiales, pero que puede producirlos.",
    a: 1,
    j: "Un suceso sin daños pero con potencial de causarlos es un incidente."
  }
].map((p) => ({
  t: "conceptos",
  n: p.n,
  q: p.q,
  o: CONCEPTOS_PRL,
  a: p.a,
  j: p.j
}));

// Ejercicio 1.11: tabla de relacionar con desplegables (a = posición de la definición correcta)
const TABLA_CONCEPTOS = ["Riesgo", "Accidente", "Incidente", "Enfermedad", "Daños derivados del trabajo", "Condición de trabajo"];
const TABLA_DEFINICIONES = [
  "Suceso anormal y repentino que ocurre en el curso de la actividad laboral y que provoca lesiones, enfermedades o incluso la muerte, o daños para las cosas.",
  "Enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo.",
  "Cualquier característica del trabajo que pueda tener una influencia significativa en la generación de riesgos para la seguridad y la salud del trabajador.",
  "Posibilidad de que una persona trabajadora sufra un determinado daño derivado del trabajo.",
  "Enfermedad contraída en el trabajo por la acción de la exposición a determinados elementos o sustancias en actividades específicas.",
  "Suceso anormal, brusco e imprevisto que no produce lesiones ni daños materiales, pero que puede producirlos."
];
const TABLA_SOLUCION = [3, 0, 5, 4, 1, 2]; // Riesgo→d, Accidente→a, Incidente→f, Enfermedad→e, Daños→b, Condición→c

const PRACTICA_TABLA = [{
  t: "conceptos",
  n: 6,
  tabla: { conceptos: TABLA_CONCEPTOS, defs: TABLA_DEFINICIONES },
  q: "1.11. Relaciona la terminología de la columna de la izquierda con su definición de la columna de la derecha. Elige la letra en «Solución».",
  partes: TABLA_SOLUCION.map((a) => ({ o: TABLA_DEFINICIONES, a })),
  j: "Riesgo → d · Accidente → a · Incidente → f · Enfermedad → e · Daños derivados del trabajo → b · Condición de trabajo → c."
}];

const SITUACIONES_OPCIONES = [
  "Condiciones de seguridad",
  "Ambiente físico",
  "Ambiente químico",
  "Actuación ante riesgo / derecho y deber"
];

const PRACTICA_CASOS = [
  {
    n: 1,
    q: "Caídas, golpes y cortes en el puesto de trabajo (por ejemplo, en zonas de paso o manipulación de cargas).",
    a: 0,
    j: "Son factores de riesgo ligados a las condiciones de seguridad."
  },
  {
    n: 2,
    q: "Exposición a ruido, vibraciones, radiaciones, temperatura o iluminación inadecuada.",
    a: 1,
    j: "Pertenecen a los factores de riesgo del ambiente físico."
  },
  {
    n: 3,
    q: "Presencia o inhalación de polvos, gases o vapores durante la jornada laboral.",
    a: 2,
    j: "Corresponden a los factores de riesgo del ambiente químico."
  },
  {
    n: 4,
    q: "Interrumpir la actividad y abandonar el puesto ante un peligro grave e inminente avisando de inmediato.",
    a: 3,
    j: "Es un derecho ante riesgo grave e inminente y un deber de comunicación inmediata."
  },
  {
    n: 5,
    q: "Dar prioridad a una barandilla o red de seguridad antes que depender solo de un equipo individual.",
    a: 3,
    j: "La normativa exige anteponer siempre la protección colectiva a la protección individual."
  },
  {
    n: 6,
    q: "Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales: norma marco que regula derechos y deberes.",
    a: 3,
    j: "La Ley 31/1995 establece el marco básico de prevención de riesgos laborales en España."
  }
].map((p) => ({
  t: "casos",
  n: p.n,
  q: p.q,
  o: SITUACIONES_OPCIONES,
  a: p.a,
  j: p.j
}));

QUESTIONS.push(...PRACTICA_CONCEPTOS, ...PRACTICA_TABLA, ...PRACTICA_CASOS);