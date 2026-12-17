---
titulo: "Integral impropia divergente: 1/x"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "basico"
metodo: "Definición como límite de integrales definidas"
orden: 3
grafica:
  ubicacion: "solucion"
  x: [0, 10]
  y: [-0.3, 2]
  curvas:
    - expr: "1/x"
      etiqueta: 'y = \dfrac{1}{x}'
      desde: 0.4
    - expr: "1/x^2"
      etiqueta: 'y = \dfrac{1}{x^2}'
      estilo: "referencia"
      desde: 0.6
  regiones:
    - arriba: "1/x"
      desde: 1
      hasta: 10
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "La región bajo y = 1/x desde x = 1 tiene área infinita (ln b → ∞), aunque la curva se acerque al eje x; la curva punteada y = 1/x² baja más rápido y su área sí es finita."
---

## Enunciado

Determina si converge $\displaystyle \int_{1}^{\infty} \frac{dx}{x}$.

## Solución

1. Integral impropia en un intervalo no acotado:

   $$
   \int_{1}^{\infty} \frac{dx}{x} = \lim_{b \to \infty}\int_{1}^{b} \frac{dx}{x}
   $$

2. Integral hasta $b$:

   $$
   \int_{1}^{b} \frac{dx}{x} = \Big[\ln x\Big]_{1}^{b} = \ln b - \ln 1 = \ln b
   $$

3. Límite:

   $$
   \lim_{b \to \infty} \ln b = \infty
   $$

4. El límite no es finito: la integral **diverge**.
5. Aunque $\frac{1}{x} \to 0$, no decrece lo bastante rápido. En general,

   $$
   \int_{1}^{\infty} \frac{dx}{x^p} \ \text{converge si y solo si}\ p > 1
   $$

   Aquí $p = 1$ (diverge); en $\int_{1}^{\infty} \frac{dx}{x^2}$, $p = 2$ (converge).

**Resultado final:** $\displaystyle \int_{1}^{\infty} \frac{dx}{x}$ diverge.
