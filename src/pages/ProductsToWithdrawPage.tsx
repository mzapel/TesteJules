import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowBack, CalendarMonth, ReceiptLong, Monitoring, Apartment } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProductsToWithdrawPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex items-center bg-background-light/80 dark:bg-background-dark/80 px-4 py-3 backdrop-blur-sm">
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-700 dark:text-slate-300"
          onClick={() => navigate(-1)}
        >
          <ArrowBack className="h-6 w-6" />
        </Button>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
          Produtos a Retirar
        </h1>
        <div className="size-10 shrink-0"></div>
      </header>

      {/* Content Area */}
      <main className="flex flex-col gap-4 p-4">
        {/* Period Filter Chips */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          <Button>Este Mês</Button>
          <Button variant="secondary">Últimos 3 Meses</Button>
          <Button variant="secondary">Este Ano</Button>
          <Button variant="secondary" className="flex items-center gap-2">
            Personalizado <CalendarMonth className="h-5 w-5" />
          </Button>
        </div>

        {/* List Items */}
        <div className="flex flex-col gap-3">
          {/* List Item 1 */}
          <Card className="flex cursor-pointer items-start gap-4 rounded-xl p-4 shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-800/60">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ReceiptLong className="h-6 w-6" />
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                Tesouro Selic 2029
              </p>
              <p className="text-sm font-normal text-slate-600 dark:text-slate-400">
                Compra: 15/07/2024
              </p>
              <p className="text-sm font-normal text-slate-600 dark:text-slate-400">
                Valor: R$ 5.820,00
              </p>
            </div>
            <div className="shrink-0">
              <div className="flex h-6 items-center justify-center gap-1.5 rounded-full bg-amber-500/10 px-2.5">
                <div className="size-1.5 rounded-full bg-amber-500"></div>
                <p className="text-xs font-medium text-amber-600 dark:text-amber-500">
                  Aguardando
                </p>
              </div>
            </div>
          </Card>
          {/* List Item 2 */}
          <Card className="flex cursor-pointer items-start gap-4 rounded-xl p-4 shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-800/60">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Monitoring className="h-6 w-6" />
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                Ações Petrobras
              </p>
              <p className="text-sm font-normal text-slate-600 dark:text-slate-400">
                Compra: 02/06/2024
              </p>
              <p className="text-sm font-normal text-slate-600 dark:text-slate-400">
                Quantidade: 100
              </p>
            </div>
            <div className="shrink-0">
              <div className="flex h-6 items-center justify-center gap-1.5 rounded-full bg-amber-500/10 px-2.5">
                <div className="size-1.5 rounded-full bg-amber-500"></div>
                <p className="text-xs font-medium text-amber-600 dark:text-amber-500">
                  Aguardando
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ProductsToWithdrawPage;
