# Proyecto Semana 07 — Librería de Funciones Reutilizables

> **🎯 ÚNICO ENTREGABLE**: Este proyecto es el **único entregable obligatorio** para aprobar la semana.

---

## 🎯 Objetivo

Construir una librería de funciones reutilizables aplicada a la **Plataforma de Telemedicina**. Cada función está bien nombrada, recibe información por parámetros, devuelve un valor con `return` y está separada del código que produce efectos (`console.log`).

---

## 📋 Mi Dominio Asignado

**Dominio**: Plataforma de Telemedicina 🏥  
**Categoría**: Salud y Bienestar  
**Elemento**: Médico registrado en la plataforma  
**Valor numérico**: Calificación promedio (sobre 5.0) y precio de consulta (COP)

---

## ✅ Requisitos Funcionales Implementados

**Sección 1 — Datos del dominio**
8 médicos con `id`, `name`, `category`, `value` (calificación), `price` (precio consulta) y `active`. Constantes globales: `DOMAIN_NAME`, `VALUE_LABEL`, `CURRENCY`, `DISCOUNT_VIP`.

**Sección 2 — Función de formato**
```js
const formatItem = (doctor) =>
  `🩺 ${doctor.name} [${doctor.category}] — calificación: ${doctor.value} — consulta: $${doctor.price.toLocaleString()}`
```

**Sección 3 — Función de cálculo (pura)**
```js
const calculateValue = (price, discountPct = 0) =>
  +(price * (1 - discountPct / 100)).toFixed(0)
```
Calcula el precio final de una consulta aplicando un descuento opcional.

**Sección 4 — Función de validación**
```js
const isValid = (doctor) => doctor.active === true
```
Verifica si el médico está activo y disponible para atender en la plataforma.

**Sección 5 — Función con parámetro por defecto**
```js
const formatWithDefault = (value, label = VALUE_LABEL, currency = "") =>
  currency ? `${label}: ${currency} ${Number(value).toLocaleString()}` : `${label}: ${value}`
```

**Sección 6 — Reporte usando las funciones**
Recorre el array con `for...of` usando `formatItem`, `isValid` y `calculateValue` como callbacks de formato y validación.

---

## 📊 Salida esperada en consola

```
═════════════════════════════════════════════
   REPORTE — Plataforma de Telemedicina
═════════════════════════════════════════════

📋 Listado de médicos:
  1. 🩺 Dra. Valentina Ríos [pediatria] — calificación: 4.8 — consulta: $55,000
  2. 🩺 Dr. Camilo Herrera [cardiologia] — calificación: 4.2 — consulta: $80,000
  3. 🩺 Dra. Sofía Mendoza [general] — calificación: 3.9 — consulta: $45,000
  4. 🩺 Dr. Andrés Morales [general] — calificación: 4.5 — consulta: $45,000
  5. 🩺 Dra. Laura Castillo [dermatologia] — calificación: 3.6 — consulta: $65,000
  6. 🩺 Dr. Miguel Ángel Ruiz [psicologia] — calificación: 4.7 — consulta: $70,000
  7. 🩺 Dra. Paola Vargas [cardiologia] — calificación: 3.2 — consulta: $80,000
  8. 🩺 Dr. Sebastián Torres [pediatria] — calificación: 4.1 — consulta: $55,000

✅ Médicos activos: 6 / 8
Promedio calificación: 4.25

💳 Precios con descuento VIP (15%):
  Dra. Valentina Ríos: precio final: COP 46,750
  Dr. Camilo Herrera: precio final: COP 68,000
  Dra. Sofía Mendoza: precio final: COP 38,250
  Dr. Andrés Morales: precio final: COP 38,250
  Dra. Laura Castillo: precio final: COP 55,250
  Dr. Miguel Ángel Ruiz: precio final: COP 59,500
  Dra. Paola Vargas: precio final: COP 68,000
  Dr. Sebastián Torres: precio final: COP 46,750

═════════════════════════════════════════════
```

---

## 🏗️ Estructura

```
week 1/
└── starter/
    └── script.js   ← implementación completa
```

---

## 🛠️ Cómo ejecutar

```bash
node starter/script.js
```

---

## 📊 Evaluación (100 pts)

| Criterio                                      | Puntos  |
| --------------------------------------------- | ------- |
| Script ejecuta sin errores                    | 20 pts  |
| Al menos 3 funciones declaradas               | 15 pts  |
| Todas usan `return` correctamente             | 15 pts  |
| Al menos 2 arrow functions                    | 15 pts  |
| Al menos 1 parámetro por defecto              | 10 pts  |
| Al menos 1 función usada como valor/callback  | 15 pts  |
| Dominio coherente + clean code                | 10 pts  |
| **Total**                                     | **100** |