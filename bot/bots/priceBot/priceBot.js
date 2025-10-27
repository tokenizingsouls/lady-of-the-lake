import { Client, Intents } from "discord.js";
import { priceToken } from "../../config.js";
import { setNamePriceBot } from "./getPrice.js";
let client = new Client({
  intents: [Intents.FLAGS.GUILDS],
  partials: [],
});

export const initPriceBot = () => {
  client.login(priceToken);

  client.once("ready", (client) => {
    client.user.setUsername("Price");
    setNamePriceBot(client);

    setInterval(() => {
      setNamePriceBot(client);
    }, 30001);
  });
};
