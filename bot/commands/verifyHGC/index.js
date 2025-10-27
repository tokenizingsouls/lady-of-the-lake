import { SlashCommandBuilder } from "@discordjs/builders";
import { verificationChannelId } from "../../config.js";
import fetch from "node-fetch";
import { Interaction } from "discord.js";

export const verifyCommand = new SlashCommandBuilder()
  .setName("verifyholygrail")
  .setDescription(
    "Grants the user a special role if they participated in the search for the Holy Grail"
  );

export const getPrizeData = async (id, interaction) => {
  const userData = await fetch(
    `${process.env.HOLYGRAIL_BACKEND_URL}/prize/findById?id=${id}`
  );
  if (userData.status === 200) {
    return true;
  } else if (userData.status === 400) {
    await interaction.member.send(
      "The search for the Holy grail has not been concluded yet, Insurgent."
    );
  } else {
    await interaction.member.send(
      "You have not participated in the search for the Holy Grail, stick around so you do not miss out on future events."
    );
  }
  return undefined;
};

/**
 *
 * @param {Interaction} interaction
 */
export const verifyCommandImpl = async (interaction) => {
  try {
    if (
      interaction.member.roles.cache.has(
        process.env.HOLY_GRAIL_VERIFIED_ROLE_ID
      )
    ) {
      return interaction.reply({
        content: `You have already been verified and assigned the role of : ${process.env.HGC_ROLE_NAME}.`,
        ephemeral: true,
      });
    }
    interaction.reply({
      content: "Verification in progress, check your DMs for updates",
      ephemeral: true,
    });
    const { user } = interaction;
    const { id } = user;
    const prizeData = await getPrizeData(id, interaction);
    if (!prizeData) {
      return;
    } else {
      let role = interaction.guild.roles.cache.find(
        (r) => r.id == process.env.HOLY_GRAIL_VERIFIED_ROLE_ID
      );
      if (role) {
        try {
          await interaction.member.roles.add(role);

          await interaction.member.send(
            `As a reward for your courageous efforts in the search for the holy grail, 369 machina assigns you the role of ${process.env.HGC_ROLE_NAME}.`
          );
        } catch (error) {
          await interaction.member.send(
            "An error occurred while assigning a role. Please reach out to the moderators for further assistance."
          );
        }
      } else {
        await interaction.member.send(
          `The ${process.env.HGC_ROLE_NAME} role does not exist. Please contact the moderators to get this issue fixed.`
        );
      }
    }
  } catch (error) {
    await interaction.member.send(
      "An error occurred while verifying you, please try again in 2 minutes!"
    );
  }
};
