---
titulo: "Corral rectangular junto a un río"
tema: "aplicaciones-derivada"
seccion: "optimizacion"
dificultad: "basico"
metodo: "Función objetivo de una variable y primera derivada"
orden: 2
grafica:
  x: [-5, 85]
  y: [-3, 53]
  ejes: false
  segmentos:
    - de: [10, 8]
      a: [70, 8]
    - de: [10, 8]
      a: [10, 36]
    - de: [70, 8]
      a: [70, 36]
    - de: [0, 37]
      a: [80, 37]
      estilo: "secundaria"
    - de: [10, 36]
      a: [70, 36]
      estilo: "referencia"
  textos:
    - x: 6
      y: 22
      texto: "x"
    - x: 74
      y: 22
      texto: "x"
    - x: 40
      y: 3
      texto: "y = 120 − 2x"
    - x: 40
      y: 44
      texto: "río"
  descripcion: "Corral rectangular junto al río: los dos lados perpendiculares miden x y el lado paralelo mide y = 120 − 2x; el lado del río no lleva cerca."
---

## Enunciado

Un agricultor tiene $120$ m de cerca para un corral rectangular junto a un río, que no necesita cerca en ese lado. ¿Qué dimensiones maximizan el área?

## Solución

1. **Variables**: $x$ es cada lado perpendicular al río e $y$ el lado paralelo, en metros. El lado junto al río no lleva cerca.
2. **Restricción** (cerca disponible):

   $$
   2x + y = 120 \implies y = 120 - 2x, \qquad 0 < x < 60
   $$

3. **Función objetivo**:

   $$
   A(x) = x(120 - 2x) = 120x - 2x^2
   $$

4. **Punto crítico**:

   $$
   A'(x) = 120 - 4x = 0 \implies x = 30
   $$

5. **Verificación**: $A''(x) = -4 < 0$: máximo.
6. **Respuesta**: $y = 120 - 60 = 60$ m, y el área es $30 \cdot 60 = 1800$ m². El lado paralelo al río mide el doble que cada lado perpendicular.

**Resultado final:** Lados perpendiculares de $30$ m y lado paralelo de $60$ m; área máxima de $1800$ m².
