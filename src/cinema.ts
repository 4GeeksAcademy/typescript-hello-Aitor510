// Crea 8 filas de 10 asientos libres.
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

// Muestra las filas y columnas con L para libres y X para ocupados.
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

// Comprueba la posicion y reserva el asiento solo si esta libre.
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

// Cuenta los asientos y devuelve [disponibles, ocupados].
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

// Devuelve el primer par libre de la misma fila, sin reservarlo.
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

let asientos: number[][] = [];

for (let escenario = 1; escenario <= 4; escenario++) {
  asientos = inicializarAsientos();
  let disponiblesEsperados = 80;
  let ocupadosEsperados = 0;
  let busquedaEsperada = "Asientos disponibles juntos: fila 1, columnas 1 y 2.";

  if (escenario === 1) {
    console.log("\n1. SALA VACIA");
  } else if (escenario === 2) {
    console.log("\n2. SALA PARCIALMENTE OCUPADA");
    console.log(reservarAsiento(1, 1));
    console.log(reservarAsiento(1, 2));
    console.log(reservarAsiento(2, 5));
    disponiblesEsperados = 77;
    ocupadosEsperados = 3;
    busquedaEsperada = "Asientos disponibles juntos: fila 1, columnas 3 y 4.";
  } else if (escenario === 3) {
    console.log("\n3. SALA CASI LLENA");

    for (let fila = 1; fila <= 8; fila++) {
      for (let columna = 1; columna <= 10; columna++) {
        if (fila !== 1 || (columna !== 1 && columna !== 5 && columna !== 10)) {
          reservarAsiento(fila, columna);
        }
      }
    }

    disponiblesEsperados = 3;
    ocupadosEsperados = 77;
    busquedaEsperada = "No hay dos asientos juntos disponibles.";
  } else {
    console.log("\n4. SALA COMPLETAMENTE LLENA");

    for (let fila = 1; fila <= 8; fila++) {
      for (let columna = 1; columna <= 10; columna++) {
        reservarAsiento(fila, columna);
      }
    }

    disponiblesEsperados = 0;
    ocupadosEsperados = 80;
    busquedaEsperada = "No hay dos asientos juntos disponibles.";
  }

  mostrarSala(asientos);

  const contadores = contarAsientos();
  console.log("Asientos disponibles: " + contadores[0]);
  console.log("Asientos ocupados: " + contadores[1]);

  const totalAsientos = contadores[0] + contadores[1];
  console.log("Total de asientos: " + totalAsientos);

  const resultadoBusqueda = buscarAsientosContiguos();
  console.log(resultadoBusqueda);

  if (
    contadores[0] === disponiblesEsperados &&
    contadores[1] === ocupadosEsperados &&
    totalAsientos === 80 &&
    resultadoBusqueda === busquedaEsperada
  ) {
    console.log("Comprobaciones correctas.");
  } else {
    console.error("Error: los resultados no coinciden con lo esperado.");
  }
}
