// ============================================
// PROYECTO SEMANA 04: Generador de Mensajes
// ============================================
//
// 🎯 OBJETIVO: Construir un generador de mensajes
//    en consola usando métodos de string y
//    template literals.
//
// 📋 DOMINIO: Plataforma de Telemedicina
//    Categoría: Salud y Bienestar
//
// ============================================

// ============================================
// SECCIÓN 1: Datos del dominio
// ============================================

// Nombre del dominio asignado
const DOMAIN_NAME = "Plataforma de Telemedicina";

// Nombre del médico con espacios intencionales para aplicar trim()
const rawEntityName = "  Dra. Valentina Ríos  ";

// Especialidad médica de la doctora
const entityCategory = "Salud y Bienestar - Pediatría";

// Código identificador del médico en la plataforma
const entityCode = "TLM-047";

// Descripción del perfil médico — contiene palabras clave del dominio
const entityDescription = "Médica pediatra con 8 años de experiencia en consulta virtual y atención de pacientes en telemedicina.";

// Precio de la consulta pediátrica en pesos colombianos
const mainValue = 55_000;

// ¿La doctora está disponible para atender consultas?
const isActive = true;


// ============================================
// SECCIÓN 2: Transformaciones de string
// ============================================

// Eliminar espacios al inicio y al final del nombre
const entityName = rawEntityName.trim();

// Nombre en mayúsculas para el encabezado de la ficha
const entityNameUpper = entityName.toUpperCase();

// Nombre en minúsculas para referencias internas
const entityNameLower = entityName.toLowerCase();

// Extraer prefijo "TLM" del código para validación
const codePrefix = entityCode.slice(0, 3);


// ============================================
// SECCIÓN 3: Validaciones con búsqueda
// ============================================

// Verificar que el código inicia con el prefijo TLM (Telemedicina)
const hasValidPrefix = entityCode.startsWith(codePrefix);

// Verificar que la descripción menciona la palabra "telemedicina"
const descriptionIsRelevant = entityDescription.includes("telemedicina");

// Verificar que el código termina con "047" (número de registro)
const hasValidSuffix = entityCode.endsWith("047");


// ============================================
// SECCIÓN 4: Generación de la ficha principal
// ============================================

const separator    = "=".repeat(45);
const subSeparator = "-".repeat(45);

// Ficha completa del médico usando template literals
const mainCard = `
${separator}
  ${DOMAIN_NAME.toUpperCase()} — FICHA DE ENTIDAD
${separator}
Nombre:      ${entityNameUpper}
Categoría:   ${entityCategory}
Código:      ${entityCode}
Prefijo:     ${codePrefix}
Valor:       $${mainValue}
Estado:      ${isActive ? "Activo" : "Inactivo"}

${subSeparator}
Descripción:
${entityDescription}
${separator}
`;

console.log(mainCard);


// ============================================
// SECCIÓN 5: Validaciones
// ============================================

console.log("--- Validaciones ---");
console.log(`¿Código empieza con '${codePrefix}'?: ${hasValidPrefix}`);
console.log(`¿Descripción menciona 'telemedicina'?: ${descriptionIsRelevant}`);
console.log(`¿Código termina con '047'?: ${hasValidSuffix}`);
console.log("");


// ============================================
// SECCIÓN 6: Mensaje de notificación corto
// ============================================

console.log("--- Notificación ---");

// Mensaje de alerta cuando un nuevo médico está disponible en la plataforma
const notification = `📢 Nuevo médico disponible: ${entityName} (${entityCode})`;
console.log(notification);
console.log("");
