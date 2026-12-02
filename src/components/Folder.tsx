/** A little black folder with a coloured label, like the ones on bguillaume.info. */
export default function Folder({ label, color, onClick }: { label: string; color: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="group flex w-[60px] flex-col items-center gap-1.5 text-center" type="button">
      <span className="relative block h-[38px] w-[46px] transition-transform duration-300 ease-out group-hover:-translate-y-1">
        <span className="absolute left-0 top-0 h-[10px] w-[20px] rounded-t-[4px] bg-[#1a1a1a]" />
        <span className="absolute inset-x-0 bottom-0 top-[5px] rounded-[4px] bg-gradient-to-b from-[#2a2a2a] to-[#0d0d0d] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.6)]" />
        <span
          className="absolute left-1/2 top-[15px] -translate-x-1/2 -rotate-6 whitespace-nowrap rounded-[2px] px-1 text-[7px] font-semibold leading-[11px] text-white"
          style={{ background: color }}
        >
          “{label}”
        </span>
      </span>
      <span className="text-[10px] uppercase leading-tight tracking-[0.04em] text-[#0a0a0a]">{label}</span>
    </button>
  );
}
