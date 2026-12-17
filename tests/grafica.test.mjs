import test from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { compilarExpresion, construirGrafica } from "../src/lib/grafica.mjs";
import {
  DIST,
  exigirDist,
  leer,
  leerFrontmatter,
  ejerciciosEnDisco,
} from "./ayudantes.mjs";

const cerca = (a, b) => Math.abs(a - b) < 1e-9;

test("el intérprete evalúa fórmulas con precedencia y multiplicación implícita", () => {
  const casos = [
    ["2x^2 - 12x + 13", 3, -5],
    ["-2(x + 1)^2 + 3", -1, 3],
    ["-x^2", 3, -9],
    ["2^3^2", 0, 512],
    ["3 sen(x)", Math.PI / 2, 3],
    ["sqrt(-x)", -4, 2],
    ["-abs(x + 2) + 5", 3, 0],
    ["e^x", 1, Math.E],
    ["ln(x)", Math.E, 1],
    ["(x - 4)^2 / 2", 6, 2],
  ];
  for (const [expr, x, esperado] of casos) {
    assert.ok(cerca(compilarExpresion(expr)(x), esperado), `${expr} en ${x}`);
  }
});

test("el intérprete rechaza nombres y símbolos desconocidos", () => {
  assert.throws(() => compilarExpresion("alert(1)"), /desconocido/);
  assert.throws(() => compilarExpresion("x; 1"), /no permitido/);
  assert.throws(() => compilarExpresion("(x + 1"), /Se esperaba/);
});

test("construirGrafica corta la curva en una asíntota y describe la figura", () => {
  const figura = construirGrafica({
    x: [-3, 3],
    y: [-5, 5],
    descripcion: "Hipérbola 1/x",
    curvas: [{ expr: "1/x", etiqueta: "y = 1/x" }],
  });
  assert.equal(figura.tagName, "figure");
  const svg = figura.children[0];
  assert.equal(svg.properties.role, "img");
  const caminos = JSON.stringify(svg).match(/"tagName":"path"/g) ?? [];
  assert.equal(caminos.length, 2, "1/x debe dibujarse en dos ramas separadas");
  assert.ok(JSON.stringify(figura).includes("Hipérbola 1/x"));
});

test("cada ejercicio con gráfica la muestra accesible en su página", () => {
  exigirDist();
  const conGrafica = ejerciciosEnDisco().filter(
    (e) => leerFrontmatter(leer(e.ruta)).tieneGrafica,
  );
  assert.ok(conGrafica.length > 0, "ningún ejercicio tiene gráfica");
  for (const { tema, seccion, slug } of conGrafica) {
    const html = leer(
      join(DIST, "ejercicio", tema, seccion, slug, "index.html"),
    );
    assert.match(html, /<figure class="grafica"/, `${slug}: sin figura`);
    assert.match(html, /<svg[^>]*role="img"/, `${slug}: svg sin role="img"`);
    assert.match(
      html,
      /aria-labelledby="g-?\d+-desc"/,
      `${slug}: sin descripción`,
    );
    assert.match(html, /class="curva /, `${slug}: sin curvas`);
  }
});

test("construirGrafica sombrea regiones y dibuja esquemas sin ejes", () => {
  const figura = construirGrafica({
    x: [-1, 7],
    y: [-1, 5],
    ejes: false,
    descripcion: "Escalera apoyada en una pared",
    regiones: [{ arriba: "x^2", desde: 0, hasta: 1 }],
    segmentos: [{ de: [3, 0], a: [0, 4] }],
    textos: [{ x: 1.5, y: 2.3, texto: "5 m" }],
  });
  const json = JSON.stringify(figura);
  assert.ok(json.includes('"region"'), "falta la región sombreada");
  assert.ok(json.includes('"rotulo"'), "falta el rótulo");
  assert.ok(json.includes("5 m"));
  assert.ok(!json.includes('"eje"'), "un esquema sin ejes no dibuja ejes");
  const caminos = json.match(/"tagName":"path"/g) ?? [];
  assert.equal(caminos.length, 2, "una región y un segmento");
});

test("las etiquetas largas del eje y ensanchan el lienzo en lugar de cortarse", () => {
  const figura = construirGrafica({
    x: [0, 170],
    y: [-600, 3000],
    descripcion: "Utilidad",
    curvas: [{ expr: "-0.5x^2 + 80x - 500" }],
  });
  const viewBox = figura.children[0].properties.viewBox;
  assert.match(viewBox, /^-\d+ 0 /, `viewBox sin margen extra: ${viewBox}`);
});

test("la recta numérica dibuja una fila por condición y resalta el dominio", () => {
  const figura = construirGrafica({
    tipo: "recta",
    x: [-5, 7],
    marcas: [-3, 5],
    descripcion: "Intersección de x ≥ −3 y x < 5",
    filas: [
      { etiqueta: "x ≥ −3", tramos: [{ desde: -3, cerrado: [true, false] }] },
      { etiqueta: "x < 5", tramos: [{ hasta: 5 }] },
      {
        etiqueta: "Dom f",
        resultado: true,
        tramos: [{ desde: -3, hasta: 5, cerrado: [true, false] }],
        excluye: [0],
      },
    ],
  });
  const json = JSON.stringify(figura);
  assert.equal((json.match(/"fila-resultado"/g) ?? []).length, 1);
  assert.equal((json.match(/"guia"/g) ?? []).length, 2, "una guía por marca");
  // Huecos: extremo abierto en 5 (fila 2), 5 y 0 (fila resultado).
  assert.equal((json.match(/"punto--abierto"/g) ?? []).length, 3);
  assert.ok(json.includes("Dom f"));
});

test("construirGrafica dibuja curvas polares, paramétricas y regiones polares", () => {
  const figura = construirGrafica({
    x: [-1.2, 3],
    y: [-1.3, 1.3],
    descripcion: "Cardioide y cicloide",
    curvas: [
      { expr: "1 + cos(x)", polar: true },
      { expr: "1 - cos(x)", exprX: "x - sen(x)", desde: 0, hasta: 6.28 },
    ],
    regiones: [{ arriba: "1 + cos(x)", desde: 0, hasta: 3.14, polar: true }],
  });
  const json = JSON.stringify(figura);
  assert.ok(json.includes('"region"'), "falta la región polar");
  const caminos = json.match(/"tagName":"path"/g) ?? [];
  assert.ok(caminos.length >= 3, "región + dos curvas");
  // La cardioide pasa por x = 2 en θ = 0: su primer punto está a la derecha del eje y.
  const curva = figura.children[0].children
    .find((n) => n.tagName === "g")
    .children.find((n) => n.properties.className.includes("curva"));
  const [, xInicial] = curva.properties.d.match(/^M([\d.]+)/);
  assert.ok(
    Number(xInicial) > 300,
    `la cardioide debe empezar en (2, 0): ${xInicial}`,
  );
});
