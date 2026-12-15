import CoinRow from "@/components/market/CoinRow";

export default function CoinTable({ coins }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-muted/60 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              <th scope="col" className="py-3 pl-4 pr-2 font-semibold sm:pl-5">
                #
              </th>
              <th scope="col" className="py-3 pr-3 font-semibold">
                Coin
              </th>
              <th scope="col" className="hidden py-3 pr-3 font-semibold lg:table-cell">
                Type
              </th>
              <th scope="col" className="py-3 pr-3 text-right font-semibold">
                Price
              </th>
              <th scope="col" className="py-3 pr-3 text-right font-semibold">
                24h
              </th>
              <th scope="col" className="hidden py-3 pr-4 text-right font-semibold sm:table-cell sm:pr-5">
                Market cap
              </th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <CoinRow key={coin.id} coin={coin} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}