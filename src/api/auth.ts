export type SignupPayload = {
  email: string;
  phone: string;
  password: string;
};
export type LoginPayload = {
  email: string;  
  password: string;
};

export type ApiResponse = {
  success: boolean;
};

export const signup = async (
  payload: SignupPayload
): Promise<ApiResponse> => {
  // simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300));

  // simulate network failure
  if (payload.email === "fail@network.com") {
    throw new Error("NETWORK_ERROR");
  }

  // success
  return { success: true };
};

export const login = async (
  payload: LoginPayload
): Promise<ApiResponse> => {
  // simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300));

  // simulate network failure
  if (payload.email === "fail@network.com") {
    throw new Error("NETWORK_ERROR");
  }

  // success
  return { success: true };
};