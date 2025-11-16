import {
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    isSameDay,
    isSameMonth as sameMonthFn,
    format,
  } from "date-fns";
  
  export function getMonthMatrix(year, month) {
    const firstDay = startOfMonth(new Date(year, month));
    const lastDay = endOfMonth(firstDay);
  
    const matrixStart = startOfWeek(firstDay, { weekStartsOn: 0 });
    const matrixEnd = endOfWeek(lastDay, { weekStartsOn: 0 });
  
    const matrix = [];
    let current = matrixStart;
  
    while (current <= matrixEnd) {
      const week = [];
      for (let i = 0; i < 7; i++) {
        week.push(current);
        current = addDays(current, 1);
      }
      matrix.push(week);
    }
    return matrix;
  }
  
  export const isToday = (date) => isSameDay(date, new Date());
  export const isSameMonth = (date, base) => sameMonthFn(date, base);
  export const formatDateKey = (date) => format(date, "yyyy-MM-dd");
  