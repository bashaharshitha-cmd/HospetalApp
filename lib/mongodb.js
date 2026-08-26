var _a;
import { MongoClient } from "mongodb";
if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI is not defined — database features will not work.");
}
const uri = process.env.MONGODB_URI || "";
const dbName = process.env.MONGODB_DB || "travel-unbounded";
const cached = (_a = global._mongo) !== null && _a !== void 0 ? _a : {
    client: null,
    db: null,
    promise: null,
};
if (!global._mongo) {
    global._mongo = cached;
}
export async function getDb() {
    if (!uri) {
        throw new Error("MONGODB_URI environment variable is not configured.");
    }
    if (cached.db) {
        return cached.db;
    }
    if (!cached.promise) {
        cached.promise = (async () => {
            const client = new MongoClient(uri);
            await client.connect();
            const db = client.db(dbName);
            cached.client = client;
            cached.db = db;
            return { client, db };
        })();
    }
    const { db } = await cached.promise;
    return db;
}
