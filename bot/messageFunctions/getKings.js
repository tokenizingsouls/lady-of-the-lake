import { Message } from "discord.js";
import fetch from "node-fetch";

/**
 *
 * @param {Message} message
 */
export const getKings = async function (client) {
  try {
    const usersFromDB = await fetch(
      `${process.env.CLOUD_FUNCTIONS_URL}/retrieveKings`
    );
    if (usersFromDB.status === 200) {
      const data = await usersFromDB.json();
      if (data.length === 0) {
        // message.reply("Kings have not been crowned yet!");
      } else {
        let finalString = "";
        const [ids, xp] = data;
        for (var index = 0; index < xp.length; index++) {
          const user = await client.users.fetch(ids[index]);
          if (index === 0) finalString += "1️⃣";
          else if (index === 1) finalString += "2️⃣";
          else if (index === 2) finalString += "3️⃣";
          finalString += ` ${user.username}#${user.discriminator} - ${xp[index]} cp\n`;
        }
        return finalString;
      }
    }
    // else {
    //   message.reply("An error occurred while trying to retrieve the kings");
    // }
  } catch (error) {
    console.log(error);
    return "";
    // message.reply("An error occurred while trying to retrieve the kings");
  }
};
