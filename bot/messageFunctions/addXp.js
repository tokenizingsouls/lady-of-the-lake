import { lfgChannelId } from "../config.js";
import { Message } from "discord.js";
import fetch from "node-fetch";
import { getXp } from "./getXp.js";

/**
 *
 * @param {Message} message
 */
export const addXp = async (message) => {
  try {
    if (message.channelId !== lfgChannelId) return;
    const { id } = message.member.user;
    await fetch(`${process.env.CLOUD_FUNCTIONS_URL}/increaseXP?id=${id}`);
    const emoji = message.client.emojis.cache.find(
      (emoji) => emoji.name === "LFG"
    );
    message.react(emoji);
    const xp = await getXp(id);
    const xpText =
      xp === undefined
        ? ""
        : `You now have 🗡${xp} community points🗡, come back in an hour to get more!\n`;
    const text =
      "Hey Insurgent, thanks for your participation in the semper-ad-meliora channel.\n" +
      xpText +
      "\nReminder: Expect NOTHING from this game.\n369 Machina will NEVER DM you a link of any kind!\n---------------------------------------------------";
    message.member.user.send(text);
  } catch (error) {
    console.log(error);
  }
};
