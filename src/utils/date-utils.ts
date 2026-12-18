// Importamos 'differenceInDays' de date-fns, que calcula la diferencia entera de días entre dos fechas.
import { differenceInDays } from "date-fns";

/**
 * Calcula la diferencia en días completos entre dos fechas.
 * Garantiza que tanto las entradas como la salida estén estrictamente tipadas.
 *
 * @param fechaInicio - Fecha inicial (Date)
 * @param fechaFin - Fecha final (Date)
 * @returns Número entero de días de diferencia (number)
 */
export function calcularDiferenciaDias(fechaInicio: Date, fechaFin: Date): number {
  // differenceInDays(fechaPosterior, fechaAnterior) devuelve un 'number'.
  // Usamos Math.abs() para devolver siempre un número positivo de días sin importar el orden.
  return Math.abs(differenceInDays(fechaFin, fechaInicio));
}
