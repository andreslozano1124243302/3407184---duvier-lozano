// ============================================
// PROYECTO SEMANA 06: Reporte con Bucles
// Dominio: Plataforma de Telemedicina
// Categoría: Salud y Bienestar
// ============================================
//
// Ejecuta con: node starter/script.js
// ============================================

// ============================================
// SECCIÓN 1: Datos del dominio
// ============================================
// Cada objeto representa un médico registrado en la plataforma.
// La propiedad value representa la calificación promedio (sobre 5.0)

const doctors = [
  { name: "Dra. Valentina Ríos",    category: "pediatria",    value: 4.8 },
  { name: "Dr. Camilo Herrera",     category: "cardiologia",  value: 4.2 },
  { name: "Dra. Sofía Mendoza",     category: "general",      value: 3.9 },
  { name: "Dr. Andrés Morales",     category: "general",      value: 4.5 },
  { name: "Dra. Laura Castillo",    category: "dermatologia", value: 3.6 },
  { name: "Dr. Miguel Ángel Ruiz",  category: "psicologia",   value: 4.7 },
  { name: "Dra. Paola Vargas",      category: "cardiologia",  value: 3.2 },
  { name: "Dr. Sebastián Torres",   category: "pediatria",    value: 4.1 },
];

// Especialidades disponibles en la plataforma
const categories = [
  "general",
  "pediatria",
  "cardiologia",
  "dermatologia",
  "psicologia",
];

// Etiqueta descriptiva para el valor numérico
const valueLabel = "calificación";

// ============================================
// SECCIÓN 2: Listado completo con for...of
// ============================================
console.log("=== LISTADO COMPLETO ===");

let lineNumber = 0;

for (const item of doctors) {
  lineNumber++;
  console.log(`${lineNumber}. ${item.name} — ${item.category} — ${valueLabel}: ${item.value}`);
}

console.log("");

// ============================================
// SECCIÓN 3: Contadores por categoría
// ============================================
console.log("=== CONTEO POR CATEGORÍA ===");

for (const category of categories) {
  let count = 0;

  for (const item of doctors) {
    if (item.category === category) count++;
  }

  console.log(`${category}: ${count} médico(s)`);
}

console.log("");

// ============================================
// SECCIÓN 4: Totales y promedio (acumulador)
// ============================================
console.log("=== ESTADÍSTICAS ===");

let totalValue = 0;

for (const item of doctors) {
  totalValue += item.value;
}

// Calcula el promedio de calificaciones de todos los médicos
const averageValue = doctors.length > 0 ? totalValue / doctors.length : 0;

console.log(`Total ${valueLabel}: ${totalValue.toFixed(1)}`);
console.log(`Promedio ${valueLabel}: ${averageValue.toFixed(1)}`);

console.log("");

// ============================================
// SECCIÓN 5: Máximo y mínimo
// ============================================
console.log("=== MÁXIMO Y MÍNIMO ===");

let maxItem = doctors[0] ?? null;
let minItem = doctors[0] ?? null;

if (doctors.length > 0) {
  // Recorre todos los médicos para encontrar la mayor y menor calificación
  for (const item of doctors) {
    if (item.value > maxItem.value) maxItem = item;
    if (item.value < minItem.value) minItem = item;
  }

  console.log(`Mayor ${valueLabel}: ${maxItem?.name} (${maxItem?.value})`);
  console.log(`Menor ${valueLabel}: ${minItem?.name} (${minItem?.value})`);
}

console.log("");

// ============================================
// SECCIÓN 6: Reporte numerado con for clásico
// ============================================
console.log("=== REPORTE DETALLADO ===");

for (let i = 0; i < doctors.length; i++) {
  const item = doctors[i];

  // Determina si el médico está sobre o bajo el promedio de calificaciones
  const comparison = item.value >= averageValue ? "sobre el promedio" : "bajo el promedio";

  console.log(`${i + 1}. ${item.name} (${item.value}) — ${comparison}`);
}

console.log("");
console.log("=== FIN DEL REPORTE ===");