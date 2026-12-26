import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

// Reuse the MongoDB client across hot reloads in development.
declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
}

// During build/typecheck there may be no DB URI; runtime auth routes will fail clearly if missing.
export const mongoClient = uri
  ? (global._mongoClient ?? new MongoClient(uri))
  : undefined;

if (uri && process.env.NODE_ENV !== "production") {
  global._mongoClient = mongoClient;
}

// BetterAuth MongoDB adapter expects a Db. We also pass the client to enable transactions
// when connected to a replica set / Atlas cluster.
export const mongoDb = mongoClient?.db(dbName || undefined);

// Multi-document transactions require a replica set / sharded cluster (Atlas or
// local `rs.initiate()`). Standalone local MongoDB rejects them with code 20.
// The BetterAuth MongoDB adapter only uses transactions when given a client,
// so keep transactions on for Atlas/replica-set URIs and off for standalone ones.
export const supportsTransactions = Boolean(
  uri && (uri.startsWith("mongodb+srv://") || /[?&]replicaSet=/i.test(uri))
);
