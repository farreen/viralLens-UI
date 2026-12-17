export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            QD
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              QueryDocs
            </h1>

            <p className="hidden text-[11px] text-slate-500 sm:block">
              Your AI document workspace
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />

          <span className="text-xs font-medium text-emerald-700">
            AI Workspace
          </span>
        </div>
      </div>
    </header>
  );
}
