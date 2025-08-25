export const formatPhoneNumber = (phoneNumber: string): string => {
  return phoneNumber.replace(/^(\d{3})(\d{3})(\d{4})$/, '($1) $2-$3');
};

export const formatSSN = (ssn: string): string => {
  return ssn.replace(/^(\d{3})(\d{2})(\d{4})$/, '$1-$2-$3');
};