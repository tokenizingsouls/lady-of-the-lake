import { request } from "graphql-request";

export const subgraph_url =
  "https://api.thegraph.com/subgraphs/name/0xleez/xcali-arbitrum";

export const fetcher = async (query, variables = undefined) =>
  request(subgraph_url, query, variables);

export const api_url = "https://api.3xcalibur.com/api/xcal";

export const circulating_supply_api = `${api_url}/circulating_supply`;

const locales = ["en-US"];

export const currencyFormatter = new Intl.NumberFormat(locales, {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export function nFormatter(num, digits) {
  const lookup = [
    { value: -1, symbol: "" },
    { value: 1e4, symbol: "K" },
    { value: 1e6, symbol: "M" },
    { value: 1e9, symbol: "B" },
    { value: 1e12, symbol: "T" },
    { value: 1e15, symbol: "P" },
    { value: 1e18, symbol: "E" },
  ];
  const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
  var item = lookup
    .slice()
    .reverse()
    .find(function (item) {
      return num >= item.value;
    });
  return item
    ? (num / Math.abs(item.value)).toFixed(digits).replace(rx, "$1") +
        item.symbol
    : "0";
}
