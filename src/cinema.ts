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

export function mostrarSala(asientos: number[][]): void {
  let numerosColumnas = "   ";

  for (let columna = 0; columna < asientos[0].length; columna++) {
    numerosColumnas += (columna + 1) + " ";
  }

  console.log(numerosColumnas);

  for (let fila = 0; fila < asientos.length; fila++) {
    let estadoFila = (fila + 1) + "  ";

    for (let columna = 0; columna < asientos[fila].length; columna++) {
      if (asientos[fila][columna] === 1) {
        estadoFila += "X ";
      } else {
        estadoFila += "L ";
      }
    }

    console.log(estadoFila);
  }
}

export function reservarAsiento(fila: number, columna: number): string {
  if (
    fila < 1 || fila > asientos.length ||
    columna < 1 || columna > asientos[0].length ||
    fila % 1 !== 0 || columna % 1 !== 0
  ) {
    return "La fila o la columna indicada no es valida.";
  }

  if (asientos[fila - 1][columna - 1] === 0) {
    asientos[fila - 1][columna - 1] = 1;
    return "Reserva realizada correctamente.";
  } else {
    return "El asiento ya esta ocupado.";
  }
}

const asientos = inicializarAsientos();
mostrarSala(asientos);

console.log(reservarAsiento(1, 1));
console.log(reservarAsiento(1, 1));
