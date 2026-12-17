---
titulo: "Dominio de una raíz cuadrada de una expresión lineal"
tema: "funciones"
seccion: "dominio"
dificultad: "basico"
metodo: "Radicando no negativo en raíces de índice par"
orden: 2
grafica:
  tipo: "recta"
  ubicacion: "solucion"
  x: [-2, 6]
  marcas: [3]
  filas:
    - etiqueta: "6 − 2x ≥ 0  ⇒  x ≤ 3"
      resultado: true
      tramos:
          - { hasta: 3, cerrado: [false, true] }
  descripcion: "Recta numérica: el dominio es la semirrecta (−∞, 3], con el 3 incluido (punto lleno)."
---

## Enunciado

Halla el dominio de

$$
f(x) = \sqrt{6 - 2x}
$$

## Solución

1. **Restricción**: una raíz de índice par solo está definida en los reales si su radicando es mayor o igual que cero:

   $$
   6 - 2x \ge 0
   $$

2. **Despejamos**: $-2x \ge -6$.
3. Al dividir entre $-2$ (negativo) **se invierte** el sentido de la desigualdad:

   $$
   x \le 3
   $$

4. **Comprobación**: $x = 3$ da $\sqrt{0} = 0$ (sí está); $x = 4$ da $\sqrt{-2}$ (no está).

**Resultado final:** $\operatorname{Dom} f = (-\infty, 3]$
