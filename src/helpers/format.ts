import { format } from "date-fns";
export function formatRuntime(runTime: number) {
  const hours = Math.floor(runTime / 60);
  const mins = runTime % 60;

  return `${hours}H ${mins}m`;
}

export function formatDate(date: string) {
  try {
    return format(new Date(date), "dd/MM/yyyy");
  } catch {
    return "????";
  }
}

export function formatAmount(amount: number): string {
  try {
    return String(Number(amount)).padStart(2, "0");
  } catch {
    return "00";
  }
}
