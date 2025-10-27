import { Message } from "discord.js";
import fetch from "node-fetch";

/**
 *
 * @param {Message} message
 */
export const getXp = async function (id) {
  try {
    const user = await fetch(
      `${process.env.CLOUD_FUNCTIONS_URL}/retrieveUserXP?id=${id}`
    );
    if (user.status === 200) {
      const xp = await user.json();
      return xp;
    } else {
      // message.reply("An error occurred while retrieving your xp");
      return undefined;
    }
  } catch (error) {
    console.log(error);
    // message.reply("An error occurred while retrieving your xp");
  }
};
