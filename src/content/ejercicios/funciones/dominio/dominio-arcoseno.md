---
titulo: "Dominio de una función arcoseno"
tema: "funciones"
seccion: "dominio"
dificultad: "intermedio"
metodo: "Argumento del arcoseno en [−1, 1]"
orden: 9
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-4, 6]
  marcas: [-2, 4]
  filas:
    - etiqueta: "(x − 1)/3 ≥ −1  ⇒  x ≥ −2"
      tramos:
          - { desde: -2, cerrado: [true, false] }
    - etiqueta: "(x − 1)/3 ≤ 1  ⇒  x ≤ 4"
      tramos:
          - { hasta: 4, cerrado: [false, true] }
    - etiqueta: "Dom f = [−2, 4]"
      resultado: true
      tramos:
          - { desde: -2, hasta: 4, cerrado: [true, true] }
  descripcion: "Recta numérica: la primera condición da x ≥ −2 y la segunda x ≤ 4; la intersección, resaltada abajo, es el intervalo cerrado [−2, 4]."
---

## Enunciado

Halla el dominio de

$$
f(x) = \operatorname{arcsen}\left(\frac{x - 1}{3}\right)
$$

## Solución

1. **Restricción**: $\operatorname{arcsen} u$ está definida solo para $-1 \le u \le 1$. Con $u = \frac{x - 1}{3}$:

   $$
   -1 \le \frac{x - 1}{3} \le 1
   $$

2. **Multiplicamos** las tres partes por $3 > 0$ (no cambia el sentido):

   $$
   -3 \le x - 1 \le 3
   $$

3. **Sumamos** $1$:

   $$
   -2 \le x \le 4
   $$

4. **Comprobación**: $x = -2$ da $u = -1$ y $x = 4$ da $u = 1$, los extremos permitidos.

**Resultado final:** $\operatorname{Dom} f = [-2, 4]$
