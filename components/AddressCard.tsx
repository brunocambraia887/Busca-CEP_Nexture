import type { CepResponse } from "@/types/cep";

interface AddressCardProps {
  data: CepResponse;
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-slate-100 py-3 last:border-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </dt>
      <dd className="mt-1 text-base font-medium text-acelera-navy">
        {value || "—"}
      </dd>
    </div>
  );
}

export function AddressCard({ data }: AddressCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200/80">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-acelera-navy">
        <span className="inline-block h-2 w-2 rounded-full bg-acelera-cyan" />
        Dados do endereço
      </h2>
      <dl>
        <Field label="CEP" value={data.cep} />
        <Field label="Logradouro" value={data.logradouro} />
        <Field label="Bairro" value={data.bairro} />
        <Field label="Cidade" value={data.cidade} />
        <Field label="Estado" value={data.estado} />
        <Field label="DDD" value={data.ddd} />
        <Field label="IBGE" value={data.ibge} />
      </dl>
    </article>
  );
}
