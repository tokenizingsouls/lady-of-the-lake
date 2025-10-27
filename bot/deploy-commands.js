import { token, clientID, guildId } from "./config.js";
import { REST } from "@discordjs/rest";
import { Routes } from "discord-api-types/v9";
import { functions } from "./commands/index.js";

const commands = [];

functions.forEach((command) => {
  commands.push(command.toJSON());
});

const rest = new REST({ version: "9" }).setToken(token);

rest
  .put(Routes.applicationGuildCommands(clientID, guildId), { body: commands })
  .then(() => console.log("Successfully registered application commands."))
  .catch(console.error);
