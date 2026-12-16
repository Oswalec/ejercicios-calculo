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

1. $\int_1^\infty \frac{dx}{x} = \displaystyle \lim_{b \to \infty}\int_1^b \frac{dx}{x}$.
2. $\int_1^b \frac{dx}{x} = \left[\ln x\right]_1^b = \ln b$.
3. $\displaystyle \lim_{b \to \infty}\ln b = \infty$.
4. La integral diverge. Aunque $\frac{1}{x} \to 0$, no decrece lo bastante rápido; en general, $\int_1^\infty \frac{dx}{x^p}$ converge solo si $p > 1$.

**Resultado final:** $\displaystyle \int_{1}^{\infty} \frac{dx}{x}$ diverge.
