import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Bell, Home, Receipt, User, HelpCircle, Sun, Cloud, Moon, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { ModeToggle } from "@/components/mode-toggle";

const DashboardPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      {/* TopAppBar */}
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCljHELJPEhH9ciZ2OxC0jY4HEsARoaTGoy-Nb97n5Y5LyY1L-IhbRBWjl7rZVKl8LLcpgFfS84p2GsyLXMhKejOyYNEtCpcNV96nY_TxIMpugBm1P_89eOlKcLlKwUAR_KgCvnlyf2M3nH-7gp5mP9QGvdUCC15j6sDFzIWiz0ZpO7XTT7BllDpjoOh25P8fyHj8EdsQq8qz7ZMDbhwLiewQW6rROo3AlIzU2kh8qbcOjw9myJRRBsPKWrnDxLPmEjxfpfi-kkaHW3"
              alt="Avatar do cliente"
            />
            <AvatarFallback>C</AvatarFallback>
          </Avatar>
          <h1 className="text-zinc-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
            Olá, Cliente
          </h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-900 dark:text-white"
        >
          <Bell className="h-6 w-6" />
        </Button>
        <ModeToggle />
      </header>

      {/* Card Clima */}
      <div className="p-4">
        <Card className="flex items-stretch justify-between gap-4 rounded-xl p-4 shadow-sm">
          <div className="flex flex-col gap-1.5 flex-[2_2_0px]">
            <p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal">
              São Paulo, SP
            </p>
            <p className="text-zinc-900 dark:text-white text-lg font-bold leading-tight">
              22° Parcialmente Nublado
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal">
              Previsão do tempo para sua região
            </p>
          </div>
          <div className="flex items-center justify-center text-primary flex-1">
            <Sun className="h-12 w-12" />
          </div>
        </Card>
      </div>

      {/* SectionHeader */}
      <h2 className="text-zinc-900 dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-4">
        Acesso Rápido
      </h2>

      {/* Lista de Itens */}
      <div className="flex flex-col px-4 gap-3">
        {/* ListItem 1 */}
        <Link to="/future-transactions">
          <Card className="flex items-center gap-4 p-4 min-h-[72px] justify-between rounded-xl shadow-sm hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors">
            <div className="flex items-center gap-4">
              <div className="text-white flex items-center justify-center rounded-lg bg-primary shrink-0 size-12">
                <Receipt className="h-6 w-6" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-zinc-900 dark:text-white text-base font-semibold leading-normal line-clamp-1">
                  Débitos e Créditos
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal line-clamp-2">
                  Veja seu extrato financeiro
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <ChevronRight className="h-7 w-7 text-zinc-500 dark:text-zinc-400" />
            </div>
          </Card>
        </Link>
        {/* ListItem 2 */}
        <Link to="/contracts">
          <Card className="flex items-center gap-4 p-4 min-h-[72px] justify-between rounded-xl shadow-sm hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors">
            <div className="flex items-center gap-4">
              <div className="text-white flex items-center justify-center rounded-lg bg-primary shrink-0 size-12">
                <Receipt className="h-6 w-6" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-zinc-900 dark:text-white text-base font-semibold leading-normal line-clamp-1">
                  Contratos Vigentes
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal line-clamp-2">
                  Consulte seus contratos ativos
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <ChevronRight className="h-7 w-7 text-zinc-500 dark:text-zinc-400" />
            </div>
          </Card>
        </Link>
        {/* ListItem 3 */}
        <Link to="/products-to-withdraw">
          <Card className="flex items-center gap-4 p-4 min-h-[72px] justify-between rounded-xl shadow-sm hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors">
            <div className="flex items-center gap-4">
              <div className="text-white flex items-center justify-center rounded-lg bg-primary shrink-0 size-12">
                <Receipt className="h-6 w-6" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-zinc-900 dark:text-white text-base font-semibold leading-normal line-clamp-1">
                  Saldos de Produtos
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm font-normal leading-normal line-clamp-2">
                  Verifique seus produtos a retirar
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <ChevronRight className="h-7 w-7 text-zinc-500 dark:text-zinc-400" />
            </div>
          </Card>
        </Link>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="sticky bottom-0 mt-auto bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-lg border-t border-zinc-200 dark:border-zinc-800 p-2">
        <div className="flex justify-around">
          <Link
            to="/dashboard"
            className="flex flex-col items-center justify-center gap-1 text-primary w-20 py-1 rounded-lg"
          >
            <Home className="h-6 w-6" />
            <span className="text-xs font-medium">Início</span>
          </Link>
          <Link
            to="/future-transactions"
            className="flex flex-col items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary w-20 py-1 rounded-lg transition-colors"
          >
            <Receipt className="h-6 w-6" />
            <span className="text-xs font-medium">Extrato</span>
          </Link>
          <Link
            to="#"
            className="flex flex-col items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary w-20 py-1 rounded-lg transition-colors"
          >
            <User className="h-6 w-6" />
            <span className="text-xs font-medium">Perfil</span>
          </Link>
          <Link
            to="#"
            className="flex flex-col items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-primary dark:hover:text-primary w-20 py-1 rounded-lg transition-colors"
          >
            <HelpCircle className="h-6 w-6" />
            <span className="text-xs font-medium">Ajuda</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default DashboardPage;
