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

export function contarAsientos(): number[] {
  let disponibles = 0;
  let ocupados = 0;

  for (let fila = 0; fila < asientos.length; fila++) {
    for (let columna = 0; columna < asientos[fila].length; columna++) {
      if (asientos[fila][columna] === 0) {
        disponibles++;
      } else {
        ocupados++;
      }
    }
  }

  return [disponibles, ocupados];
}

export function buscarAsientosContiguos(): string {
  for (let fila = 0; fila < asientos.length; fila++) {
    for (let columna = 0; columna < asientos[fila].length - 1; columna++) {
      if (
        asientos[fila][columna] === 0 &&
        asientos[fila][columna + 1] === 0
      ) {
        return "Asientos disponibles juntos: fila " + (fila + 1) +
          ", columnas " + (columna + 1) + " y " + (columna + 2) + ".";
      }
    }
  }

  return "No hay dos asientos juntos disponibles.";
}

const asientos = inicializarAsientos();
mostrarSala(asientos);

console.log(reservarAsiento(1, 1));
console.log(reservarAsiento(1, 1));

const contadores = contarAsientos();
console.log("Asientos disponibles: " + contadores[0]);
console.log("Asientos ocupados: " + contadores[1]);

const totalAsientos = contadores[0] + contadores[1];

if (totalAsientos === 80) {
  console.log("Total de asientos: " + totalAsientos);
} else {
  console.error("Error: el total de asientos debe ser 80.");
}

console.log(buscarAsientosContiguos());
