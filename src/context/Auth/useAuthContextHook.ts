import { useState } from "react";
import { IUser } from "./types";

export default function useAuthContextHook() {
  const [user, setUser] = useState<IUser | null>({
    cdUser: 1,
    name: "Gabriel",
    email: "",
    password: "",
  });

  const signIn = async (user: IUser) => {};
  const signOut = async () => {};

  return {
    user,
    signIn,
    signOut,
  };
}
