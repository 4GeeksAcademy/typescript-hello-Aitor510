export function inicializarAsientos(): number[][] {
  const asientos: number[][] = [];

  for (let fila = 0; fila < 8; fila++) {
    asientos[fila] = [];

    for (let columna = 0; columna < 10; columna++) {
      asientos[fila][columna] = 0;
    }
  }

  return asientos;
}
