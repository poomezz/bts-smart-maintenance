// app/(auth)/register/page.tsx
import RegisterForm from "./RegisterForm"
import { redirect } from "next/navigation"

export default function RegisterPage() {
  if(process.env.ALLOW_REGISTRATION !== "true"){
    redirect("/login")
  }
  return <RegisterForm />
}