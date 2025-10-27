import path from "path";
import dotenv from "dotenv";
const __dirname = path.resolve();
dotenv.config({
  path: path.resolve(__dirname, ".env"),
});

export const token = process.env.TOKEN;
export const clientID = process.env.CLIENT_ID;

export const priceToken = process.env.PRICE_TOKEN;
export const priceClientID = process.env.PRICE_CLIENT_ID;

export const mcapToken = process.env.MCAP_TOKEN;
export const circlSupplyToken = process.env.CIRC_TOKEN;
export const mcapClientID = process.env.MCAP_CLIENT_ID;

export const guildId = process.env.GUILD_ID;

export const arbiscanApiKey = process.env.ARBISCAN_API_KEY;
export const lfgChannelId = process.env.LFG_CHANNEL_ID;
export const roleChannelId = process.env.ROLE_CHANNEL_ID;

export const openaiApiKey = process.env.OPENAI_API_KEY;

export const overseersRoleId = process.env.OVERSEERS_ROLE_ID;

export const verificationChannelId = process.env.VERIFICATION_CHANNEL_ID;
export const resChannelId = process.env.RES_CHANNEL_ID;
export const startChannelId = process.env.START_CHANNEL_ID;
export const commandsChannelId = process.env.COMMANDS_CHANNEL_ID;
export const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;
export const memberCountChannelId = process.env.MEMBER_COUNT_CHANNEL_ID;
export const onlineCountChannelId = process.env.ONLINE_COUNT_CHANNEL_ID;
