import AntiSpam from "discord-anti-spam";
import { Client, Collection, Intents } from "discord.js";
import { initCircSupplyBot } from "../bots/circSupplyBot/circSupplyBot.js";
import { initMcapBot } from "../bots/mcapBot/mcapBot.js";
import { initPriceBot } from "../bots/priceBot/priceBot.js";
import { functionImpls, functions } from "../commands/index.js";
import {
  guildId,
  lfgChannelId,
  memberCountChannelId,
  onlineCountChannelId,
  token,
} from "../config.js";
import { prefix } from "../constants.js";
import { getKings } from "../messageFunctions/getKings.js";
import { messageFunctions } from "../messageFunctions/index.js";
import botIntroductions from "../utils/botIntroductions.js";
import claimRole from "../utils/claimRole.js";
import { welcomingSentences } from "../utils/welcomingSentences.js";

const client = new Client({
  intents: [
    Intents.FLAGS.GUILDS,
    Intents.FLAGS.GUILD_MESSAGES,
    Intents.FLAGS.DIRECT_MESSAGES,
    Intents.FLAGS.GUILD_MEMBERS,
    Intents.FLAGS.GUILD_MESSAGE_REACTIONS,
    Intents.FLAGS.GUILD_PRESENCES,
  ],
  partials: ["MESSAGE", "CHANNEL", "REACTION", "GUILD_MEMBER", "USER"],
});

client.commands = new Collection();

functions.forEach(({ name }) => {
  client.commands.set(name, functionImpls[name]);
});

const antiSpam = new AntiSpam({
  warnThreshold: 5, // Amount of messages sent in a row that will cause a warning.
  muteThreshold: 8, // Amount of messages sent in a row that will cause a mute
  kickThreshold: 10, // Amount of messages sent in a row that will cause a kick.
  banThreshold: 15, // Amount of messages sent in a row that will cause a ban.
  maxInterval: 2000, // Amount of time (in milliseconds) in which messages are considered spam.
  warnMessage: "{@user}, Please stop spamming, or you will be terminated.", // Message that will be sent in chat upon warning a user.
  kickMessage: "**{user_tag}** has been kicked for spamming.", // Message that will be sent in chat upon kicking a user.
  muteMessage: "**{user_tag}** has been muted for spamming.", // Message that will be sent in chat upon muting a user.
  banMessage: "**{user_tag}** has been terminated for spamming.", // Message that will be sent in chat upon banning a user.
  maxDuplicatesWarning: 6, // Amount of duplicate messages that trigger a warning.
  maxDuplicatesKick: 10, // Amount of duplicate messages that trigger a warning.
  maxDuplicatesBan: 12, // Amount of duplicate messages that trigger a warning.
  maxDuplicatesMute: 8, // Ammount of duplicate message that trigger a mute.
  ignoredPermissions: [], // Bypass users with any of these permissions.
  ignoreBots: true, // Ignore bot messages.
  verbose: true, // Extended Logs from module.
  ignoredMembers: [], // Array of User IDs that get ignored.
  unMuteTime: 10, // Amount of time (in minutes) a user will be muted for.
  removeMessages: true, // If the bot should remove all the spam messages when taking action on a user!
  modLogsEnabled: false, // If to enable modlogs
  modLogsChannelName: "moderator-only", // channel to send the modlogs too!
  modLogsMode: "embed",
  // And many more options... See the documentation.
});

client.on("guildMemberAdd", (member) => {
  var index = Math.floor(Math.random() * welcomingSentences.length);
  var randomMessage = welcomingSentences[index].replace(
    "@user",
    `<@${member.id}>`
  );
  const channel = client.channels.cache.find(
    (channel) => channel.id === process.env.WELCOME_CHANNEL_ID
  );
  channel.send(randomMessage);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isCommand()) return;
  const command = client.commands.get(interaction.commandName);
  if (!command) return;
  try {
    await command(interaction);
  } catch (error) {
    console.error(error);
    await interaction.reply({
      content: "There was an error while executing this command!",
      ephemeral: true,
    });
  }
});

client.on("messageCreate", async function (message) {
  try {
    const sanctioned = await antiSpam.message(message);
    if (sanctioned) return;
    if (message.author.bot) return;
    if (!message.content.startsWith(prefix)) return;
    const commandBody = message.content.slice(prefix.length);
    let args = commandBody.replaceAll(" ", "");
    const argsArray = args.split(",");
    args = argsArray[0];
    const param = argsArray[1];
    const command = args.toLowerCase();
    const functionToCall = messageFunctions[command];
    if (!functionToCall) return;
    functionToCall(message, param);
  } catch (error) {
    console.error(error);
    return;
  }
});

process.on("unhandledRejection", function (error) {
  console.log(error, "uncaughtException");
});

export const alphaQuadrant = (client) => {
  setInterval(() => {
    const guild = client.guilds.cache.get(guildId);
    var userCount = guild.memberCount;
    var userCountChannel = guild.channels.cache.get(memberCountChannelId);
    userCountChannel
      .setName(`Total members : ${userCount}  `)
      .catch((err) => console.log(err));

    var onlineCountChannel = guild.channels.cache.get(onlineCountChannelId);
    guild.members.fetch({ withPresences: true }).then((fetchedMembers) => {
      const onlineCount = fetchedMembers.filter(
        (member) => member.presence?.status === "online"
      ).size;
      onlineCountChannel
        .setName(`Online members : ${onlineCount}`)
        .catch((err) => console.log(err));
    });
  }, 300001);
};

export const setSemperKings = (client) => {
  setInterval(async () => {
    const guild = client.guilds.cache.get(guildId);
    const semperChannel = guild.channels.cache.get(lfgChannelId);
    const semperTopic = await getKings(client);
    semperChannel.setTopic(semperTopic);
  }, 300001);
};

client.once("ready", function (client) {
  console.log("3six9 Discord bot ready and running!");
  botIntroductions(client);
  alphaQuadrant(client);
  setSemperKings(client);
  claimRole(client);
  client.user.setUsername("369 Machina");
});

client.login(token);
initPriceBot();
initMcapBot();
initCircSupplyBot();
export default client;
