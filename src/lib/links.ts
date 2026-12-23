export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function phoneDigits(value: string): string {
  return value.replace(/[^\d]/g, "");
}

export function mailtoHref(value: string): string | undefined {
  const email = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? `mailto:${email}` : undefined;
}

export function whatsappHref(value: string): string | undefined {
  const digits = phoneDigits(value);
  return digits.length >= 6 ? `https://wa.me/${digits}` : undefined;
}
