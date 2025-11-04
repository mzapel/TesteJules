import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowBack, Search, ExpandMore, ChevronRight, RealEstateAgent, HealthAndSafety, DirectionsCar } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ContractsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden font-display">
      {/* Top App Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-white/5">
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-800 dark:text-white"
          onClick={() => navigate(-1)}
        >
          <ArrowBack className="h-6 w-6" />
        </Button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Meus Contratos
        </h2>
        <div className="size-12 shrink-0"></div>
      </div>

      {/* Filters Section */}
      <div className="px-4 pt-4 pb-2">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            className="pl-10"
            placeholder="Buscar por nome ou nº do contrato"
          />
        </div>
        {/* Chips */}
        <div className="flex gap-3 pt-4 overflow-x-auto pb-2">
          <Button>Todo o período</Button>
          <Button variant="secondary" className="flex items-center gap-2">
            Últimos 12 meses <ExpandMore className="h-5 w-5" />
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            Selecionar datas <ExpandMore className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Contracts List */}
      <div className="flex flex-col gap-px p-4">
        {/* List Item 1 */}
        <div className="flex gap-4 bg-transparent px-0 py-3 justify-between items-center border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="text-slate-800 dark:text-white flex items-center justify-center rounded-xl bg-slate-200/60 dark:bg-slate-800/50 shrink-0 size-12">
              <RealEstateAgent className="h-6 w-6" />
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">
                Consórcio Imobiliário
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal">
                Contrato: 987654-3
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="size-2 rounded-full bg-green-500"></div>
                <p className="text-green-600 dark:text-green-400 text-xs font-medium leading-normal">
                  Ativo
                </p>
              </div>
            </div>
          </div>
          <div className="shrink-0">
            <ChevronRight className="h-7 w-7 text-slate-500 dark:text-slate-400" />
          </div>
        </div>
        {/* List Item 2 */}
        <div className="flex gap-4 bg-transparent px-0 py-3 justify-between items-center border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="text-slate-800 dark:text-white flex items-center justify-center rounded-xl bg-slate-200/60 dark:bg-slate-800/50 shrink-0 size-12">
              <HealthAndSafety className="h-6 w-6" />
            </div>
            <div className="flex flex-1 flex-col justify-center">
              <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">
                Seguro de Vida
              </p>
              <p className="text-slate-600 dark:text-slate-400 text-sm font-normal leading-normal">
                Contrato: 123456-7
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="size-2 rounded-full bg-green-500"></div>
                <p className="text-green-600 dark:text-green-400 text-xs font-medium leading-normal">
                  Ativo
                </p>
              </div>
            </div>
          </div>
          <div className="shrink-0">
            <ChevronRight className="h-7 w-7 text-slate-500 dark:text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractsPage;
