import { Client } from "discord.js";
import { getXCALSupply } from "../../dexData/exchange.js";
import { nFormatter } from "../../dexData/config.js";

/**
 *
 * @param {Client} client
 */
export const setNameCircSupplyBot = async (client) => {
  try {
    const supply = await getXCALSupply();
    client.user.setActivity(`: ${nFormatter(supply, 2)}`, {
      type: "WATCHING",
    });
  } catch (err) {
    console.log(err);
  }
};
