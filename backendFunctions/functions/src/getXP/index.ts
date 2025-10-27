import { db } from "../../init";

export const getXPByUser = async (id: string) => {
  try {
    const querySnapshot = await db.doc(`xp/${id}`).get();
    if (!querySnapshot.exists) {
      return 0;
    } else {
      return querySnapshot.data()?.xp;
    }
  } catch (error) {
    return 0;
  }
};
