import {
  isValidEmail,
  isValidPassword,
  isValidPhone,  
} from "../utils/validation";

describe("Validation utils", () => {
  test("email validation", () => {
    expect(isValidEmail("test@example.com")).toBe(true);
    expect(isValidEmail("bad-email")).toBe(false);
  });

  test("phone validation", () => {
    expect(isValidPhone("1234567890")).toBe(true);
    expect(isValidPhone("123")).toBe(false);
  });

  test("password validation", () => {
    expect(isValidPassword("123456")).toBe(true);
    expect(isValidPassword("123")).toBe(false);
  });
});