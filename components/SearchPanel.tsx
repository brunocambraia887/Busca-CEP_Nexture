import type { FormEvent } from "react";

interface SearchPanelProps {
  cep: string;
  loading: boolean;
  onCepChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
}

export function SearchPanel({
  cep,
  loading,
  onCepChange,
  onSearch,
  onClear,
}: SearchPanelProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="rounded-2xl border border-white/10 bg-acelera-navy p-6 shadow-xl sm:p-8">
      <h1 className="text-xl font-semibold text-white sm:text-2xl">
        Consultar endereço por CEP
      </h1>
      <p className="mt-2 text-sm text-white/70">
        Digite o CEP no formato 00000-000 para localizar o endereço no mapa.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label
            htmlFor="cep"
            className="mb-2 block text-sm font-medium text-white/90"
          >
            CEP
          </label>
          <input
            id="cep"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            value={cep}
            maxLength={9}
            disabled={loading}
            onChange={(e) => onCepChange(e.target.value)}
            className="w-full rounded-lg border border-white/20 bg-white px-4 py-3 text-lg font-medium tracking-widest text-acelera-navy outline-none transition focus:border-acelera-cyan focus:ring-2 focus:ring-acelera-cyan/40 disabled:opacity-60"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-acelera-cyan px-6 py-3 font-semibold text-white transition hover:bg-acelera-cyan-hover focus:outline-none focus:ring-2 focus:ring-acelera-cyan focus:ring-offset-2 focus:ring-offset-acelera-navy disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Carregando..." : "Buscar"}
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={loading}
            className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Limpar
          </button>
        </div>
      </form>
    </section>
  );
}
