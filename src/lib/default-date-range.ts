import { min, startOfDay, startOfMonth, subDays } from "date-fns";

const MIN_RANGE_DAYS = 10;

// Fecha "Del" por defecto: lo que va del mes, pero nunca menos de 10 días
// contando hoy (a inicios de mes retrocede al mes anterior).
export function getDefaultStartDate(today: Date = new Date()): Date {
  return min([
    startOfMonth(today),
    startOfDay(subDays(today, MIN_RANGE_DAYS - 1)),
  ]);
}
