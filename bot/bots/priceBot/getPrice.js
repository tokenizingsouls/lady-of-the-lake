import BigNumber from "bignumber.js";
import { Client } from "discord.js";
import { nFormatter } from "../../dexData/config.js";
import { getXCALPrice, getXCALPriceChange24h } from "../../dexData/exchange.js";

/**
 *
 * @param {Client} client
 */
export const setNamePriceBot = async (client) => {
  const price = await getXCALPrice();
  const percentage = await getXCALPriceChange24h();
  client.user.setActivity(
    `: $${nFormatter(price, 5)}     ${
      new BigNumber(percentage).gte(0) ? "    | +" : "    | -"
    }${percentage}%`,
    { type: "WATCHING" }
  );
};
