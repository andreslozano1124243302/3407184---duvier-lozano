// ============================================
// PROYECTO SEMANA 03: Calculadora de Dominio
// ============================================
// Dominio: Plataforma de Telemedicina
// Categoría: Salud y Bienestar
// ============================================

// ============================================
// SECCIÓN 1: Datos del dominio
// ============================================

const PRECIO_CONSULTA_GENERAL   = 45_000;  // precio base consulta medicina general
const PRECIO_CONSULTA_PEDIATRIA = 55_000;  // precio consulta pediatría
const PRECIO_CONSULTA_CARDIO    = 80_000;  // precio consulta cardiología
const MAX_CITAS_DIA             = 20;      // máximo de citas por día en la plataforma
const DESCUENTO_AFILIADO        = 0.15;    // 15% de descuento para pacientes afiliados
const COSTO_PLATAFORMA_MES      = 350_000; // costo operativo mensual de la plataforma

// ============================================
// SECCIÓN 2: Operaciones aritméticas
// ============================================
console.log("=== Operaciones básicas ===");

const citasGeneral   = 12;
const citasPediatria = 5;
const citasCardio    = 3;

// Total de citas del día
const totalCitas = citasGeneral + citasPediatria + citasCardio;
console.log("Total citas del día:", totalCitas);

// Citas disponibles restantes
const citasDisponibles = MAX_CITAS_DIA - totalCitas;
console.log("Citas disponibles aún:", citasDisponibles);

// Ingresos brutos del día
const ingresosBrutos = (citasGeneral * PRECIO_CONSULTA_GENERAL) +
                       (citasPediatria * PRECIO_CONSULTA_PEDIATRIA) +
                       (citasCardio * PRECIO_CONSULTA_CARDIO);
console.log("Ingresos brutos del día: $" + ingresosBrutos);

// Ingreso neto restando costo operativo diario (mensual / 30)
const costoOperativoDia = COSTO_PLATAFORMA_MES / 30;
const ingresosNetos = ingresosBrutos - costoOperativoDia;
console.log("Costo operativo del día: $" + costoOperativoDia.toFixed(0));
console.log("Ingresos netos del día:  $" + ingresosNetos.toFixed(0));

// Porcentaje de ocupación de la plataforma
const porcentajeOcupacion = (totalCitas / MAX_CITAS_DIA) * 100;
console.log("Porcentaje de ocupación:", porcentajeOcupacion + "%");

console.log("");

// ============================================
// SECCIÓN 3: Asignación compuesta
// ============================================
console.log("=== Asignación compuesta ===");

// Simulación de cobros acumulados durante el día
let totalCobrado = 0;

totalCobrado += 45_000; // primera consulta general
console.log("Tras consulta general:    $" + totalCobrado);

totalCobrado += 55_000; // consulta pediátrica
console.log("Tras consulta pediatría:  $" + totalCobrado);

totalCobrado += 80_000; // consulta cardiología
console.log("Tras consulta cardiología:$" + totalCobrado);

totalCobrado *= (1 - DESCUENTO_AFILIADO); // aplicar descuento del 15% a paquete afiliado
console.log("Con descuento afiliado:   $" + totalCobrado);

totalCobrado -= 10_000; // reembolso por cancelación
console.log("Tras reembolso cancelación:$" + totalCobrado);

console.log("");

// ============================================
// SECCIÓN 4: Comparación estricta
// ============================================
console.log("=== Validaciones con === ===");

const citasAgendadas = 20;
const agendaLlena = citasAgendadas === MAX_CITAS_DIA;
console.log("¿Agenda completa?", agendaLlena);

const calificacionMedico = 4.8;
const esCalificacionPerfecta = calificacionMedico === 5.0;
console.log("¿Calificación perfecta?", esCalificacionPerfecta);

const minutosEspera = 8;
const esperaAceptable = minutosEspera <= 10;
console.log("¿Tiempo de espera aceptable?", esperaAceptable);

const consultasHoy = 20;
const superaMeta = consultasHoy > 15;
console.log("¿Supera meta diaria de 15 citas?", superaMeta);

console.log("");

// ============================================
// SECCIÓN 5: Operadores lógicos
// ============================================
console.log("=== Condiciones lógicas ===");

const esMedicoAfiliado  = true;
const tieneDisponibilidad = true;
const estaVerificado    = true;
const pacienteAfiliado  = true;
const precioConsulta    = 55_000;

// Un médico puede atender si está afiliado a la plataforma Y tiene disponibilidad
const puedeAtender = esMedicoAfiliado && tieneDisponibilidad;
console.log("¿El médico puede atender?", puedeAtender);

// El paciente obtiene descuento si está afiliado O si la consulta supera $70.000
const obtienDescuento = pacienteAfiliado || precioConsulta >= 70_000;
console.log("¿Paciente obtiene descuento?", obtienDescuento);

// La plataforma alerta si el médico NO está verificado
const requiereRevision = !estaVerificado;
console.log("¿Médico requiere revisión?", requiereRevision);

// Consulta prioritaria: médico verificado Y tiempo de espera menor a 5 minutos
const esConsultaPrioritaria = estaVerificado && minutosEspera < 5;
console.log("¿Consulta prioritaria?", esConsultaPrioritaria);

console.log("");

// ============================================
// SECCIÓN 6: Resumen final
// ============================================
console.log("=== Resumen ===");

console.log("Dominio:               Plataforma de Telemedicina");
console.log("Total citas del día:   " + totalCitas + " de " + MAX_CITAS_DIA);
console.log("Ocupación:             " + porcentajeOcupacion + "%");
console.log("Ingresos brutos:       $" + ingresosBrutos);
console.log("Ingresos netos:        $" + ingresosNetos.toFixed(0));
console.log("¿Agenda completa?      " + agendaLlena);
console.log("¿Supera meta diaria?   " + superaMeta);

console.log("");
