import { Client, Intents } from "discord.js";
import { mcapToken } from "../../config.js";
import { setNameMCapBot } from "./getMCap.js";
let client = new Client({
  intents: [Intents.FLAGS.GUILDS],
  partials: [],
});

export const initMcapBot = () => {
  client.login(mcapToken);

  client.once("ready", (client) => {
    client.user.setUsername("Market Cap");
    setNameMCapBot(client);

    setInterval(() => {
      setNameMCapBot(client);
    }, 30001);
  });
};
