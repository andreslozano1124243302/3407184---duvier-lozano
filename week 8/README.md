# 📦 Proyecto Semana 8: Gestión de Inventario con Arrays

> **🎯 ÚNICO ENTREGABLE**: Este proyecto es el **único entregable obligatorio** para aprobar la semana.

---

## 🎯 Objetivo

Aplicar todos los métodos de arrays vistos en la semana para construir un script de gestión de registro de médicos adaptado a la **Plataforma de Telemedicina**.

---

## 📋 Mi Dominio Asignado

**Dominio**: Plataforma de Telemedicina 🏥  
**Categoría**: Salud y Bienestar  
**Inventario**: Registro de médicos activos en la plataforma  
**Propiedades por elemento**: `id`, `name`, `specialty`, `price`, `rating`, `active`

---

## ✅ Requisitos Funcionales Implementados

### 1. Estructura de datos
- ✅ Array con **6 objetos** — médicos registrados en la plataforma
- ✅ Cada objeto tiene: `id`, `name`, `specialty`, `price`, `rating`, `active`
- ✅ Propiedad booleana: `active` (disponible para atender)
- ✅ Propiedad numérica: `price` (precio consulta) y `rating` (calificación)

### 2. Métodos de mutación
- ✅ `push` — agregar nuevo médico al final del registro
- ✅ `pop` — eliminar el último médico del registro
- ✅ `unshift` — agregar médico de urgencias con prioridad al inicio
- ✅ `splice` — eliminar un médico por posición

### 3. Métodos de búsqueda
- ✅ `find` — localizar médico por nombre exacto
- ✅ `filter` — obtener solo médicos con `active === true`

### 4. Métodos de iteración
- ✅ `forEach` — imprimir cada médico con `formatItem`
- ✅ `map` — transformar datos: lista de nombres y precios con descuento VIP

### 5. Spread operator
- ✅ `[...items]` — copia inmutable del registro para agregar médico temporal sin mutar el original

### 6. Reporte final
- ✅ Estado inicial del registro (6 médicos)
- ✅ Cambios con mutaciones (`push`, `unshift`, `splice`, `pop`)
- ✅ Resultados de búsqueda y filtrado
- ✅ Registro final actualizado

---

## 📊 Salida esperada en consola

```
==================================================
🏥 GESTIÓN DE PLATAFORMA DE TELEMEDICINA
==================================================

📋 Registro inicial (6 médicos):
  [1] Dra. Valentina Ríos — pediatria — $55,000 — ⭐ 4.8 — 🟢 Activo
  [2] Dr. Camilo Herrera — cardiologia — $80,000 — ⭐ 4.2 — 🟢 Activo
  [3] Dra. Sofía Mendoza — general — $45,000 — ⭐ 3.9 — 🟢 Activo
  [4] Dr. Andrés Morales — general — $45,000 — ⭐ 4.5 — 🟢 Activo
  [5] Dra. Laura Castillo — dermatologia — $65,000 — ⭐ 3.6 — 🔴 Inactivo
  [6] Dr. Miguel Ángel Ruiz — psicologia — $70,000 — ⭐ 4.7 — 🟢 Activo

--- Operaciones de mutación ---

✅ Médico agregado: Dra. Paola Vargas
🚨 Médico prioritario agregado: Dr. Urgencias Ramírez
❌ Médico eliminado en posición 3: Dra. Sofía Mendoza
🗑️  Médico removido del registro: Dra. Paola Vargas

--- Registro después de mutaciones ---

  [0] Dr. Urgencias Ramírez — urgencias — $95,000 — ⭐ 4.9 — 🟢 Activo
  [1] Dra. Valentina Ríos — pediatria — $55,000 — ⭐ 4.8 — 🟢 Activo
  [2] Dr. Camilo Herrera — cardiologia — $80,000 — ⭐ 4.2 — 🟢 Activo
  [4] Dr. Andrés Morales — general — $45,000 — ⭐ 4.5 — 🟢 Activo
  [5] Dra. Laura Castillo — dermatologia — $65,000 — ⭐ 3.6 — 🔴 Inactivo
  [6] Dr. Miguel Ángel Ruiz — psicologia — $70,000 — ⭐ 4.7 — 🟢 Activo

--- Búsqueda y filtrado ---

🔍 Búsqueda 'Dr. Camilo Herrera': Dr. Camilo Herrera — cardiologia
👨‍⚕️ Médicos activos: 5 de 6
📸 Snapshot con médico extra: 7 registros (items original: 6)

--- Transformación con map ---

👤 Nombres registrados: [ 'Dr. Urgencias Ramírez', ... ]

💳 Precios con descuento VIP (15%):
  Dr. Urgencias Ramírez: $80,750
  Dra. Valentina Ríos: $46,750
  ...

--- Resumen final ---

Total en registro: 6 médicos
Activos: 5 | Inactivos: 1
```

---

## 🏗️ Estructura

```
week 1/
├── README.md          ← estás aquí
└── starter/
    └── script.js      ← implementación completa
```

---

## 🚀 Cómo ejecutar

```bash
node starter/script.js
```

---

## 📊 Criterios de Evaluación

| Criterio                                   | Puntos     |
| ------------------------------------------ | ---------- |
| Script ejecuta sin errores                 | 10 pts     |
| Mínimo 5 objetos con propiedades correctas | 5 pts      |
| Demuestra ≥ 4 métodos de mutación          | 10 pts     |
| Demuestra ≥ 2 métodos de búsqueda/filtrado | 5 pts      |
| Demuestra `map` para transformar datos     | 5 pts      |
| Spread operator usado correctamente        | 5 pts      |
| Reporte final claro y bien etiquetado      | 5 pts      |
| Código coherente con el dominio asignado   | 10 pts     |
| Nombres descriptivos, formato correcto     | 5 pts      |
| **Total**                                  | **60 pts**dd |