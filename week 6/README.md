# 🚀 Proyecto Semanal — Semana 06: Reporte con Bucles

> **🎯 ÚNICO ENTREGABLE**: Este proyecto es el **único entregable obligatorio** para aprobar la semana.

---

## 🎯 Objetivo

Implementar un sistema de reporte que procese una colección de médicos de la **Plataforma de Telemedicina** usando todos los tipos de bucle vistos esta semana.

---

## 📋 Mi Dominio Asignado

**Dominio**: Plataforma de Telemedicina 🏥  
**Categoría**: Salud y Bienestar  
**Elemento**: Médico registrado en la plataforma  
**Valor numérico**: Calificación promedio (sobre 5.0)

---

## ✅ Requisitos Funcionales Implementados

1. **Datos del dominio** — Array de 8 médicos con nombre, especialidad y calificación:
   - Dra. Valentina Ríos — pediatria — 4.8
   - Dr. Camilo Herrera — cardiologia — 4.2
   - Dra. Sofía Mendoza — general — 3.9
   - Dr. Andrés Morales — general — 4.5
   - Dra. Laura Castillo — dermatologia — 3.6
   - Dr. Miguel Ángel Ruiz — psicologia — 4.7
   - Dra. Paola Vargas — cardiologia — 3.2
   - Dr. Sebastián Torres — pediatria — 4.1

2. **Listar todos los médicos con `for...of`** — nombre, especialidad y calificación numerados

3. **Contar por especialidad con `for...of` + contador** — cuántos médicos hay en cada especialidad

4. **Totales y promedio con acumulador** — suma total de calificaciones y promedio general (`4.1`)

5. **Máximo y mínimo** — mejor calificada: Dra. Valentina Ríos (`4.8`) / menor: Dra. Paola Vargas (`3.2`)

6. **Reporte con `for` clásico** — lista numerada indicando si cada médico está sobre o bajo el promedio

---

## 📊 Salida esperada en consola

```
=== LISTADO COMPLETO ===
1. Dra. Valentina Ríos — pediatria — calificación: 4.8
2. Dr. Camilo Herrera — cardiologia — calificación: 4.2
3. Dra. Sofía Mendoza — general — calificación: 3.9
4. Dr. Andrés Morales — general — calificación: 4.5
5. Dra. Laura Castillo — dermatologia — calificación: 3.6
6. Dr. Miguel Ángel Ruiz — psicologia — calificación: 4.7
7. Dra. Paola Vargas — cardiologia — calificación: 3.2
8. Dr. Sebastián Torres — pediatria — calificación: 4.1

=== CONTEO POR CATEGORÍA ===
general: 2 médico(s)
pediatria: 2 médico(s)
cardiologia: 2 médico(s)
dermatologia: 1 médico(s)
psicologia: 1 médico(s)

=== ESTADÍSTICAS ===
Total calificación: 33.0
Promedio calificación: 4.1

=== MÁXIMO Y MÍNIMO ===
Mayor calificación: Dra. Valentina Ríos (4.8)
Menor calificación: Dra. Paola Vargas (3.2)

=== REPORTE DETALLADO ===
1. Dra. Valentina Ríos (4.8) — sobre el promedio
2. Dr. Camilo Herrera (4.2) — sobre el promedio
3. Dra. Sofía Mendoza (3.9) — bajo el promedio
4. Dr. Andrés Morales (4.5) — sobre el promedio
5. Dra. Laura Castillo (3.6) — bajo el promedio
6. Dr. Miguel Ángel Ruiz (4.7) — sobre el promedio
7. Dra. Paola Vargas (3.2) — bajo el promedio
8. Dr. Sebastián Torres (4.1) — bajo el promedio

=== FIN DEL REPORTE ===
```

---

## 🗂️ Estructura de archivos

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

## 🛠️ Evaluación

| Componente                              | Puntos |
| --------------------------------------- | ------ |
| Script sin errores                      | 20     |
| `for` clásico funcional                 | 20     |
| `while` o `do...while`                  | 15     |
| `for...of` funcional                    | 15     |
| `break` o `continue`                    | 10     |
| Contadores y/o acumuladores             | 10     |
| Dominio coherente + código limpio       | 10     |
| **Total**                               | **100** |