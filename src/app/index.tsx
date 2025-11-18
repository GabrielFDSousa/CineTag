import { useAuthContext } from "@/context/Auth/authContext";
import { SignIn } from "@/pages/signIn";
import { Redirect } from "expo-router";

export default function signIn() {
  const { user } = useAuthContext();
  if (user) return <Redirect href={"/(protected)/home"} />;
  return <SignIn />;
}
