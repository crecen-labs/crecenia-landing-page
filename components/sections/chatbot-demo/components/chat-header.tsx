import Image from "next/image";

export function ChatHeader() {
  return (
    <div className="bg-brand-primary px-6 py-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center p-1.5">
        <Image
          src="/images/crecenia-logo.png"
          alt="CrecenIA"
          width={32}
          height={32}
          className="w-full h-full object-contain"
        />
      </div>
      <div>
        <h3 className="font-roboto-mono text-white font-semibold text-base">
          Crecen IA
        </h3>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 align-middle" />
          <p className="text-white/70 text-xs">En línea</p>
        </div>
      </div>
    </div>
  );
}
