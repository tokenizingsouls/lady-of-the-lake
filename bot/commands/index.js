import { verifyCommand, verifyCommandImpl } from "./verifyHGC/index.js";

export const functions = [verifyCommand];

export const functionImpls = {
  [functions[0].name]: verifyCommandImpl,
};
