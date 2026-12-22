export function fmtVnd(n: number | null | undefined): string {
  if (n === null || n === undefined || Number.isNaN(n)) return "TBD";
  return `${Math.round(n).toLocaleString("vi-VN")} ₫`;
}

export function fmtNum(n: number | null | undefined, dec = 0): string {
  if (n === null || n === undefined || Number.isNaN(n)) return "N/A";
  return Number(n).toLocaleString("vi-VN", { maximumFractionDigits: dec });
}

export function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
