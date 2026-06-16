"use client";

import { useWallet } from "@/hooks/useWallet";

export default function TransactionTable() {
  const {
    transactions,
    loading,
  } = useWallet();

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Transaction History
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-800 text-slate-400">

              <th className="text-left py-3">
                Date
              </th>

              <th className="text-left py-3">
                Package
              </th>

              <th className="text-left py-3">
                Amount
              </th>

              <th className="text-left py-3">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {loading && (

              <tr>

                <td
                  colSpan={4}
                  className="py-8 text-center text-slate-500"
                >
                  Processing transaction...
                </td>

              </tr>

            )}

            {!loading &&
              transactions.length === 0 && (

                <tr>

                  <td
                    colSpan={4}
                    className="py-8 text-center text-slate-500"
                  >
                    No Transaction
                  </td>

                </tr>

              )}

            {!loading &&
              transactions.map((item) => (

                <tr
                  key={item.id}
                  className="border-b border-slate-900 hover:bg-slate-900 transition"
                >

                  <td className="py-4">
                    {item.date}
                  </td>

                  <td>
                    {item.token} Token
                  </td>

                  <td>
                    {item.price}
                  </td>

                  <td>

                    <span
                      className="
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        font-semibold
                        bg-cyan-500/20
                        text-cyan-400
                      "
                    >
                      {item.status}
                    </span>

                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}