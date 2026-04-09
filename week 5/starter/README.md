# Proyecto Semanal — Semana 05: Clasificador

> **🎯 ÚNICO ENTREGABLE**: Este proyecto es el **único entregable obligatorio** para aprobar la semana.

---

## 🎯 Objetivo

Implementar un sistema de clasificación usando `if/else`, operador ternario, `switch`, nullish coalescing `??` y optional chaining `?.`, aplicado al dominio de **Plataforma de Telemedicina**.

---

## 📋 Mi Dominio Asignado

**Dominio**: Plataforma de Telemedicina 🏥  
**Categoría**: Salud y Bienestar

La plataforma conecta pacientes con médicos especializados para consultas en línea. El clasificador evalúa el perfil de un médico según su calificación, estado y especialidad.

---

## ✅ Requisitos Funcionales Implementados

1. **Datos del elemento** — 5 variables del médico registrado:
   - `elementName` → nombre del médico
   - `elementStatus` → estado en la plataforma (`"active"`)
   - `elementValue` → calificación promedio (`4.2 / 5.0`)
   - `elementType` → especialidad (`"cardiologia"`)
   - `elementInfo` → objeto con detalle y disponibilidad del día

2. **Clasificación con `if/else`** — 4 niveles según calificación:
   - ≥ 4.5 → Médico destacado ⭐⭐⭐
   - ≥ 3.5 → Médico recomendado ⭐⭐
   - ≥ 2.5 → Médico en evaluación ⭐
   - < 2.5 → Médico suspendido ❌

3. **Estado con operador ternario** — `"active"` → `"Activo ✅"` / `"Inactivo ❌"`

4. **Tipo con `switch`** — 5 especialidades registradas:
   - `"general"` → Medicina General
   - `"pediatria"` → Pediatría
   - `"cardiologia"` → Cardiología
   - `"dermatologia"` → Dermatología
   - `"psicologia"` → Psicología
   - `default` → Especialidad no registrada

5. **Valor por defecto con `??`** — respaldo para nombre nulo y detalle del perfil

6. **Acceso seguro con `?.`** — acceso a `elementInfo?.disponibilidadHoy` sin romper si el objeto es `null`

7. **Ficha de salida** — toda la salida con template literals, sin concatenación `+`

---

## 📊 Salida esperada en consola

```
========================================
     FICHA DE CLASIFICACIÓN MÉDICA
     Plataforma de Telemedicina
========================================
Nombre:              Dr. Camilo Herrera
Estado:              Activo ✅
Calificación:        4.2 / 5.0
Clasificación:       Médico recomendado ⭐⭐
Especialidad:        Cardiología
Disponible hoy:      true
----------------------------------------
Detalle:             Cardiólogo con 10 años de experiencia en consulta virtual.
========================================
```

---

## 📁 Estructura de archivos

```
week 1/
├── README.md          ← estás aquí
└── starter/
    └── script.js      ← implementación completa
```

---

## 🛠️ Cómo ejecutar

```bash
node starter/script.js
```

---

## 📊 Criterios de evaluación

| Criterio                              | Puntos   |
| ------------------------------------- | -------- |
| El script funciona sin errores        | 20 pts   |
| `if` / `else if` / `else`             | 20 pts   |
| Operador ternario `? :`               | 15 pts   |
| `switch` con `case` y `default`       | 15 pts   |
| `??` y `?.` (ES2020)                  | 10 pts   |
| Adaptación coherente al dominio       | 10 pts   |
| Nomenclatura y código limpio          | 10 pts   |
| **Total**                             | **100 pts** |

> Mínimo para aprobar: **70 pts**