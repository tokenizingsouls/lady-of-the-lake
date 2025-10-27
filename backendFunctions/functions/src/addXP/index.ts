import { db } from "../../init";

export const addXp = async (id: string) => {
  try {
    const doc = await db.doc(`xp/${id}`).get();
    if (!doc.exists) {
      await db.collection("xp").doc(id).set({ xp: 10 }, { merge: true });
      return;
    } else {
      const lastUpdated = doc.updateTime?.toMillis();
      const xp = doc?.data()?.xp;

      //can only update xp every hour
      if (lastUpdated && lastUpdated + 3600 * 1000 <= Date.now()) {
        await db
          .collection("xp")
          .doc(id)
          .set({ xp: xp + 10 }, { merge: true });
      }
    }
  } catch (error) {
    console.log(error);
  }
};
