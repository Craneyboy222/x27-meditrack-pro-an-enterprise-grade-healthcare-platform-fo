export function validateEmail(email: string): boolean {
  const regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return regex.test(email);
}

export function validatePassword(password: string): boolean {
  // Example: must be at least 8 characters long
  return password.length >= 8;
}

export function handleFormSubmission(event: Event) {
  event.preventDefault();
  console.log('Form submitted');
  // Add form processing logic here
}