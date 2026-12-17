---
titulo: "Continuidad de una función raíz cuadrada"
tema: "continuidad"
seccion: "funciones-elementales"
dificultad: "basico"
metodo: "Continuidad de la raíz y continuidad lateral en el extremo"
orden: 3
---

## Enunciado

Determina el intervalo donde es continua $f(x) = \sqrt{x - 3}$.

## Solución

1. **Dominio**: $x - 3 \ge 0$, es decir, $x \ge 3$.
2. **Puntos interiores** ($a > 3$): $x - 3$ es continua y positiva cerca de $a$, y la raíz es continua en los positivos. **Continuidad de la composición**: si $g$ es continua en $a$ y $h$ es continua en $g(a)$, entonces $h \circ g$ es continua en $a$.
3. **Extremo $a = 3$**: solo se estudia la continuidad por la derecha:

   $$
   \lim_{x \to 3^+} \sqrt{x - 3} = 0 = f(3)
   $$

4. **Conclusión**: $f$ es continua en todo su dominio.

**Resultado final:** $f$ es continua en $[3, \infty)$ (por la derecha en $x = 3$).
