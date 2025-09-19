import axios from "axios";

const BASE_URL = "https://rest.coincap.io/v3";
const API_KEY =
  "a56f9bfc577a79a6c0fabef16d7316e08c368770f1acd6a589f2ddf5989a1551"; 

class API {
  static get = (path) => {
    return axios.get(`${BASE_URL}${path}`, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });
  };

  static post = (path, data) => {
    return axios.post(`${BASE_URL}${path}`, data, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });
  };
}

export default API;
