# Proyecto Semana 04: Generador de Mensajes de Dominio

> **🎯 ÚNICO ENTREGABLE**: Este proyecto es el **único entregable obligatorio** para aprobar la semana.

---

## 📋 Mi Dominio Asignado

**Dominio**: Plataforma de Telemedicina 🏥

La plataforma conecta pacientes con médicos especializados para consultas en línea. El generador de mensajes construye fichas de perfil médico y notificaciones de disponibilidad.

---

## 🎯 Objetivo

Construir un **generador de mensajes** en consola para el dominio de Telemedicina, usando métodos de string y template literals para generar fichas de médicos y alertas de disponibilidad.

---

## ✅ Requisitos Funcionales Implementados

1. **Datos del dominio declarados con `const`**
   - Nombre del médico con espacios intencionales: `"  Dra. Valentina Ríos  "`
   - Especialidad: `"Salud y Bienestar - Pediatría"`
   - Descripción del perfil médico con palabras clave
   - Código identificador: `"TLM-047"`

2. **Métodos de string usados**:
   - `trim()` → limpiar espacios del nombre del médico
   - `toUpperCase()` → nombre en mayúsculas para el encabezado
   - `toLowerCase()` → nombre en minúsculas para referencias internas
   - `slice(0, 3)` → extraer prefijo `"TLM"` del código
   - `startsWith()` → validar que el código pertenece a la plataforma
   - `includes()` → verificar que la descripción menciona `"telemedicina"`
   - `endsWith()` → verificar el número de registro del código
   - `repeat()` → generar separadores visuales (`"=".repeat(45)`)

3. **Toda la salida construida con template literals** — sin concatenación con `+`

4. **Dos tipos de mensajes generados**:
   - Ficha multilínea con perfil completo del médico
   - Notificación corta de disponibilidad

5. **Validaciones visibles** con `startsWith`, `includes` y `endsWith`

---

## 📊 Salida esperada en consola

```
=============================================
  PLATAFORMA DE TELEMEDICINA — FICHA DE ENTIDAD
=============================================
Nombre:      DRA. VALENTINA RÍOS
Categoría:   Salud y Bienestar - Pediatría
Código:      TLM-047
Prefijo:     TLM
Valor:       $55000
Estado:      Activo

---------------------------------------------
Descripción:
Médica pediatra con 8 años de experiencia en consulta virtual y atención de pacientes en telemedicina.
=============================================

--- Validaciones ---
¿Código empieza con 'TLM'?: true
¿Descripción menciona 'telemedicina'?: true
¿Código termina con '047'?: true

--- Notificación ---
📢 Nuevo médico disponible: Dra. Valentina Ríos (TLM-047)
```

---

## 🛠️ Archivos del Proyecto

```
week 1/
├── README.md           ← estás aquí
└── starter/
    └── script.js       ← implementación completa
```

---

## 🚀 Cómo ejecutar

```bash
node starter/script.js
```

---

## 📌 Entregables

1. `script.js` funcional, adaptado al dominio de Telemedicina
2. Uso visible de 8 métodos de string distintos
3. Toda la salida construida con template literals
4. Tres validaciones con `startsWith`, `includes` y `endsWith`
5. Código comentado en español explicando cada sección

---

## 📊 Criterios de Evaluación

| Criterio                                       | Puntos  |
| ---------------------------------------------- | ------- |
| El script funciona sin errores                 | 20      |
| Uso de al menos 5 métodos de string            | 25      |
| Template literals (sin `+`)                    | 20      |
| Ficha multilínea + mensaje corto               | 15      |
| Coherencia con el dominio asignado             | 10      |
| Nomenclatura en inglés, comentarios en español | 10      |
| **Total**                                      | **100** |

> ⚠️ **Penalizaciones**: -5 pts por uso de `var`, -5 pts por concatenación con `+` donde corresponde template literal
