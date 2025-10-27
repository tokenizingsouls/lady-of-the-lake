import axios from "axios";
import BigNumber from "bignumber.js";
import { fetcher } from "./config.js";
import { volumeChange24h, xcalPriceQuery } from "./queries.js";

export const getXCALSupply = async () => {
  return (
    await axios.get("https://api.3xcalibur.com/api/xcal/circulating_supply")
  ).data;
};

export const getXCALPrice = async () => {
  const { swapPair } = await fetcher(xcalPriceQuery);
  return swapPair.token1Price;
};

export const getXCALPriceChange24h = async () => {
  const { currentDayData } = await fetcher(volumeChange24h);
  console.log(currentDayData);
  const todaysPrice = Number(currentDayData?.tokenDayData?.[0]?.priceUSD);
  const yesterdaysPrice = Number(currentDayData?.tokenDayData?.[1]?.priceUSD);
  return new BigNumber(yesterdaysPrice)
    .minus(todaysPrice)
    .div(yesterdaysPrice)
    .times(100)
    .toFixed(2);
};
