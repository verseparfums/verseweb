import { LoginForm } from "@/components/admin/login-form";

export const metadata = {
  title: "Login Admin | VERSÉ",
  description: "Ingreso seguro al panel privado de VERSÉ.",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F1E9DD] px-4">
      <LoginForm />
    </div>
  );
}
