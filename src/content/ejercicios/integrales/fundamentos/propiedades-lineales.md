---
titulo: "Propiedades lineales de la integral"
tema: "integrales"
seccion: "fundamentos"
dificultad: "basico"
metodo: "Linealidad: ∫(af + bg) = a∫f + b∫g"
orden: 4
---

## Enunciado

Calcula

$$
\int \left(3\cos x - \frac{4}{x}\right)dx
$$

## Solución

1. Linealidad de la integral: para constantes $a$ y $b$,

   $$
   \int \left[a f(x) + b g(x)\right] dx = a\int f(x)\,dx + b\int g(x)\,dx
   $$

2. Separamos:

   $$
   \int \left(3\cos x - \frac{4}{x}\right)dx = 3\int \cos x\,dx - 4\int \frac{dx}{x}
   $$

3. Integrales inmediatas: $\int \cos x\,dx = \operatorname{sen} x$ y $\int \frac{dx}{x} = \ln|x|$ (para $x \neq 0$).
4. Juntamos, con una sola constante: $3\operatorname{sen} x - 4\ln|x| + C$.
5. Comprobación: $\frac{d}{dx}\left(3\operatorname{sen} x - 4\ln|x|\right) = 3\cos x - \frac{4}{x}$.

**Resultado final:** $\displaystyle \int \left(3\cos x - \frac{4}{x}\right)dx = 3\operatorname{sen} x - 4\ln|x| + C$
