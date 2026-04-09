// ============================================
// SEMANA 08 — PROYECTO: Gestión de Inventario
// Dominio: Plataforma de Telemedicina
// Categoría: Salud y Bienestar
// ============================================

"use strict";

// ---- CONFIGURA TU DOMINIO ----
const DOMAIN_NAME = "Plataforma de Telemedicina";
const VALUE_LABEL = "médicos";

// ============================================
// 1. ARRAY INICIAL — Médicos registrados
// ============================================

// Cada objeto representa un médico registrado en la plataforma
const items = [
  { id: 1, name: "Dra. Valentina Ríos",   specialty: "pediatria",    price: 55_000, rating: 4.8, active: true  },
  { id: 2, name: "Dr. Camilo Herrera",    specialty: "cardiologia",  price: 80_000, rating: 4.2, active: true  },
  { id: 3, name: "Dra. Sofía Mendoza",    specialty: "general",      price: 45_000, rating: 3.9, active: true  },
  { id: 4, name: "Dr. Andrés Morales",    specialty: "general",      price: 45_000, rating: 4.5, active: true  },
  { id: 5, name: "Dra. Laura Castillo",   specialty: "dermatologia", price: 65_000, rating: 3.6, active: false },
  { id: 6, name: "Dr. Miguel Ángel Ruiz", specialty: "psicologia",   price: 70_000, rating: 4.7, active: true  },
];

// ============================================
// 2. FUNCIONES DE GESTIÓN
// ============================================

/**
 * Agrega un nuevo médico al registro de la plataforma
 * @param {Object} newItem - Médico a agregar
 */
const addItem = (newItem) => {
  items.push(newItem);
  console.log(`✅ Médico agregado: ${newItem.name}`);
};

/**
 * Elimina el último médico del registro
 * @returns {Object} El médico eliminado
 */
const removeLastItem = () => {
  const removed = items.pop();
  console.log(`🗑️  Médico removido del registro: ${removed?.name}`);
  return removed;
};

/**
 * Agrega un médico de urgencias al inicio del registro (prioridad alta)
 * @param {Object} priorityItem - Médico a agregar con prioridad
 */
const addPriorityItem = (priorityItem) => {
  items.unshift(priorityItem);
  console.log(`🚨 Médico prioritario agregado: ${priorityItem.name}`);
};

/**
 * Elimina un médico por su posición en el registro (índice)
 * @param {number} index - Posición del médico a eliminar
 */
const removeByIndex = (index) => {
  const removed = items.splice(index, 1);
  console.log(`❌ Médico eliminado en posición ${index}: ${removed[0]?.name}`);
};

/**
 * Obtiene todos los médicos activos y disponibles en la plataforma
 * @returns {Array} Array de médicos activos
 */
const getActiveItems = () => {
  return items.filter((doctor) => doctor.active === true);
};

/**
 * Busca un médico por su nombre en el registro
 * @param {string} name - Nombre a buscar
 * @returns {Object|undefined} El médico encontrado o undefined
 */
const findByName = (name) => {
  return items.find((doctor) => doctor.name === name);
};

/**
 * Formatea la información de un médico para mostrar en el reporte
 * @param {Object} item - Médico a formatear
 * @returns {string} Texto formateado
 */
const formatItem = (item) => {
  const estado = item.active ? "🟢 Activo" : "🔴 Inactivo";
  return `[${item.id}] ${item.name} — ${item.specialty} — $${item.price.toLocaleString()} — ⭐ ${item.rating} — ${estado}`;
};

// ============================================
// 3. REPORTE
// ============================================

console.log(`\n${"=".repeat(50)}`);
console.log(`🏥 GESTIÓN DE ${DOMAIN_NAME.toUpperCase()}`);
console.log(`${"=".repeat(50)}\n`);

// Estado inicial del registro
console.log(`📋 Registro inicial (${items.length} ${VALUE_LABEL}):`);
items.forEach((item) => {
  console.log(`  ${formatItem(item)}`);
});

console.log("\n--- Operaciones de mutación ---\n");

// Agregar un nuevo médico al final del registro
addItem({
  id: 7,
  name: "Dra. Paola Vargas",
  specialty: "cardiologia",
  price: 80_000,
  rating: 3.2,
  active: true,
});

// Agregar médico de urgencias con prioridad al inicio
addPriorityItem({
  id: 0,
  name: "Dr. Urgencias Ramírez",
  specialty: "urgencias",
  price: 95_000,
  rating: 4.9,
  active: true,
});

// Eliminar el médico en la posición 3 (Dra. Sofía Mendoza tras las inserciones)
removeByIndex(3);

// Eliminar el último médico del registro
removeLastItem();

console.log("\n--- Registro después de mutaciones ---\n");
items.forEach((item) => {
  console.log(`  ${formatItem(item)}`);
});

console.log("\n--- Búsqueda y filtrado ---\n");

// Buscar un médico específico por nombre
const found = findByName("Dr. Camilo Herrera");
console.log(`🔍 Búsqueda 'Dr. Camilo Herrera': ${found ? found.name + " — " + found.specialty : "No encontrado"}`);

// Mostrar cuántos médicos están activos
const activeItems = getActiveItems();
console.log(`👨‍⚕️ Médicos activos: ${activeItems.length} de ${items.length}`);

// Snapshot inmutable — copia del registro actual sin modificar items
const snapshot = [...items, {
  id: 99,
  name: "Dr. Temporal Gómez",
  specialty: "general",
  price: 45_000,
  rating: 4.0,
  active: true,
}];
console.log(`📸 Snapshot con médico extra: ${snapshot.length} registros (items original: ${items.length})`);

console.log("\n--- Transformación con map ---\n");

// Obtener solo los nombres de los médicos registrados
const names = items.map((doctor) => doctor.name);
console.log("👤 Nombres registrados:", names);

// Calcular precios con descuento VIP del 15% para cada médico
const discountedPrices = items.map((doctor) => ({
  name: doctor.name,
  precioVIP: +(doctor.price * 0.85).toFixed(0),
}));
console.log("\n💳 Precios con descuento VIP (15%):");
discountedPrices.forEach((d) => {
  console.log(`  ${d.name}: $${d.precioVIP.toLocaleString()}`);
});

console.log("\n--- Resumen final ---\n");
console.log(`Total en registro: ${items.length} ${VALUE_LABEL}`);
const activeCount = getActiveItems().length;
console.log(`Activos: ${activeCount} | Inactivos: ${items.length - activeCount}`);

console.log(`\n${"=".repeat(50)}`);
console.log("✅ Reporte completado");
console.log(`${"=".repeat(50)}\n`);