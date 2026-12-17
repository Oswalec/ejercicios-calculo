---
titulo: "Dominio de una función racional"
tema: "funciones"
seccion: "dominio"
dificultad: "basico"
metodo: "Exclusión de los ceros del denominador"
orden: 1
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [0, 5]
  marcas: [2, 3]
  filas:
    - etiqueta: "x − 2 ≠ 0  ⇒  x ≠ 2"
      tramos:
          - {}
      excluye: [2]
    - etiqueta: "x − 3 ≠ 0  ⇒  x ≠ 3"
      tramos:
          - {}
      excluye: [3]
    - etiqueta: "Dom f:  x ≠ 2 y x ≠ 3"
      resultado: true
      tramos:
          - {}
      excluye: [2, 3]
  descripcion: "Recta numérica: cada factor del denominador quita un punto; el dominio es toda la recta salvo los huecos en 2 y 3."
---

## Enunciado

Halla el dominio de

$$
f(x) = \frac{2x + 1}{x^2 - 5x + 6}
$$

## Solución

1. **Restricción**: una función racional está definida para todo real excepto donde el denominador se anula.
2. **Buscamos los ceros del denominador** factorizando:

   $$
   x^2 - 5x + 6 = (x - 2)(x - 3) = 0 \implies x = 2 \ \text{o} \ x = 3
   $$

3. El numerador no impone restricción.
4. **Excluimos** esos valores de $\mathbb{R}$ (ver recta numérica).
5. **Comprobación**: en $x = 2$, el denominador es $4 - 10 + 6 = 0$; en $x = 3$, $9 - 15 + 6 = 0$.

**Resultado final:** $\operatorname{Dom} f = \mathbb{R} \setminus \{2, 3\}$
