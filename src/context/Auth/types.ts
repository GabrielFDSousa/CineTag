export interface IAuthContext {
  user: IUser | null;
  signIn: (user: IUser) => Promise<void>;
  signOut: () => Promise<void>;
}

export interface IUser {
  name: string;
  cdUser: number;
  email: string;
  password: string;
}
