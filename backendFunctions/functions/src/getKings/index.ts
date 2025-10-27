import { db } from "../../init";

const getTopThreeUsers = async () => {
  try {
    const querySnapshot = await db
      .collection("xp")
      .orderBy("xp", "desc")
      .limit(3)
      .get();
    if (querySnapshot.empty) {
      return [];
    } else {
      return [
        querySnapshot.docs.map((ref) => ref.id),
        querySnapshot.docs.map((ref) => ref.data().xp),
      ];
    }
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getKings = async function () {
  return await getTopThreeUsers();
};
