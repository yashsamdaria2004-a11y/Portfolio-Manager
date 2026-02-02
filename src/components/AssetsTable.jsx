export default function AssetsTable({ assets }) {
  return (
    <div className="bg-black border border-red-900 rounded-md overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-red-950 text-red-300">
          <tr>
            <th className="p-2">id</th>
            <th className="p-2">asset_type</th>
            <th className="p-2">symbol</th>
            <th className="p-2">name</th>
            <th className="p-2">quantity</th>
            <th className="p-2">currency</th>
            <th className="p-2">avg_buy_price</th>
            <th className="p-2">current_price</th>
            <th className="p-2">created_at</th>
          </tr>
        </thead>

        <tbody>
          {assets.map(asset => (
            <tr
              key={asset.id}
              className="border-t border-red-950 hover:bg-red-950/30"
            >
              <td className="p-2">{asset.id}</td>
              <td className="p-2">{asset.asset_type}</td>
              <td className="p-2">{asset.symbol}</td>
              <td className="p-2">{asset.name}</td>
              <td className="p-2">{asset.quantity}</td>
              <td className="p-2">{asset.currency}</td>
              <td className="p-2">
                {asset.avg_buy_price === null ? "-" : asset.avg_buy_price}
              </td>
              <td className="p-2">{asset.current_price}</td>
              <td className="p-2">{asset.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
