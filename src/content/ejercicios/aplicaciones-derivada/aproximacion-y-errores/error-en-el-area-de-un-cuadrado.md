---
titulo: "Error propagado en el área de un cuadrado"
tema: "aplicaciones-derivada"
seccion: "aproximacion-y-errores"
dificultad: "basico"
metodo: "Diferenciales y error relativo"
orden: 3
---

## Enunciado

Se mide el lado de un cuadrado: $20$ cm, con un error posible de $\pm 0.1$ cm. Estima el error máximo en el área calculada y su error porcentual.

## Solución

1. **Propagación del error con diferenciales**: si $y = f(x)$ y $x$ se mide con error $dx$, el error en $y$ es aproximadamente

   $$
   dy = f'(x)\,dx
   $$
2. **Aplicado al área** $A = x^2$: $dA = 2x\,dx$. Con $x = 20$ y $dx = 0.1$:

   $$
   dA = 2(20)(0.1) = 4\ \text{cm}^2
   $$

3. **Error relativo**: el área calculada es $A = 400$ cm², así que

   $$
   \frac{dA}{A} = \frac{4}{400} = 0.01 = 1\%
   $$

4. **Observación**: el error relativo del lado es $\frac{0.1}{20} = 0.5\%$ y el del área es el doble. En general, $\frac{dA}{A} = 2\,\frac{dx}{x}$: el exponente $2$ multiplica el error relativo.

**Resultado final:** Error máximo en el área $\approx \pm 4$ cm², es decir, $1\%$.
