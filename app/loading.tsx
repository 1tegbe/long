export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#03103D] text-white px-4">
      <div className="relative flex items-center justify-center">
        <div className="h-14 w-14 rounded-2xl bg-[#0047FF] flex items-center justify-center font-extrabold text-lg shadow-lg shadow-[#0047FF]/40 animate-pulse">
          LT
        </div>
        <div className="absolute -inset-2 rounded-3xl border-2 border-[#60A5FA]/40 border-t-[#60A5FA] animate-spin" />
      </div>
      <p className="mt-5 text-sm font-medium text-white/75 tracking-wide">
        Loading experience...
      </p>
    </div>
  );
}
