export default function Loading() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-stone fixed top-0 left-0 z-[9999]">
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-gray-200 border-t-gold-500 rounded-full animate-spin mb-4"></div>
        <p className="text-sm font-bold tracking-widest uppercase text-charcoal">Loading Aura...</p>
      </div>
    </div>
  );
}