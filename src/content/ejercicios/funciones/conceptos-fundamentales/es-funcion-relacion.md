---
titulo: "¿Cuándo una relación es una función?"
tema: "funciones"
seccion: "conceptos-fundamentales"
dificultad: "basico"
metodo: "Definición de función"
orden: 1
---

## Enunciado

Determina cuál de las siguientes relaciones es una función de $A = \{1, 2, 3\}$ en $\mathbb{R}$:

$$
R_1 = \{(1, 2), (2, 3), (1, 4)\}, \qquad R_2 = \{(1, 2), (2, 2), (3, 5)\}
$$

## Solución

1. **Definición**: una relación de $A$ en $B$ es función si **cada** elemento de $A$ tiene **exactamente una** imagen en $B$. Revisamos las dos condiciones: que no falte ninguno y que ninguno se repita con imágenes distintas.
2. Ordenamos los pares por su primer elemento:

   | Elemento de $A$ | Imágenes en $R_1$ | Imágenes en $R_2$ |
   | --- | --- | --- |
   | $1$ | $2$ y $4$ | $2$ |
   | $2$ | $3$ | $2$ |
   | $3$ | ninguna | $5$ |

3. **$R_1$** falla las dos condiciones: el $1$ tiene dos imágenes y el $3$ no tiene ninguna. No es función.
4. **$R_2$** cumple ambas: cada elemento tiene una sola imagen.
5. Observación: que $1$ y $2$ compartan la imagen $2$ está permitido. La definición prohíbe que un elemento tenga dos imágenes, no que dos elementos tengan la misma.

**Resultado final:** $R_2$ es función; $R_1$ no lo es.
