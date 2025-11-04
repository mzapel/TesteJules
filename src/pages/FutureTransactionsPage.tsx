import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowUpward, ArrowDownward, CalendarMonth, ArrowBack } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FutureTransactionsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-lg flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-background-light/80 px-4 backdrop-blur-sm dark:bg-background-dark/80">
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-800 dark:text-white"
          onClick={() => navigate(-1)}
        >
          <ArrowBack className="h-6 w-6" />
        </Button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">
          Lançamentos Futuros
        </h1>
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-800 dark:text-white"
        >
          <CalendarMonth className="h-6 w-6" />
        </Button>
      </header>

      <main className="flex-1 px-4 py-4">
        {/* Filter Chips */}
        <div className="flex gap-3 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none]">
          <Button
            variant="default"
            className="h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full"
          >
            Próximos 30 dias
          </Button>
          <Button
            variant="secondary"
            className="h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full"
          >
            Este Mês
          </Button>
          <Button
            variant="secondary"
            className="h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full"
          >
            Próximo Mês
          </Button>
          <Button
            variant="secondary"
            className="h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full"
          >
            Últimos 30 dias
          </Button>
        </div>

        {/* Summary Bar */}
        <div className="mb-6 mt-2 grid grid-cols-2 gap-4">
          <Card className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-full bg-green-500/20">
                <ArrowUpward className="h-5 w-5 text-green-500" />
              </div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Total a Receber
              </p>
            </div>
            <p className="mt-2 text-xl font-bold text-green-600 dark:text-green-500">
              + R$ 2.500,00
            </p>
          </Card>
          <Card className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-full bg-red-500/20">
                <ArrowDownward className="h-5 w-5 text-red-500" />
              </div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Total a Pagar
              </p>
            </div>
            <p className="mt-2 text-xl font-bold text-red-600 dark:text-red-500">
              - R$ 785,40
            </p>
          </Card>
        </div>

        {/* Transactions List */}
        <div className="space-y-6">
          {/* June 2024 */}
          <div>
            <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white pb-3 pt-2">
              Junho 2024
            </h2>
            <div className="space-y-2">
              {/* Credit Item */}
              <Card className="flex min-h-[72px] items-center justify-between gap-4 rounded-xl bg-white p-3 dark:bg-slate-900">
                <div className="flex items-center gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-green-500">
                    <ArrowUpward className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-base font-medium leading-normal text-slate-800 dark:text-white line-clamp-1">
                      Recebimento de Investimento
                    </p>
                    <p className="text-sm font-normal leading-normal text-slate-500 dark:text-slate-400 line-clamp-2">
                      15/06
                    </p>
                  </div>
                </div>
                <div className="shrink-0">
                  <p className="text-base font-medium leading-normal text-green-600 dark:text-green-500">
                    + R$ 1.500,00
                  </p>
                </div>
              </Card>
              {/* Debit Item */}
              <Card className="flex min-h-[72px] items-center justify-between gap-4 rounded-xl bg-white p-3 dark:bg-slate-900">
                <div className="flex items-center gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-500">
                    <ArrowDownward className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-base font-medium leading-normal text-slate-800 dark:text-white line-clamp-1">
                      Parcela 06/12 - Contrato XYZ
                    </p>
                    <p className="text-sm font-normal leading-normal text-slate-500 dark:text-slate-400 line-clamp-2">
                      20/06
                    </p>
                  </div>
                </div>
                <div className="shrink-0">
                  <p className="text-base font-medium leading-normal text-red-600 dark:text-red-500">
                    - R$ 350,70
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FutureTransactionsPage;
