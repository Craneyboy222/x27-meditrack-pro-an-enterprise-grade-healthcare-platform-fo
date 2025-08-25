/* Address utilities */

export function validateZipCode(zipCode: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zipCode);
}

export function formatAddress(address: {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zipCode}`;
}
