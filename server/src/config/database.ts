import mongoose from 'mongoose';

let pendingConnection: Promise<void> | null = null;

export async function connectToDatabase(uri: string): Promise<void> {
  await mongoose.connect(uri);
}

/**
 * Reuses an existing Mongoose connection across warm serverless invocations
 * and coalesces concurrent cold-start connection attempts.
 */
export async function ensureDatabaseConnected(uri: string): Promise<void> {
  if (mongoose.connection.readyState === 1) return;

  if (!pendingConnection) {
    pendingConnection = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
      })
      .then(() => undefined)
      .finally(() => {
        pendingConnection = null;
      });
  }

  await pendingConnection;
}

export async function disconnectFromDatabase(): Promise<void> {
  await mongoose.disconnect();
}
