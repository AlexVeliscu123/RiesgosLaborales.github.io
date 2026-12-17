// Preguntas del test de Prevención de Riesgos Laborales (PRL).
// t: "teoria" = Preguntas tipo test · t: "vf" = Verdadero o Falso
const QUESTIONS = [
  {
    q: "1.1. ¿Qué sucede en la interacción trabajo-salud?",
    o: [
      "El trabajo siempre influye negativamente sobre la salud.",
      "Una salud deficiente no implica la disminución del rendimiento en el trabajo.",
      "Las condiciones en las que se desarrolla el trabajo pueden suponer la pérdida de la salud."
    ],
    a: 2,
    j: "Las condiciones de trabajo pueden influir de forma positiva o negativa y suponer la pérdida de salud."
  },
  {
    q: "1.2. Sobre el concepto de condición de trabajo:",
    o: [
      "Se encuentra en el Real Decreto 486/1997.",
      "Quedan específicamente incluidas en su definición las características generales de los locales.",
      "Al igual que la organización del trabajo, no se encuentra incluido en la definición legal."
    ],
    a: 1,
    j: "La LPRL incluye expresamente las características generales de los locales, instalaciones, equipos, productos y organización del trabajo."
  },
  {
    q: "1.3. ¿Qué factores de riesgo están relacionados con el ambiente físico?",
    o: [
      "El ruido, las vibraciones o las radiaciones.",
      "El ruido, las condiciones termohigrométricas o los preparados peligrosos.",
      "La presión, las vibraciones o los equipos de transporte."
    ],
    a: 0,
    j: "Ruido, vibraciones, radiaciones, temperatura e iluminación pertenecen al ambiente físico."
  },
  {
    q: "1.4. ¿Qué actuación debe llevarse a cabo ante una situación de riesgo laboral grave e inminente?",
    o: [
      "La empresa debe adoptar medidas y dar instrucciones a los trabajadores.",
      "Los trabajadores no pueden decidir la paralización de la actividad.",
      "Los trabajadores cobrarán su salario, aunque hayan actuado de mala fe."
    ],
    a: 0,
    j: "La empresa está obligada a informar y adoptar medidas para que los trabajadores puedan interrumpir su actividad y abandonar el lugar."
  },
  {
    q: "1.5. ¿Qué repercusiones tiene un incidente?",
    o: [
      "Produce daños materiales, sin posibilidad de lesiones para las personas.",
      "Provoca daños para las personas y las cosas.",
      "No produce daños personales ni materiales, pero puede producirlos."
    ],
    a: 2,
    j: "El incidente es un suceso anormal, brusco e imprevisto que no causa daños personales ni materiales, pero podría producirlos."
  },
  {
    q: "1.6. ¿A qué se consideran accidentes de trabajo?",
    o: [
      "A los debidos a imprudencia temeraria del trabajador.",
      "A toda lesión corporal que el trabajador sufra con ocasión o como consecuencia del trabajo que ejecute por cuenta ajena.",
      "A las enfermedades que se contraen sin relación con el trabajo ejecutado por cuenta ajena."
    ],
    a: 1,
    j: "Requiere lesión corporal, relación laboral por cuenta ajena y nexo de causalidad con el trabajo."
  },
  {
    q: "1.7. ¿Qué se define como la disminución de la capacidad física del individuo después de haber realizado un trabajo durante un tiempo determinado?",
    o: ["La insatisfacción.", "El estrés.", "La fatiga."],
    a: 2,
    j: "La fatiga es la disminución de la capacidad física o mental tras realizar un trabajo durante un tiempo."
  },
  {
    q: "1.8. Sobre la siniestralidad laboral:",
    o: [
      "Supone costes para el accidentado y para la empresa, pero no para la sociedad.",
      "Supone para el accidentado un coste humano y económico.",
      "Las respuestas a) y b) son correctas."
    ],
    a: 1,
    j: "Para la persona accidentada supone un coste humano y económico (la opción a) es falsa porque también hay coste para la sociedad, y por eso la c) no es válida)."
  },
  {
    q: "1.9. Para que un accidente sea calificado como accidente de trabajo, ¿qué requisitos exige la jurisprudencia?",
    o: [
      "Lesión corporal, relación laboral y nexo de causalidad.",
      "Lesión corporal (incluyendo solo las lesiones físicas), relación laboral y nexo de causalidad.",
      "Lesión corporal, relación laboral (los trabajadores autónomos siempre estarán excluidos) y nexo de causalidad."
    ],
    a: 0,
    j: "Se exigen tres elementos: lesión corporal (física o psíquica), relación laboral y nexo de causalidad."
  },
  {
    q: "1.10. ¿Qué respuesta se adapta mejor al término enfermedad profesional?",
    o: [
      "Se encuentra definida legalmente en la LPRL.",
      "Para su reconocimiento, se exigen como requisitos relación laboral y actividad determinada.",
      "Para su reconocimiento, se exigen como requisitos relación laboral, actividad determinada y acción de determinados elementos o sustancias."
    ],
    a: 2,
    j: "La enfermedad profesional se contrae a consecuencia del trabajo ejecutado por cuenta ajena en actividades especificadas y por acción de elementos o sustancias."
  },
  {
    q: "1.12. Nombra tres factores de riesgo relacionados con las condiciones de seguridad.",
    o: [
      "Caídas, golpes y cortes, y riesgos eléctricos.",
      "Ruido, vibraciones y radiaciones.",
      "Polvos, gases y vapores."
    ],
    a: 0,
    j: "Las condiciones de seguridad engloban caídas, golpes, cortes y riesgos eléctricos."
  },
  {
    q: "1.13. Enumera factores de riesgo relacionados con el ambiente físico.",
    o: [
      "Caídas, golpes y cortes.",
      "Ruido, vibraciones, radiaciones, temperatura e iluminación.",
      "Polvos, gases y vapores."
    ],
    a: 1,
    j: "El ambiente físico incluye ruido, vibraciones, radiaciones, temperatura e iluminación."
  },
  {
    q: "1.14. ¿Cuáles son los factores de riesgo relacionados con el ambiente químico?",
    o: [
      "Ruido, vibraciones y radiaciones.",
      "Caídas, golpes y cortes.",
      "Polvos, gases y vapores."
    ],
    a: 2,
    j: "El ambiente químico incluye contaminantes como polvos, gases y vapores."
  },
  {
    q: "1.18. ¿En qué ley se recoge la prevención de riesgos laborales?",
    o: [
      "Real Decreto 486/1997, de 14 de abril, sobre lugares de trabajo.",
      "Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales.",
      "Ley 14/1986, de 25 de abril, General de Sanidad."
    ],
    a: 1,
    j: "La Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales es la norma marco en España."
  },
  {
    q: "1.19. Completa la afirmación: «______ son aquellas que se producen como resultado de la exposición a factores de riesgo en el entorno laboral.»",
    o: [
      "Las enfermedades profesionales",
      "Los incidentes",
      "Los equipos de protección individual"
    ],
    a: 0,
    j: "Las enfermedades profesionales se producen por la exposición a factores de riesgo en el entorno laboral."
  },
  {
    q: "Test 1. ¿Cuál es el primer principio de la acción preventiva regulado en el artículo 15 de la LPRL?",
    o: [
      "Planificar la prevención.",
      "Evitar los riesgos.",
      "Sustituir lo peligroso.",
      "Adaptar el trabajo a la persona."
    ],
    a: 1,
    j: "El primer principio de la acción preventiva (art. 15 LPRL) es evitar los riesgos."
  },
  {
    q: "Test 2. Un suceso anormal e imprevisto que no genera lesiones ni daños materiales se define como:",
    o: [
      "Accidente de trabajo.",
      "Enfermedad profesional.",
      "Incidente.",
      "Riesgo grave e inminente."
    ],
    a: 2,
    j: "El incidente es un suceso imprevisto que no causa daños, pero puede llegar a producirlos."
  },
  {
    q: "Test 3. ¿Cuál de las siguientes opciones es un deber de la empresa en materia preventiva?",
    o: [
      "Velar por la seguridad de otros compañeros por iniciativa propia.",
      "Proporcionar una formación teórica y práctica, suficiente y adecuada.",
      "Usar adecuadamente las máquinas y herramientas de trabajo.",
      "Informar de fallos en los equipos únicamente si lo solicita la inspección."
    ],
    a: 1,
    j: "La empresa debe garantizar formación teórica y práctica, suficiente y adecuada, en materia preventiva."
  },
  {
    q: "Test 4. Para calificar legalmente un suceso como accidente de trabajo se requiere:",
    o: [
      "Solo que ocurra dentro de la empresa, sin necesidad de lesión.",
      "Lesión corporal, relación laboral por cuenta ajena y relación de causalidad entre trabajo y lesión.",
      "Únicamente la existencia de una enfermedad previa del trabajador.",
      "Ninguna respuesta es correcta."
    ],
    a: 1,
    j: "Lesión corporal, relación laboral por cuenta ajena y nexo de causalidad."
  },
  {
    q: "Test 5. El hostigamiento psicológico continuo y sistemático hacia una persona en el trabajo se conoce como:",
    o: [
      "Estrés laboral.",
      "Síndrome de burnout.",
      "Mobbing.",
      "Fatiga física."
    ],
    a: 2,
    j: "El mobbing es el acoso o hostigamiento psicológico continuo en el ámbito laboral."
  },
  {
    q: "Test 6. Respecto a las medidas de protección en el trabajo, la normativa exige:",
    o: [
      "Priorizar siempre los equipos de protección individual (EPI) frente a la protección colectiva.",
      "Anteponer la protección colectiva a la protección individual.",
      "Eliminar todas las redes y barandillas para usar solo arnés individual.",
      "Evitar el uso de cualquier medida colectiva."
    ],
    a: 1,
    j: "Siempre se antepone la protección colectiva a la protección individual (EPI)."
  },
  {
    q: "Test 7. El ruido, las vibraciones, la iluminación o las condiciones térmicas se clasifican dentro de los factores de riesgo:",
    o: [
      "Del ambiente químico.",
      "Del ambiente físico.",
      "Del ambiente biológico.",
      "De la organización del trabajo."
    ],
    a: 1,
    j: "Son factores vinculados al ambiente físico."
  },
  {
    q: "Test 8. El estado de desgaste profesional con agotamiento emocional severo producido por el trabajo se denomina:",
    o: [
      "Insatisfacción laboral.",
      "Fatiga muscular.",
      "Síndrome de burnout.",
      "Envejecimiento prematuro."
    ],
    a: 2,
    j: "El síndrome de burnout (o desgaste profesional) implica agotamiento físico, mental y emocional por estrés prolongado."
  },
  {
    q: "Test 9. Ante una situación que exponga al trabajador a un riesgo grave e inminente, este tiene derecho a:",
    o: [
      "Continuar trabajando obligatoriamente hasta terminar la jornada.",
      "Interrumpir su actividad y abandonar el lugar de trabajo.",
      "Comprar su propio equipo de protección sin avisar a la empresa.",
      "Asumir la responsabilidad económica de los daños."
    ],
    a: 1,
    j: "Ante riesgo grave e inminente, el trabajador tiene derecho a interrumpir su actividad y abandonar el puesto."
  },
  {
    q: "Test 10. ¿Qué obligación tiene la empresa respecto a la formación en prevención de sus trabajadores?",
    o: [
      "Impartirla únicamente fuera de la jornada laboral y cobrando el material al empleado.",
      "Proporcionar una formación teórica y práctica, suficiente y adecuada, en horario de trabajo y sin coste alguno.",
      "Exigir que la persona trabajadora la pague de su bolsillo antes de ser contratada.",
      "Limitar la formación a una charla el primer día de contratación sin actualizarla nunca."
    ],
    a: 1,
    j: "La formación preventiva es obligatoria para la empresa, dentro de la jornada o descontando el tiempo, y sin coste para el trabajador."
  },
  {
    q: "Test 11. En cuanto a la vigilancia de la salud ofrecida por la empresa, ¿cuál es la regla general?",
    o: [
      "Es obligatoria de pago para la persona trabajadora.",
      "Sus resultados deben publicarse en el tablón de anuncios de la empresa.",
      "Tiene carácter voluntario para el trabajador, es gratuita y debe respetar la intimidad y confidencialidad.",
      "Solo se realiza al personal directivo."
    ],
    a: 2,
    j: "Por regla general es voluntaria (salvo excepciones legales), gratuita y confidencial."
  },
  {
    q: "Test 12. Si una persona trabajadora considera que su puesto de trabajo la expone a un riesgo grave e inminente, ¿qué derecho le reconoce la norma?",
    o: [
      "Continuar trabajando obligatoriamente hasta finalizar el turno.",
      "Interrumpir su actividad y abandonar su puesto de trabajo hasta que se restablezcan unas condiciones seguras.",
      "Pagar a un técnico externo para que inspeccione la empresa de inmediato.",
      "Asumir la responsabilidad económica de los daños que se produzcan."
    ],
    a: 1,
    j: "Derecho a paralizar/interrumpir su actividad y abandonar el puesto ante riesgo grave e inminente."
  },
  {
    q: "Test 13. La información sobre prevención que la empresa debe facilitar a la plantilla tiene que caracterizarse por:",
    o: [
      "Ser clara y comprensible, abarcando tanto los riesgos generales de la empresa como los específicos del puesto.",
      "Estar redactada en un lenguaje técnico incomprensible.",
      "No es obligatorio que facilite esa información.",
      "Ninguna respuesta es correcta."
    ],
    a: 0,
    j: "Debe ser clara, comprensible y abarcar riesgos generales y específicos del puesto y medidas preventivas."
  },
  {
    q: "Test 14. ¿En qué consiste el deber del trabajador respecto al uso de los equipos y herramientas de trabajo?",
    o: [
      "Utilizarlos correctamente siguiendo las instrucciones de uso y notificar cualquier defecto o anomalía.",
      "Modificarlos por su cuenta sin avisar a nadie.",
      "Prestar las herramientas a personas ajenas a la empresa sin supervisión.",
      "Utilizarlos únicamente si la empresa le cobra un alquiler por ellos."
    ],
    a: 0,
    j: "Usarlos según instrucciones y avisar de cualquier defecto o anomalía."
  },
  {
    q: "Test 15. En materia de consulta y participación, ¿qué está obligada a hacer la empresa?",
    o: [
      "Prohibir cualquier tipo de reunión sobre seguridad y salud.",
      "Consultar a la plantilla y permitir su participación directamente o a través de los delegados de prevención o el comité de seguridad y salud.",
      "Permitir la participación únicamente a personal externo a la empresa.",
      "Ignorar las propuestas realizadas por los representantes de los trabajadores."
    ],
    a: 1,
    j: "La empresa debe consultar y permitir la participación de los trabajadores y sus representantes."
  },
  {
    q: "Test 16. ¿Cuál es el deber de la persona trabajadora respecto a la seguridad de sus compañeros y terceras personas?",
    o: [
      "No realizar acciones que puedan poner en peligro la seguridad y salud de sí misma, de sus compañeros o de terceros.",
      "Ignorar si un compañero se encuentra en una situación peligrosa.",
      "Ocultar los fallos de las máquinas para no molestar a los encargados.",
      "Transferir sus tareas a personas que no estén cualificadas."
    ],
    a: 0,
    j: "Velar por su propia seguridad y salud y por la de las demás personas afectadas por su actividad."
  },
  {
    t: "vf",
    q: "1. Un incidente es un suceso imprevisto que causa lesiones corporales graves al trabajador.",
    o: ["Verdadera", "Falsa"],
    a: 1,
    j: "Falsa: el incidente no produce lesiones ni daños materiales, aunque puede llegar a producirlos."
  },
  {
    t: "vf",
    q: "2. La Ley 31/1995 de Prevención de Riesgos Laborales es la norma marco fundamental en España en materia preventiva.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: la Ley 31/1995, de 8 de noviembre, es la norma básica de PRL en España."
  },
  {
    t: "vf",
    q: "3. Entre los principios preventivos se establece que debe anteponerse la protección individual a la colectiva.",
    o: ["Verdadera", "Falsa"],
    a: 1,
    j: "Falsa: debe anteponerse la protección colectiva a la protección individual."
  },
  {
    t: "vf",
    q: "4. Las pruebas de vigilancia de la salud deben respetar siempre el derecho a la intimidad y la confidencialidad médica.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: el derecho a la intimidad, dignidad y confidencialidad es obligatorio."
  },
  {
    t: "vf",
    q: "5. La formación en prevención ofrecida por la empresa debe impartirse dentro de la jornada laboral y sin coste para el trabajador.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: no puede recaer sobre el trabajador ningún coste económico."
  },
  {
    t: "vf",
    q: "6. El estrés se trata de una respuesta emocional y física a las exigencias laborales que superan las capacidades de una persona.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: el estrés laboral aparece cuando las demandas superan la capacidad de respuesta."
  },
  {
    t: "vf",
    q: "7. La empresa no tiene obligación de consultar ni permitir la participación de los trabajadores en materia de seguridad y salud.",
    o: ["Verdadera", "Falsa"],
    a: 1,
    j: "Falsa: la consulta y participación de los trabajadores es un derecho reconocido en la LPRL."
  },
  {
    t: "vf",
    q: "8. En caso de riesgo grave e inminente, la persona trabajadora tiene derecho a interrumpir su actividad y abandonar el puesto de trabajo.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: la persona trabajadora puede abandonar el puesto ante un riesgo grave e inminente."
  },
  {
    t: "vf",
    q: "9. El primer principio de la acción preventiva fijado en la LPRL es evitar los riesgos.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: evitar los riesgos es el primer principio del artículo 15 de la LPRL."
  },
  {
    t: "vf",
    q: "10. Informar inmediatamente a los superiores sobre situaciones que entrañen un riesgo es un deber de la persona trabajadora.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: es deber del trabajador informar de inmediato a su superior jerárquico y a los designados para la prevención."
  },
  {
    t: "vf",
    q: "1.20.1. El riesgo laboral es la probabilidad de que una persona trabajadora sufra un determinado daño derivado del trabajo.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: es la definición de riesgo laboral."
  },
  {
    t: "vf",
    q: "1.20.2. En el accidente de trabajo, la lesión corporal incluye también las patologías de naturaleza psíquica o psicológica.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: la lesión corporal abarca también las patologías psíquicas o psicológicas."
  },
  {
    t: "vf",
    q: "1.20.3. La fatiga es un estado de agotamiento físico, mental y emocional que puede ser el resultado del estrés prolongado en el trabajo.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera (según la ficha de clase)."
  },
  {
    t: "vf",
    q: "1.20.4. El mobbing es un estado de agotamiento físico, emocional y mental causado por un estrés laboral crónico.",
    o: ["Verdadera", "Falsa"],
    a: 1,
    j: "Falsa: el mobbing es el hostigamiento psicológico continuo; el agotamiento por estrés crónico es el burnout."
  },
  {
    t: "vf",
    q: "1.20.5. Las directivas comunitarias en materia de PRL establecen las bases para garantizar la seguridad y salud de las personas trabajadoras en toda la UE.",
    o: ["Verdadera", "Falsa"],
    a: 0,
    j: "Verdadera: las directivas europeas fijan el marco mínimo común en toda la UE."
  }
];

// ===== Preguntas nuevas (Tema 2: riesgos generales y su prevención) =====
QUESTIONS.push(
  // --- Tipo test ---
  { q: "¿Cuáles son los riesgos que se encuentran asociados a las condiciones de seguridad en un entorno laboral?", o: ["Los que pueden derivar en accidentes debidos a fallos en los elementos materiales, ambientales o tecnológicos.", "Los que derivan en accidentes debidos a fallos en los elementos materiales.", "Los que pueden derivar en accidentes de menor importancia."], a: 1, j: "Los riesgos de las condiciones de seguridad derivan en accidentes debidos a fallos en los elementos materiales." },
  { q: "¿Qué se entiende por lugar de trabajo?", o: ["El edificio donde están las oficinas de la empresa.", "Las áreas del centro de trabajo.", "Las áreas del centro de trabajo estén o no edificadas."], a: 2, j: "Son las áreas del centro de trabajo, edificadas o no, donde permanecen o a las que pueden acceder los trabajadores." },
  { q: "¿Qué tipo de locales se consideran incluidos en la definición de lugares de trabajo?", o: ["Los servicios higiénicos y locales de descanso.", "Los locales de primeros auxilios y los comedores.", "Las respuestas a) y b) son correctas."], a: 2, j: "Se incluyen servicios higiénicos, locales de descanso, primeros auxilios y comedores." },
  { q: "¿Qué es en concreto equipo de trabajo?", o: ["Cualquier máquina, aparato, instrumento o instalación utilizada en el trabajo.", "Utensilios destinados a la reparación de averías.", "Utensilios destinados a la reparación de averías y los medios de carga como, por ejemplo, un transpaleta."], a: 0, j: "Equipo de trabajo es cualquier máquina, aparato, instrumento o instalación utilizada en el trabajo." },
  { q: "¿Qué se entiende por máquina?", o: ["Conjunto de partes o componentes vinculados entre sí, de los cuales, al menos, uno es móvil.", "Aparato que funciona por medio de mecanismos eléctricos.", "Utensilio que se acciona a través de energía."], a: 0, j: "Máquina: conjunto de partes vinculadas entre sí, de las cuales al menos una es móvil." },
  { q: "¿Qué significa estar expuesto a un riesgo eléctrico?", o: ["El que se produce en una descarga eléctrica a partir de una tensión de 220 V.", "El que se produce a través de un cortocircuito.", "El que se produce por la energía eléctrica."], a: 2, j: "El riesgo eléctrico es el que se produce por la energía eléctrica." },
  { q: "¿Qué factores deben darse para que se produzca un fuego?", o: ["Combustible, foco de ignición y llamarada.", "Combustible, comburente y foco de ignición.", "Combustible, gas metano y foco de ignición."], a: 1, j: "El triángulo del fuego: combustible, comburente y foco de ignición." },
  { q: "¿Qué es un agente químico?", o: ["Todo elemento o compuesto químico, por sí solo o mezclado.", "Cualquier producto que contenga amoniaco.", "Cualquier producto de limpieza que contenga lejía."], a: 0, j: "Agente químico: todo elemento o compuesto químico, por sí solo o mezclado." },
  { q: "¿A qué tipo de microorganismos se expone el personal que trabaja en laboratorios?", o: ["Bacterias, virus, hongos y parásitos o sus toxinas en el entorno de trabajo.", "COVID-19.", "Sustancias que tengan un alto poder de contagio a través del contacto."], a: 0, j: "Son agentes biológicos: bacterias, virus, hongos y parásitos o sus toxinas." },
  { q: "¿Cómo debe estar dotado en cuanto a cantidad y características el material para primeros auxilios en caso de accidente?", o: ["Mínimo que contenga alcohol, agua oxigenada, tijeras, tiritas y vendas, desfibrilador, algodón, apósitos, esparadrapo, crema para quemaduras, linimento y guantes desechables.", "Mínimo que contenga desinfectantes y antisépticos autorizados, gasas estériles, algodón hidrófilo, venda, esparadrapo, apósitos adhesivos, tijeras, pinzas y guantes desechables.", "Mínimo que contenga alcohol, agua oxigenada, tijeras, tiritas y vendas, algodón, apósitos, esparadrapo, crema para quemaduras, aspirinas, antiinflamatorios y guantes desechables."], a: 1, j: "El botiquín mínimo lleva desinfectantes y antisépticos autorizados, gasas estériles, algodón hidrófilo, venda, esparadrapo, apósitos adhesivos, tijeras, pinzas y guantes desechables." },
  { q: "Ordena los pasos para levantar cargas: Agarrar firmemente, Planificar el levantamiento, Evitar giros, Adoptar la postura de levantamiento, Colocar los pies, Depositar la carga, Levantar suavemente, Mantener la carga pegada al cuerpo. ¿Cuál es el orden correcto?", o: ["Planificar, colocar los pies, adoptar la postura, agarrar firmemente, levantar suavemente, mantener la carga pegada, evitar giros, depositar la carga.", "Colocar los pies, planificar, agarrar firmemente, adoptar la postura, levantar suavemente, evitar giros, mantener la carga pegada, depositar la carga.", "Planificar, adoptar la postura, colocar los pies, levantar suavemente, agarrar firmemente, mantener la carga pegada, depositar la carga, evitar giros.", "Agarrar firmemente, planificar, colocar los pies, adoptar la postura, levantar suavemente, evitar giros, mantener la carga pegada, depositar la carga."], a: 0, j: "Orden: 1 Planificar, 2 Colocar los pies, 3 Adoptar la postura, 4 Agarrar firmemente, 5 Levantar suavemente, 6 Mantener la carga pegada al cuerpo, 7 Evitar giros, 8 Depositar la carga." },
  { q: "Según la clasificación de los medios de extinción de incendios, ¿en qué categoría se incluyen los extintores de polvo químico seco (ABC)?", o: ["Sistemas fijos y rociadores automáticos.", "Equipos portátiles.", "Equipos semifijos.", "Bocas de Incendio Equipadas (BIE)."], a: 1, j: "Los extintores son equipos portátiles." },
  { q: "En las medidas preventivas para el almacenamiento de mercancías, se establece como norma técnica de seguridad:", o: ["Colocar en las estanterías los objetos pesados en los estantes inferiores.", "Almacenar productos químicos en las baldas superiores sin etiquetar.", "Bloquear temporalmente las salidas de evacuación con palés.", "Todas las respuestas son correctas."], a: 0, j: "Lo pesado, abajo. Los productos químicos deben ir etiquetados y las salidas de evacuación libres." },
  { q: "En relación con la exposición al ruido laboral, ¿a partir de qué valor de exposición diaria equivalente es obligatorio el uso de protectores auditivos?", o: ["80 dB(A).", "85 dB(A).", "87 dB(A).", "90 dB(A)."], a: 1, j: "A partir de 85 dB(A) el uso de protectores auditivos es obligatorio." },
  { q: "Según el Anexo III del RD 486/1997, ¿cuál es el rango de temperatura regulado para trabajos sedentarios propios de oficinas o similares?", o: ["Entre 10 °C y 18 °C.", "Entre 14 °C y 25 °C.", "Entre 17 °C y 27 °C.", "Entre 25 °C y 30 °C."], a: 2, j: "Trabajos sedentarios (oficinas): entre 17 °C y 27 °C." },
  { q: "Según los criterios del INSST, ¿cuál es el peso máximo recomendado con carácter general para la manipulación manual de cargas en condiciones ideales de trabajo?", o: ["15 kg.", "25 kg.", "40 kg.", "50 kg."], a: 1, j: "El peso máximo recomendado en condiciones ideales es de 25 kg." },
  { q: "¿Cuál es la principal característica de las medidas de protección colectiva frente a las medidas de protección individual?", o: ["Dependen siempre de la capacitación del trabajador.", "Tienen prioridad sobre la protección individual y actúan sobre el entorno protegiendo a varios trabajadores a la vez.", "Se aplican únicamente cuando los EPI resultan molestos.", "Protegen exclusivamente a una persona por equipo."], a: 1, j: "La protección colectiva tiene prioridad sobre la individual y protege a varias personas." },
  { q: "Las redes de seguridad son una medida de protección…", o: ["Colectiva", "Individual"], a: 0, j: "Las redes de seguridad protegen a varias personas a la vez: colectiva." },
  { q: "Las gafas de seguridad son una medida de protección…", o: ["Colectiva", "Individual"], a: 1, j: "Protegen a una sola persona: individual (EPI)." },
  { q: "Un sistema de ventilación o extracción de aire es una medida de protección…", o: ["Colectiva", "Individual"], a: 0, j: "Actúa sobre el entorno: colectiva." },
  { q: "El calzado de seguridad es una medida de protección…", o: ["Colectiva", "Individual"], a: 1, j: "Protege a una sola persona: individual (EPI)." },
  { q: "Las pantallas de protección en maquinaria son una medida de protección…", o: ["Colectiva", "Individual"], a: 0, j: "Protegen a todos los que trabajan con la máquina: colectiva." },
  { q: "¿Cómo se denomina el documento organizativo exigido a las empresas con actividades generadoras de riesgos específicos para controlar situaciones de emergencia?", o: ["Plan de autoprotección.", "Plan de prevención de riesgos.", "Ficha de datos de seguridad.", "Memoria anual de vigilancia de la salud."], a: 0, j: "Es el Plan de autoprotección." },
  { q: "La situación de emergencia que puede controlarse de forma rápida y sencilla con los recursos disponibles en ese momento y lugar se clasifica como:", o: ["Conato de emergencia.", "Emergencia parcial.", "Emergencia general.", "Emergencia de protección civil."], a: 0, j: "Conato de emergencia: se controla rápido y con los medios disponibles." },
  { q: "Respecto a las condiciones de seguridad relativas a las vías y salidas de evacuación, las puertas de emergencia deben:", o: ["Abrirse hacia el interior del local.", "Abrirse hacia el exterior y no ser correderas ni giratorias.", "Permanecer cerradas con llave durante la jornada.", "Ser de tipo giratorio para agilizar el paso."], a: 1, j: "Deben abrirse hacia el exterior y no ser correderas ni giratorias." },
  { q: "Ante un accidente laboral, ¿cuál es el orden correcto de actuación del sistema de emergencia PAS?", o: ["Prevenir, Atender, Socorrer.", "Proteger, Avisar, Socorrer.", "Parar, Auxiliar, Salir.", "Proteger, Acompañar, Sanar."], a: 1, j: "PAS: Proteger, Avisar, Socorrer." },
  { q: "En el sistema de triaje con tarjetas de colores para emergencias colectivas, la tarjeta de color Rojo indica:", o: ["Fallecidos o lesiones incompatibles con la vida (Prioridad 0).", "Heridos en situación crítica con lesiones muy graves que requieren atención prioritaria (Prioridad I).", "Heridos con lesiones menos graves (Prioridad II).", "Heridos con lesiones leves (Prioridad III)."], a: 1, j: "Rojo = Prioridad I: heridos críticos que requieren atención prioritaria." },
  { q: "En el soporte vital básico (RCP) en adultos, ¿cuál es la relación recomendada entre compresiones torácicas e insuflaciones?", o: ["15 compresiones y 2 insuflaciones.", "30 compresiones y 2 insuflaciones.", "50 compresiones y 5 insuflaciones.", "10 compresiones y 1 insuflación."], a: 1, j: "La relación es 30 compresiones por 2 insuflaciones." },
  { q: "¿A qué debe adecuarse la cantidad y las características del material de primeros auxilios en el centro de trabajo?", o: ["Al número de trabajadores, los riesgos del puesto y la cercanía al centro médico.", "Al tamaño del edificio y el presupuesto de la empresa.", "Al horario de trabajo y la modalidad de contrato de la plantilla.", "A la antigüedad de la empresa y las sugerencias del cliente."], a: 0, j: "Se adecúa al número de trabajadores, los riesgos y la cercanía al centro médico." },
  { q: "Según el RD 486/1997, ¿a partir de qué número de trabajadores es obligatorio disponer en el centro de trabajo de un local destinado a primeros auxilios?", o: ["Más de 10 trabajadores.", "Más de 25 trabajadores.", "Más de 50 trabajadores.", "Más de 100 trabajadores."], a: 2, j: "Con más de 50 trabajadores es obligatorio el local de primeros auxilios." },
  { q: "Según el Real Decreto 486/1997, de 14 de abril, ¿cuál es el volumen mínimo no ocupado por trabajador que debe existir en los lugares de trabajo?", o: ["2 m³", "5 m³", "10 m³", "15 m³"], a: 2, j: "Son 10 m³ por trabajador, no ocupados." },
  { q: "Según la Directiva 2006/42/CE, ¿qué documentación y requisito de marcado debe cumplir una máquina antes de su comercialización o puesta en servicio en la Unión Europea?", o: ["Poseer una licencia de actividad municipal expedida por el ayuntamiento.", "Disponer de la Declaración CE de conformidad y llevar el marcado CE.", "Suscribir un seguro de responsabilidad civil por parte del comprador.", "Presentar una exención de evaluación de riesgos firmada."], a: 1, j: "Necesita Declaración CE de conformidad y marcado CE." },
  { q: "El choque eléctrico producido por el contacto de una persona con masas que se encuentran accidentalmente en tensión se define como:", o: ["Contacto eléctrico directo.", "Contacto eléctrico indirecto.", "Arco eléctrico de alta tensión.", "Cortocircuito de línea."], a: 1, j: "Contacto con masas puestas accidentalmente en tensión = contacto indirecto." },
  { q: "Según la clasificación normalizada de las clases de fuego, los incendios derivados de ingredientes de cocina (grasas y aceites vegetales o animales) se corresponden con la clase:", o: ["Clase A.", "Clase B.", "Clase D.", "Clase F."], a: 3, j: "Clase F: aceites y grasas de cocina." },
  { q: "El fuego de materiales sólidos como madera, papel, cartón, etc. se corresponde con la clase de fuego:", o: ["Clase A.", "Clase B.", "Clase D.", "Clase F."], a: 0, j: "Clase A: sólidos." },

  // --- Verdadero o Falso ---
  { t: "vf", q: "La falta de autonomía en la toma de decisiones es un factor de insatisfacción laboral.", o: ["Verdadero", "Falso"], a: 0, j: "Es una causa de insatisfacción laboral." },
  { t: "vf", q: "El reconocimiento y la valoración del trabajo realizado es un factor de insatisfacción laboral.", o: ["Verdadero", "Falso"], a: 1, j: "Al contrario: su ausencia genera insatisfacción." },
  { t: "vf", q: "La falta de apoyo de compañeros o de la dirección es un factor de insatisfacción laboral.", o: ["Verdadero", "Falso"], a: 0, j: "Es una causa de insatisfacción laboral." },
  { t: "vf", q: "Una buena conciliación entre la vida profesional y personal es un factor de insatisfacción laboral.", o: ["Verdadero", "Falso"], a: 1, j: "Es un factor de satisfacción; la mala conciliación es la que genera insatisfacción." },
  { t: "vf", q: "Un salario suficiente es un factor de insatisfacción laboral.", o: ["Verdadero", "Falso"], a: 1, j: "Es un factor de satisfacción; el salario insuficiente es el que genera insatisfacción." },
  { t: "vf", q: "En los espacios de trabajo destinados a oficinas, despachos o servicios, la altura mínima permitida desde el piso hasta el techo se puede reducir a 2,5 metros.", o: ["Verdadero", "Falso"], a: 0, j: "En oficinas, despachos y servicios la altura mínima es de 2,5 m." },
  { t: "vf", q: "El contacto eléctrico directo ocurre cuando una persona toca masas o elementos que se encuentran en tensión de manera accidental debido a un fallo de aislamiento.", o: ["Verdadero", "Falso"], a: 1, j: "Eso es contacto indirecto. El directo es con partes activas de la instalación." },
  { t: "vf", q: "Para comercializar o poner en servicio una máquina en la Unión Europea, el fabricante debe elaborar la Declaración CE de conformidad y colocar el marcado CE en el equipo.", o: ["Verdadero", "Falso"], a: 0, j: "Es un requisito de la Directiva 2006/42/CE." },
  { t: "vf", q: "La clasificación de fuegos de Clase F engloba aquellos incendios cuyo combustible son gases inflamables como el butano o el propano.", o: ["Verdadero", "Falso"], a: 1, j: "Clase F: aceites y grasas de cocina. Los gases son Clase C." },
  { t: "vf", q: "A partir de un nivel de ruido diario equivalente a 85 dB(A), el uso de EPI auditivos por parte de la plantilla pasa a ser obligatorio.", o: ["Verdadero", "Falso"], a: 0, j: "A partir de 85 dB(A) es obligatorio." },
  { t: "vf", q: "En la adopción de medidas preventivas, la protección individual (EPI) se debe anteponer siempre a las medidas de protección colectiva.", o: ["Verdadero", "Falso"], a: 1, j: "Siempre se antepone la protección colectiva a la individual." },
  { t: "vf", q: "Un conato de emergencia es un incidente o conato de incendio de pequeña entidad que puede ser controlado de forma rápida por el personal presente usando los medios portátiles de la zona.", o: ["Verdadero", "Falso"], a: 0, j: "Definición de conato de emergencia." },
  { t: "vf", q: "En el protocolo de primeros auxilios PAS (Proteger, Avisar, Socorrer), la primera acción indispensable del socorrista debe ser atajar las lesiones de la víctima antes de evaluar los peligros del entorno.", o: ["Verdadero", "Falso"], a: 1, j: "Primero se protege (evaluar peligros del entorno), después se avisa y luego se socorre." },
  { t: "vf", q: "Los centros de trabajo que cuentan con más de 50 personas trabajadoras están obligados a disponer de un local dedicado específicamente a primeros auxilios.", o: ["Verdadero", "Falso"], a: 0, j: "Lo exige el RD 486/1997 con más de 50 trabajadores." },
  { t: "vf", q: "La cantidad y las características del material del botiquín deben fijarse atendiendo de forma exclusiva al presupuesto anual de la empresa y al tamaño del edificio.", o: ["Verdadero", "Falso"], a: 1, j: "Se fijan según el número de trabajadores, los riesgos y la cercanía al centro médico." }
);