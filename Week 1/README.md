# 🏥 Ficha de Presentación de Dominio
## Plataforma de Telemedicina — Semana 1

> 🎓 Proyecto del Bootcamp JavaScript ES2023  
> 👩‍💻 Estudiante en proceso de aprendizaje

---

## 🩺 ¿De qué trata este proyecto?

Este script de JavaScript muestra en la consola una **ficha de presentación** de un médico dentro de una **plataforma de telemedicina**.

La plataforma conecta a pacientes con profesionales de la salud para realizar consultas médicas en línea. ¡Como tener un médico en tu bolsillo con código!

---

## 🗂️ Mi Dominio: Plataforma de Telemedicina

| 📌 Campo | 💡 Descripción |
|---|---|
| **Dominio** | Plataforma de Telemedicina |
| **Nombre de la plataforma** | PLATAFORMA DE TELEMEDICINA |
| **Entidad principal** | Consulta médica |
| **Médico de ejemplo** | Dr. Andrés Morales - Medicina General |
| **Código del médico** | TLM-084 |
| **Categoría** | Salud y Bienestar - Consulta General |
| **Estado** | Disponible |

---

## 🧮 ¿Qué calcula el script?

El script calcula automáticamente el **precio con descuento para afiliados**:

```
$45.000 × 0.85 = $38.250
```

Esto representa el valor final con un **descuento del 15% para pacientes afiliados**, lo que significa que:
- ✅ El médico está **disponible para consulta ahora** (`true`)
- ✅ **No requiere historia clínica previa** (`false`)

---

## 📚 ¿Qué aprendí esta semana?

Estos son los conceptos de JavaScript que apliqué en el proyecto:

### 🔤 String (texto)
Valores escritos entre comillas. Se usan para nombres, códigos y categorías.
```js
'Dr. Andrés Morales - Medicina General'
'TLM-084'
'Salud y Bienestar - Consulta General'
```

### 🔢 Number (número)
Valores numéricos sin comillas. Se usan para precios y cantidades.
```js
45000     // precio de la consulta en pesos
0.85      // factor de descuento para afiliados (15% off)
312       // total de consultas registradas
```

### ✅ Boolean (verdadero o falso)
Solo puede ser `true` o `false`. Se usa para representar estados del médico o la consulta.
```js
true    // disponible para consulta ahora
false   // no requiere historia clínica previa
```

### ➕ Expresión aritmética
Un cálculo que JavaScript resuelve automáticamente.
```js
45000 * 0.85   // resultado: 38250 (precio con descuento afiliado)
```

---

## 📋 Requisitos cumplidos

- [x] ✅ Nombre de la entidad principal (string)
- [x] ✅ Identificador o código único (string)
- [x] ✅ Descripción o categoría (string)
- [x] ✅ Al menos un dato numérico (number)
- [x] ✅ Dos valores boolean
- [x] ✅ Una expresión aritmética calculada
- [x] ✅ Sección de resumen del dominio
- [x] ✅ Mínimo 3 comentarios en español
- [x] ✅ Salida organizada con separadores visuales
- [x] ✅ Corre sin errores con `node script.js`

---

## 📊 Salida esperada en consola

```
=========================================
PLATAFORMA DE TELEMEDICINA - FICHA #001
=========================================

INFORMACIÓN GENERAL
--------------------
Nombre:          Dr. Andrés Morales - Medicina General
Código:          TLM-084
Categoría:       Salud y Bienestar - Consulta General
Estado:          Disponible

DETALLES
--------------------
Valor principal:     45000
Valor calculado:     38250
Estado booleano 1:   true
Estado booleano 2:   false

RESUMEN DEL DOMINIO
--------------------
Dominio:          Plataforma de Telemedicina
Entidad:          consulta médica
Total registros:  312

=========================================
  ¡Tu salud conectada con JavaScript!
=========================================
```

---

## 🗂️ Estructura del proyecto

```
week 1/
├── README.md        ← Este archivo
└── starter/
    └── script.js    ← Mi código JavaScript
```

---

## 💡 Reflexión personal

> Este fue mi primer script de JavaScript. Aprendí que programar es darle instrucciones claras a la consola, y que cada tipo de dato (string, number, boolean) tiene su propósito. La plataforma de telemedicina fue un dominio muy interesante porque conecta la tecnología con algo tan importante como la salud. Ver cómo JavaScript calcula automáticamente el precio con descuento para afiliados con una simple multiplicación fue lo que más me impresionó. ¡El código puede ayudar a las personas a acceder a salud de forma más fácil! 🚀

---

*🎓 Bootcamp JavaScript ES2023 — Semana 1*