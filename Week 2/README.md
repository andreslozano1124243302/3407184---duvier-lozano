# 🏥 Proyecto Semana 02 - Ficha de Datos del Dominio

## ¿De qué trata este proyecto?

Este script muestra en consola una ficha de datos de mi dominio asignado: **Plataforma de Telemedicina** 🩺

La idea es practicar el uso de variables, tipos de datos, `typeof` y conversiones en JavaScript.

---

## 🗂️ Mi dominio

Trabajé con una plataforma llamada **PLATAFORMA DE TELEMEDICINA**, que conecta a pacientes con profesionales de la salud para realizar consultas médicas en línea.

Creé la ficha de una consulta:

* 👩‍⚕️ **Dra. Valentina Ríos - Pediatría** — Salud y Bienestar - Consulta Pediátrica — Precio: $55.000

---

## 📄 ¿Qué incluye el script?

* 🟦 Variables con los 4 tipos que pedían: `string`, `number`, `boolean` y `null`
* 🔍 Uso de `typeof` para verificar cada tipo
* 🔄 Conversiones explícitas con `String()` y `Number()`
* 💲 Separadores de miles con `_` en los números grandes (ej: `55_000`)
* ❌ El valor `null` para el médico de reemplazo que todavía no está asignado

---

## 🗁 Estructura

```
week 1/
├── README.md
└── starter/
    └── script.js
```

---

## 📝 Notas

* ⚠️ El `typeof null` devuelve `"object"` — es un bug viejo de JavaScript
* 🔢 Usé `Number(isAvailableNow)` para convertir la disponibilidad del médico a número (`true` → `1`)
* 💬 Agregué `String(itemQuantity)` para mostrar el precio de la consulta como texto con formato
* ✅ Todos los booleanos tienen prefijo `is` como pedían (ej: `isAvailableNow`)