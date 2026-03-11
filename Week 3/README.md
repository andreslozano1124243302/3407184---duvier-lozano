# Proyecto Semana 03: Calculadora de Dominio

> **🎯 ÚNICO ENTREGABLE**: Este proyecto es el **único entregable obligatorio** para aprobar la semana.

## 🎯 Objetivo

Construir una **calculadora multi-operación** aplicada al dominio asignado, usando todos los operadores aprendidos esta semana: aritméticos, de asignación compuesta, de comparación estricta y lógicos.

## 📋 Mi Dominio Asignado

**Dominio**: Plataforma de Telemedicina 🏥

La plataforma conecta pacientes con médicos especializados para realizar consultas en línea. La calculadora simula la operación diaria: citas agendadas por especialidad, ingresos brutos y netos, descuentos para afiliados y validaciones de disponibilidad médica.

## ✅ Requisitos Funcionales Implementados

1. **Operaciones aritméticas** (`+`, `-`, `*`, `/`)
   - Total de citas del día por especialidad
   - Ingresos brutos sumando todas las consultas
   - Costo operativo diario (`costoPlatformaMes / 30`)
   - Ingresos netos restando el costo operativo
   - Porcentaje de ocupación de la agenda

2. **Operadores de asignación compuesta** (`+=`, `*=`, `-=`)
   - Acumulación de cobros durante el día
   - Aplicación del descuento del 15% a pacientes afiliados
   - Descuento por reembolso de cancelación

3. **Comparación estricta** (`===`, `<=`, `>`)
   - Verificar si la agenda está completa (`===`)
   - Verificar si la calificación del médico es perfecta (`===`)
   - Validar tiempo de espera aceptable (`<=`)
   - Verificar si se supera la meta diaria de citas (`>`)

4. **Operadores lógicos** (`&&`, `||`, `!`)
   - Médico puede atender si está afiliado Y tiene disponibilidad
   - Paciente obtiene descuento si está afiliado O consulta supera $70.000
   - Alerta si el médico NO está verificado
   - Consulta prioritaria si está verificado Y espera es menor a 5 minutos

5. **Numeric separators** en todos los precios (`45_000`, `55_000`, `80_000`, `350_000`)

6. **`console.log()`** con todos los resultados etiquetados y en español

## 🛠️ Archivos del Proyecto

```
week 1/
├── README.md          ← estás aquí
└── starter/
    └── script.js      ← calculadora implementada
```

## 🚀 Cómo ejecutar

```bash
node starter/script.js
```

## 📊 Salida esperada en consola

```
=== Operaciones básicas ===
Total citas del día: 20
Citas disponibles aún: 0
Ingresos brutos del día: $1055000
Costo operativo del día: $11667
Ingresos netos del día:  $1043333
Porcentaje de ocupación: 100%

=== Asignación compuesta ===
Tras consulta general:     $45000
Tras consulta pediatría:   $100000
Tras consulta cardiología: $180000
Con descuento afiliado:    $153000
Tras reembolso cancelación:$143000

=== Validaciones con === ===
¿Agenda completa? true
¿Calificación perfecta? false
¿Tiempo de espera aceptable? true
¿Supera meta diaria de 15 citas? true

=== Condiciones lógicas ===
¿El médico puede atender? true
¿Paciente obtiene descuento? true
¿Médico requiere revisión? false
¿Consulta prioritaria? false

=== Resumen ===
Dominio:               Plataforma de Telemedicina
Total citas del día:   20 de 20
Ocupación:             100%
Ingresos brutos:       $1055000
Ingresos netos:        $1043333
¿Agenda completa?      true
¿Supera meta diaria?   true
```

## 📊 Criterios de Evaluación

| Criterio                                       | Puntos  |
| ---------------------------------------------- | ------- |
| La calculadora funciona sin errores            | 20      |
| Uso correcto de operadores aritméticos         | 20      |
| Uso de asignación compuesta (mínimo 2)         | 15      |
| Uso de `===` / `!==` (nunca `==`)              | 15      |
| Uso de operadores lógicos                      | 10      |
| Coherencia con el dominio asignado             | 10      |
| Nomenclatura en inglés, comentarios en español | 10      |
| **Total**                                      | **100** |

> ⚠️ **Penalizaciones**: -5 pts por cada uso de `var`, -5 pts por usar `==` en lugar de `===`
