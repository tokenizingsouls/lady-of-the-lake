import { Client } from "discord.js";
import BigNumber from "bignumber.js";
import { getXCALPrice, getXCALSupply } from "../../dexData/exchange.js";
import { nFormatter } from "../../dexData/config.js";

/**
 *
 * @param {Client} client
 */
export const setNameMCapBot = async (client) => {
  try {
    const supply = await getXCALSupply();
    const price = await getXCALPrice();
    const mcap = new BigNumber(supply).times(price).toNumber();
    client.user.setActivity(`: $${nFormatter(mcap, 2)}`, {
      type: "WATCHING",
    });
  } catch (err) {
    console.log(err);
  }
};
