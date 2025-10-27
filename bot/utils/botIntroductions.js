import { MessageEmbed, MessageActionRow, MessageButton } from "discord.js";
import { Client, Intents, Collection } from "discord.js";
import {
  resChannelId,
  startChannelId,
  roleChannelId,
  commandsChannelId,
  lfgChannelId,
  verificationChannelId,
} from "../config.js";
import setFirstMessage from "./msgHandler.js";
const underDevUrl = "https://i.imgur.com/7hlqpmW.gif";

/**
 *
 * @param {Client} client
 */
const resourcesMsg = (client) => {
  const channel = client.channels.cache.get(resChannelId);
  const button = new MessageButton()
    // .setCustomId('dashboard')
    .setLabel("3six9.dashboard")
    .setURL(
      "https://www.notion.so/3six9/3xcalibur-dashboard-d0e3668ed37c4c73ac6559e978e2e703"
    )
    .setStyle("LINK");
  const row = new MessageActionRow();
  row.addComponents(button);
  const text = `**In membranis peritic egibit. In scientia surget unus**\n_In the parchments the mastery will emerge. In knowledge one will rise._\n\n\nWe created a dashboard so it's simple for you to check every resources we provided.`;
  setFirstMessage(channel, text, [], [row]);
};

const temporaryResourcesMsg = (client) => {
  const channel = client.channels.cache.get(resChannelId);

  let ballembed = new MessageEmbed()
    .setColor(0x000000)
    .setDescription(`Docs soon!`)
    .addFields({ name: "\u200B", value: "\u200B" })
    .setImage(underDevUrl);

  channel.messages.fetch().then((messages) => {
    if (messages.size === 0) channel.send({ embeds: [ballembed] });
  });
};

// If there was a problem with the captcha bot or you didnt receive any message from it, just type the /verify command!
/**
 *
 * @param {Client} client
 */
const startVerificationMsg = (client) => {
  const channel = client.channels.cache.get(verificationChannelId);
  const text = `If there was a problem with the captcha bot or you didnt receive any message from it, type in the /verify command here.\nNb: Don't forget to allow private messages for the capcha bot to be able to reach you.`;

  setFirstMessage(channel, text, []);
};

/**
 *
 * @param {Client} client
 */
const startMsg = (client) => {
  const channel = client.channels.cache.get(startChannelId);
  const text = `Greetings Insurgent, we hope you have made a good trip.\nI am the 369 Machina and I will help you through your journey. It is a real pleasure to welcome you into Neo Camelino. There are plenty of places to visit, so we have prepared the way for you to get involved in the smoothest way : \n\nI. <#${process.env.VERIFICATION_CHANNEL_ID}>\n     Insurgents are not bots, verify with a captcha so we know you're one of us.\nII. <#${resChannelId}>\n     Docs will be released soon.\nIII. <#${process.env.ANNOUNCEMENT_CHANNEL_ID}>\n     The important news of the city lands here.\nIV. <#${roleChannelId}>\n     Take the swords and contribute to the kingdom.\nV. <#${process.env.GENERAL_CHANNEL_ID}>\n     Say hi to your soon to be brothers in battle.\nVI. <#${lfgChannelId}>\n     Get xp by saying semper ad meliora in this channel. \n     **/!\\ This game is just for the lolz and will not be rewarded by any price for the moment.**\n     _you can find the bot commands at <#${process.env.COMMANDS_CHANNEL_ID}>._`;

  setFirstMessage(channel, text, []);
};

/**
 *
 * @param {Client} client
 */
const commandsMsg = (client) => {
  const channel = client.channels.cache.get(commandsChannelId);
  let ballembed = new MessageEmbed()
    .setColor(0x000000)
    .setDescription(`Let's have fun together!`)
    .addFields(
      { name: "\u200B", value: "\u200B" },
      {
        name: "!semper ad meliora  ",
        value: `_(in the <#${lfgChannelId}> channel)_\n10 Community Points`,
        inline: false,
      }
    )
    .setImage(underDevUrl);

  channel.messages.fetch().then((messages) => {
    if (messages.size === 0) channel.send({ embeds: [ballembed] });
    else {
      messages.first(-1)[0].edit({ embeds: [ballembed] });
    }
  });
};

/**
 *
 * @param {Client} client
 */
const botIntroductions = (client) => {
  // resourcesMsg(client);
  temporaryResourcesMsg(client);
  startMsg(client);
  commandsMsg(client);
};

export default botIntroductions;
