/** Форматирует цену в сомони: 12.5 -> "12,50 сом." */
export function formatPrice(value: number): string {
  return (
    value.toLocaleString("ru-RU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " сом."
  );
}
