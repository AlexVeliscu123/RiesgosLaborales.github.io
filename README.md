# 🦺 Test de Riesgos Laborales (PRL)

Web con pruebas independientes sobre Prevención de Riesgos Laborales que funciona en PC, móvil y tablet sin instalar nada. Al entrar, cada persona elige qué practicar:

- **📘 Test teórico**
  - **📝 Preguntas tipo test**: LPRL, accidentes, factores de riesgo, deberes y derechos.
  - **✅ Verdadero o Falso**: afirmaciones sobre prevención, formación y derechos.
- **🧪 Práctica**
  - **📋 Ejercicio 1: Conceptos**: identificar el concepto de PRL de cada definición, más una tabla de relacionar (ejercicio 1.11).
  - **⚠️ Ejercicio 2: Situaciones**: aplicar la normativa a casos prácticos y factores de riesgo.
- **🎓 Simulación de examen**: se desbloquea al llegar al 80 % de probabilidad de aprobar. Mezcla preguntas de teoría, V/F y práctica.

## Características

- Menú inicial con submenús para el test teórico y la práctica (las preguntas de cada bloque no se mezclan)
- Opción de mezclar el orden de las preguntas
- Corrección inmediata de cada pregunta, con justificación
- Resultado con porcentaje, mensaje y mejor nota guardada en el navegador
- Revisión de fallos con tu respuesta, la correcta y la justificación
- Botón **Repetir solo los fallos**
- Atajos de teclado en PC (A–F o 1–6 según las opciones; Enter para continuar)
- Diseño adaptado a móvil, con modo claro y oscuro automático y botón ☀️/🌙 para cambiarlo a mano
- 🎯 **Probabilidad de aprobar**: se calcula con tus últimos 5 intentos de cada test (los más recientes pesan más)
- 🔍 **Buscador de ayuda** (`asistente.js`): responde dudas sobre conceptos de PRL usando un glosario y las preguntas del test
- Nombre de usuario: se pide la primera vez y se guarda en el navegador (`nombre.js`)
- 🏆 **Ranking** (`ranking.js`): lista de mejor a peor según la probabilidad de aprobar. Guarda solo nombre de usuario y porcentaje en el nodo `ranking-prl`
- Personas en línea y última conexión (`presencia.js`). Los nombres son públicos y la última conexión se borra a las 24 horas

Todo lo online usa Firebase Realtime Database y requiere publicar las reglas de `reglas-firebase.json` (Firebase → Realtime Database → Reglas).

## Publicar en GitHub Pages

1. Sube estos archivos a un repositorio: `index.html`, `style.css`, `favicon.svg`, `questions.js`, `practica.js`, `nombre.js`, `script.js`, `asistente.js`, `presencia.js`, `ranking.js`.
2. En GitHub: **Settings → Pages → Build and deployment**.
3. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda y, en un minuto, tendrás la web en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

Si cambias un archivo `.js` o `.css`, sube también el número de versión en `index.html` (por ejemplo `ranking.js?v=2`) para que el navegador no use la copia antigua.

## Editar preguntas

- **Test teórico y V/F**: `questions.js`. Cada pregunta tiene el enunciado (`q`), las opciones (`o`) y el índice de la correcta (`a`: 0 = A, 1 = B, 2 = C, 3 = D). Para verdadero/falso se añade `t: "vf"`. La justificación (`j`) es opcional.
- **Prácticas**: `practica.js`. Los conceptos y situaciones se definen al principio de cada ejercicio, y `a` indica la posición de la respuesta correcta en esa lista.

Los contadores del menú se actualizan solos según las preguntas que haya en cada archivo.

## Datos guardados

- En el navegador (`localStorage`): tema, nombre, mejor nota e historial de intentos (claves que empiezan por `test-prl-`).
- En Firebase: `presencia`, `usuarios` y `ranking-prl`.
