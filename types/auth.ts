export type UserRole = "customer" | "admin";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type AuthState = {
  currentUser: AuthUser | null;
  token: string | null;
  initialized: boolean;
  initialize: () => Promise<void>;
  registerCustomer: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<{ success: boolean; message: string }>;
  login: (input: {
    email: string;
    password: string;
  }) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
};
