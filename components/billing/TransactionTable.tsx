"use client";

import type { TransactionData } from "@/types/transaction";

interface TransactionTableProps {
  transactions: TransactionData[];
  loading: boolean;
}

export default function TransactionTable({
  transactions,
}: TransactionTableProps) {
  return (
    <div
      className="
        rounded-lg
        border
        border-slate-800
        bg-slate-950
        p-6
      "
    >
      <h2
        className="
          mb-6
          text-xl
          font-bold
        "
      >
        Transaction History
      </h2>

      <div
        className="
          min-h-32
          max-h-126
          overflow-y-auto
          overflow-x-auto
        "
      >
        <table
          className="
            w-full
            border-separate
            border-spacing-y-2
          "
        >
          <thead
            className="
              sticky
              top-0
              z-10
              bg-slate-950
            "
          >
            <tr className="text-slate-400">
              <th className="px-3 py-3 text-left">Date</th>

              <th className="px-3 py-3 text-left">Package</th>

              <th
                className="
                  w-32
                  px-3
                  py-3
                  text-left
                "
              >
                Amount
              </th>

              <th
                className="
                  w-40
                  px-3
                  py-3
                  text-left
                "
              >
                Price
              </th>

              <th
                className="
                  w-28
                  px-3
                  py-3
                  text-left
                "
              >
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {transactions.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="
                    py-8
                    text-center
                    text-slate-500
                  "
                >
                  No Transaction
                </td>
              </tr>
            )}

            {transactions.map((item) => (
              <tr
                key={item.id}
                className="
                  rounded-lg
                  bg-transparent
                  transition-all
                  duration-200
                  hover:bg-slate-900
                "
              >
                <td
                  className="
                    rounded-l-lg
                    px-3
                    py-4
                    whitespace-nowrap
                  "
                >
                  {item.date}
                </td>

                <td
                  className="
                    px-3
                    whitespace-nowrap
                  "
                >
                  {item.packageName}
                </td>

                <td
                  className="
                    px-3
                    whitespace-nowrap
                  "
                >
                  {new Intl.NumberFormat("id-ID").format(item.token)}
                </td>

                <td
                  className="
                    px-3
                    whitespace-nowrap
                  "
                >
                  {item.price}
                </td>

                <td
                  className="
                    rounded-r-lg
                    px-3
                  "
                >
                  <span
                    className="
                      rounded-full
                      bg-cyan-500/20
                      px-3
                      py-1
                      text-xs
                      font-semibold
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
