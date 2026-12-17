---
titulo: "Integral impropia convergente con intervalo infinito"
tema: "integrales"
seccion: "impropias-y-aplicaciones"
dificultad: "basico"
metodo: "Definición como límite de integrales definidas"
orden: 2
grafica:
  ubicacion: "solucion"
  x: [0, 8]
  y: [-0.3, 1.5]
  curvas:
    - expr: "1/x^2"
      etiqueta: 'y = \dfrac{1}{x^2}'
      desde: 0.5
  regiones:
    - arriba: "1/x^2"
      desde: 1
      hasta: 8
  puntos:
    - x: 1
      y: 1
      etiqueta: '(1, 1)'
  descripcion: "Bajo y = 1/x², desde x = 1 hacia la derecha, la región sombreada se extiende sin fin, pero su área es finita: vale 1."
---

## Enunciado

Determina si converge $\displaystyle \int_{1}^{\infty} \frac{dx}{x^2}$ y, en ese caso, calcula su valor.

## Solución

1. El intervalo $[1, \infty)$ no es acotado: la integral es impropia. Definición:

   $$
   \int_{1}^{\infty} f(x)\,dx = \lim_{b \to \infty}\int_{1}^{b} f(x)\,dx
   $$

   Converge si el límite existe y es finito.
2. Calculamos la integral hasta un $b$ fijo:

   $$
   \int_{1}^{b} x^{-2}\,dx = \left[-\frac{1}{x}\right]_{1}^{b} = -\frac{1}{b} + 1 = 1 - \frac{1}{b}
   $$

3. Tomamos el límite:

   $$
   \lim_{b \to \infty}\left(1 - \frac{1}{b}\right) = 1 - 0 = 1
   $$

4. El límite es finito: la integral converge y vale $1$. Aunque la región no está acotada, su área es finita.

**Resultado final:** Converge: $\displaystyle \int_{1}^{\infty} \frac{dx}{x^2} = 1$
