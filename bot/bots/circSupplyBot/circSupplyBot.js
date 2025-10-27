import { Client, Intents } from "discord.js";
import { setNameCircSupplyBot } from "./getCircSupply.js";
import { circlSupplyToken } from "../../config.js";

let client = new Client({
  intents: [Intents.FLAGS.GUILDS],
  partials: [],
});

export const initCircSupplyBot = () => {
  client.login(circlSupplyToken);

  client.once("ready", (client) => {
    client.user.setUsername("Circulating Supply");
    setNameCircSupplyBot(client);

    setInterval(() => {
      setNameCircSupplyBot(client);
    }, 30001);
  });
};
