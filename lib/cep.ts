export function sanitizeCep(cep: string): string {
  return cep.replace(/\D/g, "");
}

export function isValidCep(cep: string): boolean {
  return /^\d{8}$/.test(cep);
}

export function formatCepInput(value: string): string {
  const digits = sanitizeCep(value).slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}
