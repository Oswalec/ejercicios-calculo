---
titulo: "Integral definida con fracciones parciales"
tema: "integrales"
seccion: "fracciones-parciales"
dificultad: "intermedio"
metodo: "Descomposición y regla de Barrow"
orden: 9
grafica:
  x: [1.2, 3.8]
  y: [-0.1, 0.6]
  curvas:
    - expr: "1/(x^2 - x)"
      etiqueta: 'y = \frac{1}{x^2 - x}'
      desde: 1.85
  regiones:
    - arriba: "1/(x^2 - x)"
      desde: 2
      hasta: 3
  descripcion: "Área bajo la curva y = 1/(x² − x) entre x = 2 y x = 3; vale ln(4/3) ≈ 0.288."
---

## Enunciado

Calcula $\displaystyle \int_{2}^{3} \frac{dx}{x^2 - x}$.

## Solución

1. Factorizamos el denominador: $x^2 - x = x(x - 1)$. Descomposición:

   $$
   \frac{1}{x(x - 1)} = \frac{A}{x} + \frac{B}{x - 1} \implies 1 = A(x - 1) + Bx
   $$

2. Hallamos los coeficientes:

   $$
   \begin{aligned}
   x = 0 &: \quad 1 = -A \implies A = -1 \\
   x = 1 &: \quad 1 = B
   \end{aligned}
   $$

3. Primitiva:

   $$
   \int \left(-\frac{1}{x} + \frac{1}{x - 1}\right) dx = \ln|x - 1| - \ln|x| = \ln\left|\frac{x - 1}{x}\right|
   $$

   Es válida en $[2, 3]$, donde el integrando es continuo (se anula el denominador solo en $x = 0$ y $x = 1$).
4. Regla de Barrow:

   $$
   \left[\ln\frac{x - 1}{x}\right]_{2}^{3} = \ln\frac{2}{3} - \ln\frac{1}{2} = \ln\left(\frac{2}{3} \cdot 2\right) = \ln\frac{4}{3}
   $$

5. Como el integrando es positivo en $[2, 3]$, $\ln\frac{4}{3} \approx 0.288$ es el área bajo la curva (ver gráfica).

**Resultado final:** $\displaystyle \int_{2}^{3} \frac{dx}{x^2 - x} = \ln\frac{4}{3}$
