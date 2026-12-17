---
titulo: "Derivada del arcocosecante"
tema: "derivadas"
seccion: "trigonometricas-inversas"
dificultad: "intermedio"
metodo: "Identidad arcsec x + arccsc x = π/2"
orden: 6
---

## Enunciado

Demuestra que $\dfrac{d}{dx}\operatorname{arccsc} x = -\dfrac{1}{|x|\sqrt{x^2 - 1}}$ para $|x| > 1$.

## Solución

1. Para $|x| \ge 1$, con las definiciones usuales, el arcosecante y el arcocosecante son complementarios:

   $$
   \operatorname{arcsec} x + \operatorname{arccsc} x = \frac{\pi}{2}
   $$

2. Despejamos:

   $$
   \operatorname{arccsc} x = \frac{\pi}{2} - \operatorname{arcsec} x
   $$

3. Derivamos, usando la derivada del arcosecante, $\frac{1}{|x|\sqrt{x^2 - 1}}$:

   $$
   \frac{d}{dx}\operatorname{arccsc} x = 0 - \frac{1}{|x|\sqrt{x^2 - 1}} = -\frac{1}{|x|\sqrt{x^2 - 1}}
   $$

   para $|x| > 1$.

**Resultado final:** $\dfrac{d}{dx}\operatorname{arccsc} x = -\dfrac{1}{|x|\sqrt{x^2 - 1}}$
