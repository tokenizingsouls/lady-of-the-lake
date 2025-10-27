import { TextChannel, Message, Collection } from "discord.js";

/**
 *
 * @param {Message} message
 * @param {Array} reactions
 */
const addReaction = (message, reactions) => {
  if (reactions.length > 0) {
    message.react(reactions[0]);
  }
  reactions.shift();
  if (reactions.length > 0) {
    setTimeout(() => addReaction(message, reactions), 500);
  }
};

const initFirstMessage = async (channel, text, reactions, action) => {
  // const photo = new MessageAttachment('image.png', "image", "image");
  if (action) {
    await channel
      .send({ content: text, components: action })
      .then((message) => {
        addReaction(message, reactions);
      });
  } else {
    await channel.send(text).then((message) => {
      addReaction(message, reactions);
    });
  }
};

/**
 *
 * @param {Message} message
 * @param {Array} reactions
 */
const editFirstMessage = (message, text, reactions, action) => {
  if (action) message.edit({ content: text, components: action });
  else message.edit(text);

  if (reactions.size) {
    addReaction(reactions);
  }
  return;
};

/**
 *
 * @param {TextChannel} channel
 * @param {Array} reactions
 */

const setFirstMessage = (channel, text, reactions, action = null) => {
  channel.messages.fetch().then((messages) => {
    if (messages.size === 0) initFirstMessage(channel, text, reactions, action);
    else if (messages.size > 0)
      editFirstMessage(messages.first(-1)[0], text, reactions, action);
  });
};

export default setFirstMessage;
