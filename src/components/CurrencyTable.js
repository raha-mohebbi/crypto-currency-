import React, { useContext } from "react";
import currencyListContext from "../store/currencyListContext";
import selectedCurrencyContext from "../store/selectedCurrencyContext";

function CurrencyTable() {
  const { currencyList } = useContext(currencyListContext);
  const { getHistory } = useContext(selectedCurrencyContext);

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-lg p-6 mx-4 md:mx-8 my-6 border border-gray-100">
      <ul className="min-w-full">
        <li className="grid grid-cols-3 gap-6 font-semibold text-gray-800 text-lg border-b border-gray-200 pb-3 mb-4">
          <span className="flex items-center">Name</span>
          <span className="flex items-center">Price</span>
          <span className="flex items-center">24Hr Change</span>
        </li>

        {currencyList.slice(0, 5).map((currency) => (
          <li
            key={currency.id}
            className="grid grid-cols-3 gap-6 py-3 cursor-pointer 
                       rounded-lg transition-all duration-200 ease-in-out 
                       hover:bg-[#1f2752]/30 hover:backdrop-blur-sm hover:shadow-md"
            onClick={() => getHistory(currency.id)}
          >
            <span className="font-medium text-gray-900 flex items-center">
              {currency.name}
            </span>
            <span className="text-gray-700 flex items-center">
              ${Math.round(currency.priceUsd * 100) / 100}
            </span>
            <span
              className={`font-medium flex items-center ${
                currency.changePercent24Hr >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {Math.round(currency.changePercent24Hr * 100) / 100}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CurrencyTable;
