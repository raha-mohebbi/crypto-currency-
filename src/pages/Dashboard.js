import { useState, useContext } from "react";
import selectedCurrencyContext, {
  INTERVALS,
} from "../store/selectedCurrencyContext";
import currencyListContext from "../store/currencyListContext";
import LineChart from "../components/LineChart";
import CurrencyTable from "../components/CurrencyTable";

const OPTION_HOUR_MINUT = { hour: "2-digit", minute: "2-digit" };
const OPTION_MONTH_DAY = { day: "numeric", month: "long" };
const OPTION_MONTH_YEAR = { year: "numeric", month: "short", day: "numeric" };

const Dashboard = () => {
  const ctx = useContext(selectedCurrencyContext);
  const currencies = useContext(currencyListContext).currencyList;
  const [searchPhrase, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const onSearchChange = (event) => {
    setSearch(event.target.value);
    let matched = currencies.filter((currency) =>
      currency.name.toLowerCase().includes(event.target.value.toLowerCase())
    );

    if (matched.length > 5 && event.target.value !== "") {
      matched = matched.slice(0, 5);
    } else if (event.target.value === "") {
      matched = [];
    }

    setSuggestions(matched);
  };

  const selectedSearchedCurrency = (currencyId) => {
    ctx.getHistory(currencyId);
    setSearch("");
    setSuggestions([]);
  };

  const generateLabels = () => {
    let options = ctx.interval === "1D" ? OPTION_HOUR_MINUT : OPTION_MONTH_DAY;
    options = ["6M", "1Y"].includes(ctx.interval) ? OPTION_MONTH_YEAR : options;
    return ctx.history.map((item) => {
      const date = new Date(item.date);
      return date.toLocaleString("en-US", options);
    });
  };

  return (
    <main className="bg-[#1f2752] min-h-screen px-4 sm:px-6 lg:px-10 py-8">
      <section className="mb-10">
        <div className="relative max-w-lg mx-auto">
          <input
            type="text"
            placeholder="Search for a currency..."
            value={searchPhrase}
            onChange={onSearchChange}
            className="w-full px-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white shadow-sm text-gray-900 placeholder-gray-400 transition-all duration-200"
          />
          {suggestions.length > 0 && (
            <ul className="absolute z-20 w-full bg-white border border-gray-200 rounded-xl mt-2 shadow-xl overflow-hidden">
              {suggestions.map((currency) => (
                <li
                  key={currency.id}
                  onClick={() => selectedSearchedCurrency(currency.id)}
                  className="px-5 py-3 hover:bg-blue-50 cursor-pointer transition-all duration-150 text-gray-800 hover:text-blue-600"
                >
                  {currency.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="mb-12">
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          {Object.keys(INTERVALS).map((interval) => (
            <button
              key={interval}
              onClick={() => ctx.getHistory(ctx.selected_id, interval)}
              className={`px-5 py-2 rounded-xl text-sm sm:text-base font-medium transition-all duration-200 ${
                interval === ctx.interval
                  ? "bg-[#2f52c5] text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-sm"
              }`}
            >
              {interval}
            </button>
          ))}
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 overflow-x-auto">
          <LineChart
            data={ctx.history.map((item) => item.priceUsd)}
            labels={generateLabels()}
            selectedCurrency={currencies.find(
              (currency) => currency.id === ctx.selected_id
            )}
          />
        </div>
      </section>

      <section>
        <div className="mb-6">
          <h4 className="text-2xl sm:text-3xl font-bold text-yellow-500">
            Top Digital Currencies
          </h4>
        </div>
        <div className="overflow-x-auto">
          <CurrencyTable />
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
