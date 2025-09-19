import { useState, createContext } from "react";
import API from "../API";

const DEFAULT_INTERVAL = "1D";
export const INTERVALS = {
  "1D": { days: 1, interval: "h2" },
  "1W": { days: 7, interval: "d1" },
  "1M": { days: 30, interval: "d1" },
  "6M": { days: 180, interval: "d1" },
  "1Y": { days: 365, interval: "d1" },
};

const selectedCurrencyContext = createContext({});

export const SelectedCurrencyProvider = (props) => {
  const [history, setHistory] = useState([]);
  const [selectedInterval, setInterval] = useState(DEFAULT_INTERVAL);
  const [id, setId] = useState(null);

  const getCurrencyHistory = async (id, interval = DEFAULT_INTERVAL) => {
    if (!id) {
      console.error("Error: No currency ID provided");
      setHistory([]);
      return;
    }

    const { days, interval: interval_ } = INTERVALS[interval];
    const start = new Date();
    start.setDate(start.getDate() - days);
    const end = new Date();
    const url = `/assets/${id}/history?interval=${interval_}&start=${Math.floor(
      start.getTime()
    )}&end=${Math.floor(end.getTime())}`;
    console.log("Requesting URL:", `https://rest.coincap.io/v3${url}`);

    try {
      const response = await API.get(url); 
      setHistory(response.data.data);
      setId(id);
      setInterval(interval);
    } catch (error) {
      console.error("Error fetching currency history:", error);
      setHistory([]);
    }
  };

  const values = {
    history: history,
    getHistory: getCurrencyHistory,
    selected_id: id,
    interval: selectedInterval,
  };

  return (
    <selectedCurrencyContext.Provider value={values}>
      {props.children}
    </selectedCurrencyContext.Provider>
  );
};

export default selectedCurrencyContext;
