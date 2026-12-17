---
titulo: "Inversa de una cuadrática con dominio restringido"
tema: "funciones"
seccion: "funciones-inversas"
dificultad: "intermedio"
metodo: "Completación de cuadrados y elección de la raíz según el dominio"
orden: 4
grafica:
  ubicacion: "solucion"
  x: [-4, 10]
  y: [-3.5, 5.2]
  curvas:
    - expr: "x^2 - 4x + 1"
      etiqueta: 'f(x) = x^2 - 4x + 1,\ x \ge 2'
      desde: 2
    - expr: "2 + sqrt(x + 3)"
      etiqueta: 'f^{-1}(x) = 2 + \sqrt{x + 3}'
      desde: -3
    - expr: "x"
      etiqueta: 'y = x'
      estilo: "referencia"
  puntos:
    - x: 2
      y: -3
      etiqueta: '(2, −3)'
    - x: -3
      y: 2
      etiqueta: '(−3, 2)'
  descripcion: "La rama derecha de la parábola, x ≥ 2, y su inversa 2 + √(x + 3) son simétricas respecto de y = x; (2, −3) y (−3, 2) se corresponden."
---

## Enunciado

Sea $f(x) = x^2 - 4x + 1$ con dominio $[2, \infty)$. Halla $f^{-1}$, su dominio y su rango.

## Solución

1. **Completamos cuadrados**:

   $$
   f(x) = x^2 - 4x + 1 = (x - 2)^2 - 3
   $$

   En $[2, \infty)$ la función es creciente (inyectiva) y su rango es $[-3, \infty)$.
2. **Despejamos**:

   $$
   y = (x - 2)^2 - 3 \implies (x - 2)^2 = y + 3 \implies x - 2 = \pm\sqrt{y + 3}
   $$

3. **Elegimos el signo**: como $x \ge 2$, se cumple $x - 2 \ge 0$, así que va la raíz positiva:

   $$
   x = 2 + \sqrt{y + 3}
   $$

4. **Intercambiamos** variables: $f^{-1}(x) = 2 + \sqrt{x + 3}$.
5. **Dominio y rango**: el dominio de $f^{-1}$ es el rango de $f$, $[-3, \infty)$, y su rango es el dominio de $f$, $[2, \infty)$.

**Resultado final:** $f^{-1}(x) = 2 + \sqrt{x + 3}$, con dominio $[-3, \infty)$ y rango $[2, \infty)$.
