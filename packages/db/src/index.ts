import { MongoClient } from "mongodb";

export async function connect(uri: string) {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    return {
      db: client.db(),
      close: () => client.close(),
    };
  } catch (error) {
    await client.close();
    throw error;
  }
}
