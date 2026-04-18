// BentoGrid.jsx
export default function BentoGrid() {
      return (
            <section className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto gap-4">

                  {/* Main Chart: Spans 3 columns on desktop */}
                  <article className="md:col-span-3 md:row-span-2 bg-white rounded-2xl p-6 shadow-sm border border-stone-200 min-h-75">
                        <h3 className="text-stone-500 text-sm font-medium">Portfolio Growth</h3>
                        {/* Chart placeholder */}
                  </article>

                  {/* High Alert/Volatility: Narrow but tall */}
                  <article className="md:col-span-1 md:row-span-2 bg-orange-50 rounded-2xl p-6 border border-orange-100">
                        <h3 className="text-orange-800 text-sm font-bold">Volatility Alert</h3>
                        <p className="text-2xl font-black text-orange-600 mt-2">High</p>
                  </article>

                  {/* Small Stat Cards: Standard grid flow */}
                  <article className="bg-white rounded-2xl p-4 shadow-sm border border-stone-200">
                        <p className="text-xs text-stone-400 uppercase">Penny Stocks</p>
                        <p className="text-xl font-bold">12 Active</p>
                  </article>

                  <article className="bg-white rounded-2xl p-4 shadow-sm border border-stone-200">
                        <p className="text-xs text-stone-400 uppercase">Today's ROI</p>
                        <p className="text-xl font-bold text-green-600">+1.24%</p>
                  </article>

            </section>
      );
}