// DashboardShell.jsx
export default function DashboardShell() {
      return (
            <div className="grid h-screen grid-cols-1 grid-rows-[auto_1fr_auto] lg:grid-cols-[260px_1fr] lg:grid-rows-[80px_1fr_auto]">

                  {/* HEADER: Top on mobile, right of sidebar on desktop */}
                  <header className="bg-white border-b flex items-center px-6 lg:col-start-2">
                        <h1 className="text-xl font-bold">Market Pulse</h1>
                  </header>

                  {/* NAVIGATION: Bottom on mobile, left sidebar on desktop */}
                  <nav className="bg-stone-50 border-t lg:border-t-0 lg:border-r row-start-3 lg:row-start-1 lg:row-span-3">
                        <div className="flex lg:flex-col justify-around lg:justify-start p-4 gap-4">
                              <div className="h-10 w-10 bg-stone-200 rounded lg:w-full lg:h-12" title="Home"></div>
                              <div className="h-10 w-10 bg-stone-200 rounded lg:w-full lg:h-12" title="Portfolio"></div>
                              <div className="h-10 w-10 bg-stone-200 rounded lg:w-full lg:h-12" title="Settings"></div>
                        </div>
                  </nav>

                  {/* MAIN CONTENT */}
                  <main className="overflow-y-auto p-6 bg-stone-100">
                        <BentoGrid />
                  </main>

                  {/* FOOTER: Optional, usually hidden on small mobile screens */}
                  <footer className="hidden lg:block bg-white border-t p-4 text-xs text-stone-400 lg:col-start-2 text-center">
                        © 2026 Zer09ine Labs | Live Market Data
                  </footer>
            </div>
      );
}