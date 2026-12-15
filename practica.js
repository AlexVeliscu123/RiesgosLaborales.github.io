// Ejercicios prácticos de Prevención de Riesgos Laborales (PRL).

const CONCEPTOS_PRL = [
  "Riesgo laboral",
  "Accidente de trabajo",
  "Incidente",
  "Enfermedad profesional",
  "Equipo de protección individual (EPI)",
  "Fatiga laboral"
];

const PRACTICA_CONCEPTOS = [
  {
    n: 1,
    q: "Posibilidad de que una persona trabajadora sufra un determinado daño derivado del trabajo.",
    a: 0,
    j: "Definición legal de riesgo laboral (probabilidad de sufrir un daño derivado del trabajo)."
  },
  {
    n: 2,
    q: "Toda lesión corporal que el trabajador sufra con ocasión o como consecuencia del trabajo que ejecute por cuenta ajena.",
    a: 1,
    j: "Corresponde al concepto de accidente de trabajo."
  },
  {
    n: 3,
    q: "Suceso anormal, brusco e imprevisto que no produce lesiones ni daños materiales, pero que puede producirlos.",
    a: 2,
    j: "Un suceso sin daños pero con potencial de causarlos es un incidente."
  },
  {
    n: 4,
    q: "Enfermedad contraída en el trabajo por la acción de la exposición a determinados elementos o sustancias en actividades específicas.",
    a: 3,
    j: "Corresponde a enfermedad profesional."
  },
  {
    n: 5,
    q: "Equipos y elementos que la persona trabajadora debe utilizar correctamente para proteger su seguridad y salud.",
    a: 4,
    j: "Se refiere al equipo de protección individual (EPI)."
  },
  {
    n: 6,
    q: "Disminución de la capacidad física o mental tras haber realizado un trabajo durante un tiempo determinado.",
    a: 5,
    j: "Es la definición de fatiga laboral."
  },
  {
    n: 7,
    q: "Suceso anormal y repentino que ocurre en el curso de la actividad laboral y provoca lesiones, enfermedades o daños.",
    a: 1,
    j: "Corresponde a accidente de trabajo."
  }
].map((p) => ({
  t: "conceptos",
  n: p.n,
  q: p.q,
  o: CONCEPTOS_PRL,
  a: p.a,
  j: p.j
}));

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

QUESTIONS.push(...PRACTICA_CONCEPTOS, ...PRACTICA_CASOS);