import Image from "next/image";

export function Header() {
  return (
    <header className="bg-acelera-navy shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center rounded-lg bg-white px-3 py-2">
          <Image
            src="/logo-acelera.png"
            alt="acelera rh"
            width={220}
            height={40}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </div>
        <p className="hidden text-sm font-medium text-white/80 sm:block">
          Busca de CEP com mapa
        </p>
      </div>
    </header>
  );
}
