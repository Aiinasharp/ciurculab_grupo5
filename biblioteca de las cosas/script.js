/* ===== DATOS (edítalos aquí) ===== */
// [id, nombre, a, m, b, inicio, fin, holgura]
const ACT = [
  ["A", "Encuesta de necesidades", 1, 2, 3, 0, 2, 0],
  ["B", "Acuerdo con la UAB", 2, 3, 10, 0, 4, 1],
  ["C", "Campaña de recogida", 1, 3, 5, 2, 5, 0],
  ["D", "Inventario y etiquetado", 1, 2, 3, 5, 7, 0],
  ["E", "App con AppSheet", 1, 2, 9, 2, 5, 2],
  ["F", "Normas y voluntariado", 1, 1, 1, 4, 5, 2],
  ["G", "Adecuación del espacio", 1, 3, 5, 4, 7, 1],
  ["H", "Prueba piloto", 1, 1, 1, 7, 8, 0],
  ["I", "Inauguración", 1, 1, 1, 8, 9, 0]
];
const GASTOS = [
  ["Mantenimiento", 3000], ["Reposición de objetos", 3500], ["Seguro", 1500],
  ["Software y servicios", 600], ["Formación y guías", 2400], ["Comunicación", 1000],
  ["Adecuación del espacio", 2000], ["Imprevistos", 1000]
];
const INGRESOS = [["Aportación UAB", 9000], ["Cuotas (250 × 12 €)", 3000], ["Ayudas externas", 3000]];
const RIESGOS = [
  ["Retraso en el acuerdo con la UAB", 15, "Iniciar en la semana 1 y tener un espacio alternativo"],
  ["Pocas donaciones de objetos", 12, "Campaña temprana y compra de un fondo mínimo"],
  ["Límite del plan gratuito de AppSheet", 12, "Pasar a plan de pago o exportar los datos"],
  ["Falta de voluntariado", 12, "Reconocimiento académico y turnos cortos"],
  ["Daños o retrasos en devoluciones", 12, "Normas claras, avisos y fianza simbólica"]
];
// URL de la app de AppSheet (pégala aquí cuando la tengas)
const URL_APP = "";

/* ===== AYUDAS ===== */
const f = n => n.toFixed(2).replace(".", ",");
const eur = n => n.toLocaleString("es-ES") + " €";

/* ===== GANTT ===== */
let g = '<div></div>';
for (let s = 1; s <= 10; s++) g += `<div class="s">${s}</div>`;
ACT.forEach(x => {
  g += `<div class="n"><b>${x[0]}</b> ${x[1]}</div>`;
  for (let s = 1; s <= 10; s++) {
    let c = "";
    if (s > x[5] && s <= x[6]) c = `<div class="barra ${x[7] === 0 ? "k" : ""}"></div>`;
    else if (s > x[6] && s <= x[6] + x[7]) c = '<div class="hol"></div>';
    g += `<div class="c">${c}</div>`;
  }
});
document.getElementById("gantt").innerHTML = g;

/* ===== TABLA PERT ===== */
document.querySelector("#pert tbody").innerHTML = ACT.map(x =>
  `<tr class="${x[7] === 0 ? "k" : ""}"><td><b>${x[0]}</b> ${x[1]}</td><td>${x[2]}</td><td>${x[3]}</td><td>${x[4]}</td>` +
  `<td>${f((x[2] + 4 * x[3] + x[4]) / 6)}</td><td>${f(Math.pow((x[4] - x[2]) / 6, 2))}</td><td>${x[7]}</td></tr>`
).join("");

/* ===== PRESUPUESTO ===== */
function barras(id, datos) {
  const max = Math.max(...datos.map(d => d[1]));
  document.getElementById(id).innerHTML = datos.map(d =>
    `<div class="fila"><span>${d[0]}</span><i style="width:${d[1] / max * 100}%"></i><span>${eur(d[1])}</span></div>`
  ).join("");
}
barras("gastos", GASTOS);
barras("ingresos", INGRESOS);

/* ===== RIESGOS ===== */
document.querySelector("#riesgos tbody").innerHTML = RIESGOS.map(r =>
  `<tr><td>${r[0]}</td><td>${r[1]}</td><td style="text-align:left">${r[2]}</td></tr>`
).join("");

/* ===== ENLACE A LA APP ===== */
const enlace = document.getElementById("enlaceApp");
if (URL_APP) { enlace.href = URL_APP; enlace.target = "_blank"; enlace.rel = "noopener"; }
else { enlace.style.display = "none"; }
