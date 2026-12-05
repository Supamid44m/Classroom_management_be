/** รูปแบบที่เก็บใน DB: มีจุลภาคคั่นหลักพัน เช่น 2,569 */
export function normalizeAcademicYear(value: unknown): unknown {
  if (typeof value !== 'string' && typeof value !== 'number') return value;
  const digits = String(value).replace(/\D/g, '');
  if (digits.length !== 4)
    return typeof value === 'string' ? value.trim() : value;
  return `${digits[0]},${digits.slice(1)}`;
}

/** แปลงปีการศึกษา ("2,569" / "2569") เป็นตัวเลขสำหรับเทียบ */
export function academicYearNumber(value: string): number {
  return Number(String(value).replace(/\D/g, ''));
}
