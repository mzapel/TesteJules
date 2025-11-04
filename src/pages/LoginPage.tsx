import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Balance, Fingerprint, Lock, Mail, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Placeholder for login logic
    navigate("/dashboard");
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark overflow-x-hidden p-4">
      <div className="flex w-full max-w-md flex-col items-center">
        {/* Logo */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <Balance className="text-primary h-9 w-9" />
          <span className="text-3xl font-bold text-slate-800 dark:text-white">
            FinanApp
          </span>
        </div>

        {/* Headline and Body Text */}
        <div className="w-full text-center">
          <h1 className="text-slate-800 dark:text-white tracking-tight text-3xl font-bold leading-tight">
            Bem-vindo de volta
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-base font-normal leading-normal pt-2 pb-8">
            Acesse sua conta para continuar
          </p>
        </div>

        {/* Form */}
        <div className="w-full space-y-4">
          {/* E-mail ou CPF */}
          <div className="flex flex-col">
            <Label
              className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal pb-2"
              htmlFor="email-cpf"
            >
              E-mail ou CPF
            </Label>
            <div className="relative flex w-full flex-1 items-stretch">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <User className="text-slate-400 dark:text-slate-500 h-5 w-5" />
              </div>
              <Input
                className="h-14 pl-12 pr-4"
                id="email-cpf"
                placeholder="Digite seu e-mail ou CPF"
              />
            </div>
          </div>

          {/* Senha */}
          <div className="flex flex-col">
            <Label
              className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal pb-2"
              htmlFor="password"
            >
              Senha
            </Label>
            <div className="relative flex w-full flex-1 items-stretch">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <Lock className="text-slate-400 dark:text-slate-500 h-5 w-5" />
              </div>
              <Input
                className="h-14 pl-12 pr-12"
                id="password"
                placeholder="Digite sua senha"
                type="password"
              />
              <Button
                aria-label="Mostrar senha"
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary"
                variant="ghost"
              >
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-end pt-1">
            <a
              className="text-sm font-medium text-primary hover:underline"
              href="#"
            >
              Esqueci minha senha
            </a>
          </div>

          {/* Login Button */}
          <div className="pt-4 pb-2">
            <Button
              className="w-full h-14 text-base font-bold tracking-wide"
              onClick={handleLogin}
            >
              Entrar
            </Button>
          </div>
        </div>

        {/* Biometrics and Create Account */}
        <div className="w-full flex flex-col items-center pt-6 space-y-6">
          {/* Biometrics Button */}
          <Button
            className="flex items-center justify-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
            variant="ghost"
          >
            <Fingerprint className="h-5 w-5" />
            <span className="text-sm font-medium">Acessar com biometria</span>
          </Button>

          {/* Divider */}
          <div className="w-full flex items-center justify-center">
            <hr className="w-full border-slate-200 dark:border-slate-700" />
          </div>

          {/* Create Account Link */}
          <div className="text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Ainda não tem conta?{" "}
              <a className="font-bold text-primary hover:underline" href="#">
                Cadastre-se
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 text-center">
        <a
          className="text-xs text-slate-500 dark:text-slate-500 hover:underline"
          href="#"
        >
          Política de Privacidade
        </a>
      </footer>
    </div>
  );
};

export default LoginPage;
