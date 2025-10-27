import { Client, MessageEmbed } from "discord.js";
import { roleChannelId } from "../config.js";
import setFirstMessage from "./msgHandler.js";
//add explanation
const emojiNames = {
  Netrunner: "hacker",
  Jokester: "kek",
  Minstrel: "megaphone",
};

const emojiIds = {
  Netrunner: "945687594711253062",
  Minstrel: "945687518551093258",
  Jokester: "945687422266654771",
};

/**
 *
 * @param {Client} client
 */
const claimRole = async (client) => {
  try {
    const channel = client.channels.cache.find(
      (channel) => channel.id === roleChannelId
    );
    const getEmoji = (emojiName) =>
      client.emojis.cache.find((emoji) => emoji.name === emojiName);

    let reactions = [];
    for (let key in emojiNames) {
      let emoji = getEmoji(emojiNames[key]);
      if (emoji) {
        reactions.push(emoji);
      }
    }

    const text = `**Do you want to play a part in the citadel and eventually add some coins in your wallet ?**\nWe have some quests for you. Choose your area of curiosity to get more details.\n\n\n${reactions[0]} **Netrunners** - Dev, bug finders\n_The kingsmen who will help fortify the citadel.._\n\n${reactions[1]} **Jokesters** - memes and design\n_Ones who are gifted with creativity and humour shall entertain the court by memes and design._\n\n${reactions[2]} **Minstrels** - educational content helpers\n_ The wise ones, authors and writers who can spread the great knowledge of 369._`;
    setFirstMessage(channel, text, reactions);
  } catch (error) {
    console.log(error);
    return;
  }

  client.on("messageReactionAdd", async (reaction, user) => {
    try {
      if (reaction.message.channel.id === roleChannelId) {
        if (reaction.partial) reaction = await reaction.fetch();
        if (!reaction.message.guild) return;
        if (user.partial) user = await user.fetch();
        if (!reaction.message.guild.members.cache.has(user.id)) return;
        const emojiKeys = Object.keys(emojiNames);
        const emojiFound = emojiKeys.find((key) => {
          return emojiNames[key] === reaction.emoji.name;
        });
        if (!emojiFound) return;
        const member = await reaction.message.guild.members.fetch(user);
        const roleId = !member.roles.cache.has(emojiIds[emojiFound])
          ? [emojiIds[emojiFound]]
          : [];
        if (roleId.length == 0) return;
        await member.roles.add(roleId);
      }
    } catch (error) {
      console.log(error);
    }
  });

  client.on("messageReactionRemove", async (reaction, user) => {
    try {
      if (reaction.message.channel.id === roleChannelId) {
        if (reaction.partial) reaction = await reaction.fetch();
        if (!reaction.message.guild) return;
        if (user.partial) user = await user.fetch();
        if (!reaction.message.guild.members.cache.has(user.id)) return;
        const emojiKeys = Object.keys(emojiNames);
        const emojiKey = emojiKeys.find(
          (key) => emojiNames[key] === reaction.emoji.name
        );
        if (!emojiKey) return;
        const member = await reaction.message.guild.members.fetch(user);
        const roles_to_remove = [emojiIds[emojiKey]];
        if (roles_to_remove.length < 1) return;
        await member.roles.remove(roles_to_remove);
      }
    } catch (error) {
      console.log(error);
    }
  });
};

export default claimRole;
