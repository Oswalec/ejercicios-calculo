---
titulo: "Error permitido en el radio para un área precisa"
tema: "aplicaciones-derivada"
seccion: "aproximacion-y-errores"
dificultad: "intermedio"
metodo: "Error relativo con diferenciales"
orden: 7
---

## Enunciado

Se quiere calcular el área de un círculo midiendo su radio, con un error porcentual no mayor que $1\%$. ¿Con qué error porcentual máximo debe medirse el radio?

## Solución

1. **Propagación del error con diferenciales**: si $y = f(x)$ y $x$ se mide con error $dx$, el error en $y$ es aproximadamente

   $$
   dy = f'(x)\,dx
   $$
2. **Área**: $A = \pi r^2$, así que $dA = 2\pi r\,dr$.
3. **Error relativo del área** (dividimos entre $A$):

   $$
   \frac{dA}{A} = \frac{2\pi r\,dr}{\pi r^2} = 2\,\frac{dr}{r}
   $$

4. **Condición**:

   $$
   2\,\frac{dr}{r} \le 0.01 \implies \frac{dr}{r} \le 0.005
   $$

5. **Interpretación**: el radio debe medirse con error relativo de a lo sumo $0.5\%$. Por ejemplo, para un radio de $20$ cm, el error debe ser como máximo $0.1$ cm.

**Resultado final:** El radio debe medirse con un error porcentual máximo de $0.5\%$.
