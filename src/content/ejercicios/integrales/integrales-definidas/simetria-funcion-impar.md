---
titulo: "Integral de una función impar en un intervalo simétrico"
tema: "integrales"
seccion: "integrales-definidas"
dificultad: "basico"
metodo: "Propiedad de simetría para funciones impares"
orden: 9
grafica:
  ubicacion: "solucion"
  x: [-2.5, 2.5]
  y: [-35, 35]
  curvas:
    - expr: "x^3 cos(x) + x^5"
      etiqueta: 'y = x^3\cos x + x^5'
  regiones:
    - arriba: "x^3 cos(x) + x^5"
      desde: 0
      hasta: 2
    - arriba: "x^3 cos(x) + x^5"
      desde: -2
      hasta: 0
      estilo: "secundaria"
  descripcion: "El integrando es impar: el área sobre el eje en [0, 2] es igual al área bajo el eje en [−2, 0]; se cancelan y la integral vale 0."
---

## Enunciado

Calcula $\displaystyle \int_{-2}^{2}\left(x^3\cos x + x^5\right)dx$ sin buscar una primitiva.

## Solución

1. Propiedad: si $f$ es continua e **impar** ($f(-x) = -f(x)$), entonces

   $$
   \int_{-a}^{a} f(x)\,dx = 0
   $$

   porque el área a la derecha del origen y la de la izquierda son iguales pero con signo contrario.
2. $x^3\cos x$ es impar (impar por par):

   $$
   (-x)^3\cos(-x) = -x^3\cos x
   $$

3. $x^5$ es impar: $(-x)^5 = -x^5$. La suma de funciones impares es impar.
4. El intervalo $[-2, 2]$ es simétrico respecto del origen, así que la integral vale $0$ sin calcular ninguna primitiva.

**Resultado final:** $\displaystyle \int_{-2}^{2}\left(x^3\cos x + x^5\right)dx = 0$
