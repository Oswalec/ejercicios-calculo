---
titulo: "Error absoluto y relativo al aproximar ln 1.05"
tema: "aplicaciones-derivada"
seccion: "aproximacion-y-errores"
dificultad: "basico"
metodo: "Linealización y cálculo de errores"
orden: 2
---

## Enunciado

Estima $\ln 1.05$ con la linealización de $\ln x$ en $a = 1$. Sabiendo que $\ln 1.05 = 0.048790$ (a seis decimales), calcula el error absoluto, relativo y porcentual de la estimación.

## Solución

1. **Linealización** en $a = 1$: $f(1) = \ln 1 = 0$ y $f'(x) = \frac{1}{x}$, así que $f'(1) = 1$ y

   $$
   L(x) = 0 + 1 \cdot (x - 1) = x - 1
   $$

2. **Estimación**: $\ln 1.05 \approx L(1.05) = 0.05$.
3. **Tipos de error**: si $v$ es el valor real y $a$ la aproximación,

   $$
   E_{\text{abs}} = \lvert v - a \rvert, \qquad E_{\text{rel}} = \frac{E_{\text{abs}}}{\lvert v \rvert}, \qquad E_{\%} = 100\,E_{\text{rel}}
   $$
4. **Cálculo**:

   | Error | Valor |
   | --- | --- |
   | Absoluto | $\lvert 0.048790 - 0.05 \rvert = 0.001210$ |
   | Relativo | $\frac{0.001210}{0.048790} \approx 0.0248$ |
   | Porcentual | $\approx 2.48\%$ |

5. **Interpretación**: la recta tangente queda por encima de $\ln x$ (que es cóncava hacia abajo), por eso la estimación es un poco mayor que el valor real.

**Resultado final:** $\ln 1.05 \approx 0.05$, con error absoluto $0.00121$, relativo $0.0248$ y porcentual $2.48\%$.
