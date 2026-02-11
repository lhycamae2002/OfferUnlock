export const isValidEmail = (email: string): boolean => {
  if (!email) return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
};

export const isValidPassword = (password: string): boolean => {
  if (!password) return false;
  // At least 6 characters
  return password.length >= 6;
};

export const isValidPhone = (phone: string): boolean => {
  if (!phone) return false;

  // Remove spaces, dashes, parentheses
  const cleaned = phone.replace(/[\s\-()]/g, "");

  // E.164 format: optional +, 10–15 digits
  const regex = /^\+?\d{10,15}$/;
  return regex.test(cleaned);
};