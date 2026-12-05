import { MongoClient, type Db } from "mongodb";

const DB_NAME = "bigbitedb";

/**
 * Cache the MongoClient and any in-flight connect on `globalThis` so that the
 * same client survives Next.js module reloads / serverless instance reuse.
 *
 * This matters because the MongoDB driver will "poison" a client when its
 * first connection attempt fails: `client.connect()` closes the topology but
 * leaves `client.topology` pointing at the closed one. The driver only
 * auto-reconnects when `topology` is null, so without an explicit reconnect
 * attempt every later operation fails with `MongoTopologyClosedError`.
 *
 * Calling `client.connect()` again is safe and idempotent: it returns
 * immediately when already connected, and otherwise rebuilds the topology on
 * the same client instance (so the adapter's `db` reference stays valid).
 */
const globalForMongo = globalThis as typeof globalThis & {
  __bigbiteMongoClient?: MongoClient;
  __bigbiteMongoConnectPromise?: Promise<MongoClient> | null;
};

export function getMongoClient(): MongoClient {
  if (!globalForMongo.__bigbiteMongoClient) {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("Missing MONGODB_URI environment variable.");
    }

    globalForMongo.__bigbiteMongoClient = new MongoClient(uri);
  }

  return globalForMongo.__bigbiteMongoClient;
}

export function getMongoDb(): Db {
  return getMongoClient().db(DB_NAME);
}

/**
 * Ensure the shared client is connected before an auth/database operation.
 *
 * Concurrent calls share a single connect attempt; the in-flight promise is
 * cleared once it settles so that a failed attempt is retried by the next
 * request instead of staying cached forever.
 */
export async function ensureMongoConnection(): Promise<MongoClient> {
  const client = getMongoClient();

  if (!globalForMongo.__bigbiteMongoConnectPromise) {
    globalForMongo.__bigbiteMongoConnectPromise = client
      .connect()
      .finally(() => {
        globalForMongo.__bigbiteMongoConnectPromise = null;
      });
  }

  return globalForMongo.__bigbiteMongoConnectPromise;
}
