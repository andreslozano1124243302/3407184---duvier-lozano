// ============================================
// PROYECTO SEMANA 07 — Librería de Funciones
// Dominio: Plataforma de Telemedicina
// Categoría: Salud y Bienestar
// ============================================

"use strict"; // activa el modo estricto — mejores errores

// ============================================
// SECCIÓN 1: Constantes y datos del dominio
// ============================================

const DOMAIN_NAME  = "Plataforma de Telemedicina";
const VALUE_LABEL  = "calificación";  // valor numérico principal
const CURRENCY     = "COP";           // moneda para precios de consulta
const DISCOUNT_VIP = 0.15;            // descuento del 15% para pacientes VIP

// Array de médicos registrados en la plataforma
const items = [
  { id: 1, name: "Dra. Valentina Ríos",   category: "pediatria",    value: 4.8, price: 55_000, active: true  },
  { id: 2, name: "Dr. Camilo Herrera",    category: "cardiologia",  value: 4.2, price: 80_000, active: true  },
  { id: 3, name: "Dra. Sofía Mendoza",    category: "general",      value: 3.9, price: 45_000, active: true  },
  { id: 4, name: "Dr. Andrés Morales",    category: "general",      value: 4.5, price: 45_000, active: true  },
  { id: 5, name: "Dra. Laura Castillo",   category: "dermatologia", value: 3.6, price: 65_000, active: false },
  { id: 6, name: "Dr. Miguel Ángel Ruiz", category: "psicologia",   value: 4.7, price: 70_000, active: true  },
  { id: 7, name: "Dra. Paola Vargas",     category: "cardiologia",  value: 3.2, price: 80_000, active: false },
  { id: 8, name: "Dr. Sebastián Torres",  category: "pediatria",    value: 4.1, price: 55_000, active: true  },
];

// ============================================
// SECCIÓN 2: Función de formato
// ============================================

// Formatea la información de un médico para mostrar en pantalla
const formatItem = (doctor) =>
  `🩺 ${doctor.name} [${doctor.category}] — ${VALUE_LABEL}: ${doctor.value} — consulta: $${doctor.price.toLocaleString()}`;

// ============================================
// SECCIÓN 3: Función de cálculo (pura)
// ============================================

// Calcula el precio final de una consulta aplicando un descuento opcional
// Es una función pura: mismo input siempre produce el mismo output
const calculateValue = (price, discountPct = 0) =>
  +(price * (1 - discountPct / 100)).toFixed(0);

// ============================================
// SECCIÓN 4: Función de validación
// ============================================

// Verifica si un médico está activo y disponible para atender en la plataforma
const isValid = (doctor) => doctor.active === true;

// ============================================
// SECCIÓN 5: Función con parámetro por defecto
// ============================================

// Formatea el precio de una consulta con moneda y descuento por defecto
const formatWithDefault = (value, label = VALUE_LABEL, currency = "") =>
  currency
    ? `${label}: ${currency} ${Number(value).toLocaleString()}`
    : `${label}: ${value}`;

// ============================================
// SECCIÓN 6: Reporte usando las funciones
// ============================================

console.log(`\n${"═".repeat(45)}`);
console.log(`   REPORTE — ${DOMAIN_NAME}`);
console.log(`${"═".repeat(45)}`);

if (items.length === 0) {
  console.log("\n⚠️  No hay médicos registrados.");
} else {

  // --- Listado de médicos ---
  console.log("\n📋 Listado de médicos:");
  let lineNumber = 1;
  for (const item of items) {
    console.log(`  ${lineNumber}. ${formatItem(item)}`);
    lineNumber++;
  }

  // --- Validación: médicos activos ---
  let validCount = 0;
  for (const item of items) {
    if (isValid(item)) validCount++;
  }
  console.log(`\n✅ Médicos activos: ${validCount} / ${items.length}`);

  // --- Cálculo: promedio de calificaciones ---
  let totalValue = 0;
  for (const item of items) {
    totalValue += calculateValue(item.value, 0); // sin descuento — calificación pura
  }
  const averageValue = totalValue / items.length;
  console.log(formatWithDefault(averageValue.toFixed(2), `Promedio ${VALUE_LABEL}`));

  // --- Cálculo: precio con descuento VIP ---
  console.log("\n💳 Precios con descuento VIP (15%):");
  for (const item of items) {
    const discountedPrice = calculateValue(item.price, DISCOUNT_VIP * 100);
    console.log(`  ${item.name}: precio final: ${CURRENCY} ${discountedPrice.toLocaleString()}`);
  }
}

console.log(`\n${"═".repeat(45)}\n`);