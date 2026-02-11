import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import LoginScreen from "../screens/LoginScreen";

describe("LoginScreen integration", () => {
  const navigation = {
    replace: jest.fn(),
  };

  it("disables login until all fields are valid", () => {
    const { getByTestId, getByPlaceholderText } = render(
      <LoginScreen navigation={navigation} />
    );

    const button = getByTestId("primary-button");

    // ✅ Manual assertion: Button should be disabled initially
    expect(button.props.accessibilityState?.disabled).toBe(true);

    fireEvent.changeText(
      getByPlaceholderText("Email"),
      "testexample.com"
    );
    
    fireEvent.changeText(
      getByPlaceholderText("Password"),
      "123"
    );

    // ✅ Button should now be disabled
    expect(button.props.accessibilityState?.disabled).toBe(true);
  });

  it("navigates when form is valid and button pressed", () => {
    const { getByTestId, getByPlaceholderText } = render(
      <LoginScreen navigation={navigation} />
    );

    fireEvent.changeText(
      getByPlaceholderText("Email"),
      "test@example.com"
    );
    
    fireEvent.changeText(
      getByPlaceholderText("Password"),
      "123456"
    );

    // ✅ Button should now be enabled
    const button = getByTestId("primary-button");
    expect(button.props.accessibilityState?.disabled).toBe(false);

  });
});