import { Message } from "discord.js";
import axios from "axios";
import { arbiscanApiKey, overseersRoleId } from "../config.js";

const networkConfig = {
  startBlock: 35566461,
  explorerURL: "https://api.arbiscan.io/",
  apiKey: arbiscanApiKey || "",
};

const contracts = {
  swapAddr: "0xD158bd9E8b6efd3ca76830B66715Aa2b7Bad2218",
  routerAddr: "0x8e72bf5A45F800E182362bDF906DFB13d5D5cb5d",
  gaugeAddr: "0x4A6ADF7969a9ceB46127A12a839722bF813eCdC7",
  bribeAddr: "0xb7EcaA0317Ad26a1AB00C22b057dC347ace0FB37",
  voteEscrowAddr: "0x50aACeD9396405D1410DCb8974a6c30B9757A4f7",
  voteDistAddr: "0x399e66E8d2b9C83351531BDCABB827f73e8BA25F",
  voteAddr: "0xE6CCdC80c4838B670c94DA07E8338589dEc5E628",
  mintAddr: "0x2513DB1B4dAc06CcB03931321292045fdBc573b0"
}

function contains(arr, key, val) {
  for (var i = 0; i < arr.length; i++) {
    if (arr[i][key] === val)return true;
  }
  return false;
}

async function searchAddr(address) {
  const { data } = await axios.get(
    `${networkConfig.explorerURL}/api?module=account&action=txlist&address=${address}&startblock=${networkConfig.startBlock}&sort=asc&apikey=${networkConfig.apiKey}`
  );
  if(!data || !data.result) return false
  for (var addr in contracts){
    if(contains(data.result, "to", contracts[addr].toLowerCase()))
      return(true)
  }
  return(false)
}
/**
 *
 * @param {Message} message
 * @param address
 */
export const isActiveUser = async (message, address) => {
  if (!message.member._roles.includes(overseersRoleId)) return;
  if(!address){
    message.reply("Please provide an address to check if it's active.")
    return
  }
  try {

    const addrFound = await searchAddr(address);
    if (addrFound)
      message.reply("✅ This address is active.")
    else
      message.reply(`❌ No transaction found.`);

  } catch (err) {
    console.log(err);
  }
};
