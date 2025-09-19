import React from "react";

function ExchangesTable({ rows }) {
  const pretifyNumber = (number) => {
    return Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(number);
  };

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-lg p-6 mx-4 sm:mx-6 lg:mx-8 my-6 border border-gray-100">
      <ul className="min-w-full">
        <li className="grid grid-cols-4 gap-6 font-semibold text-gray-800 text-lg border-b border-gray-200 pb-3 mb-4">
          <span className="flex items-center">Rank</span>
          <span className="flex items-center">Name</span>
          <span className="flex items-center">Volume (24Hr)</span>
          <span className="flex items-center">Total (%)</span>
        </li>

        {rows.map((row) => (
          <li
            key={row.rank}
            className="grid grid-cols-4 gap-6 py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 rounded-lg transition-all duration-200 ease-in-out hover:shadow-sm"
          >
            <span className="font-medium text-gray-900 flex items-center">
              {row.rank}
            </span>
            <span className="text-gray-700 flex items-center">{row.name}</span>
            <span className="text-gray-700 flex items-center">
              ${pretifyNumber(row.volumeUsd)}
            </span>
            <span className="text-gray-700 flex items-center">
              {Math.round(row.percentTotalVolume * 100) / 100}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExchangesTable;
