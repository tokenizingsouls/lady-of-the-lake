import * as functions from "firebase-functions";
import { addXp } from "./addXP";
import { getKings } from "./getKings";
import { getXPByUser } from "./getXP";

// // Start writing Firebase Functions
// // https://firebase.google.com/docs/functions/typescript
//
export const increaseXP = functions.https.onRequest(
  async (request, response) => {
    try {
      const { id } = request.query;
      functions.logger.info(`Adding xp for user : ${id}`);
      await addXp(id as string);
      response.status(200).send();
    } catch (error) {
      response.status(500).send();
    }
  }
);

export const retrieveKings = functions.https.onRequest(
  async (request, response) => {
    try {
      response.status(200).send(await getKings());
    } catch (error) {
      response.status(500).send();
    }
  }
);

export const retrieveUserXP = functions.https.onRequest(
  async (request, response) => {
    try {
      console.log(request.query);
      functions.logger.info(request.query);
      const { id } = request.query;
      const xp = await getXPByUser(id as string);
      console.log(`Retrieve xp`, xp);
      functions.logger.info(`Retrieve xp`, xp);
      response.status(200).send(`${xp}`);
    } catch (error) {
      console.log(`Retrieve error`, error);
      functions.logger.info(`Retrieve xp`, error);
      response.status(500).send();
    }
  }
);
