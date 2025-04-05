import { MongoClient, Db, Collection, ObjectId } from 'mongodb';
import clientPromise from './index';
import { Fee } from '@/types';

let client: MongoClient | undefined;
let db: Db | undefined;
let fees: Collection<Fee> | undefined;

async function init(): Promise<void> {
  if (db) return;
  try {
    client = await clientPromise;
    db = client.db('school_form');
    fees = db.collection('fees');
  } catch (error) {
    throw new Error('Failed to establish connection to database');
  }
}

export async function getAllFees(): Promise<Fee[]> {
  if (!fees) await init();

  if (!fees) {
    throw new Error('Database connection not initialized');
  }

  return fees.find({}).toArray();
}

export async function getFeesByQuery(query: Record<string, any> = {}): Promise<{
  fees?: Fee[];
  error?: string;
}> {
  try {
    if (!fees) await init();

    if (!fees) {
      throw new Error('Collection "fees" is not initialized');
    }

    const queryObject: Record<string, any> = {};

    for (const [key, value] of Object.entries(query)) {
      if (key === '_id' && value) {
        queryObject[key] = new ObjectId(value);
      } else if (value) {
        queryObject[key] = value;
      }
    }

    const result = await fees.find(queryObject).toArray();

    return {
      fees: result.map((fee) => ({ ...fee, _id: fee._id.toString() })),
    };
  } catch (error) {
    return { error: 'Failed to fetch fees' };
  }
}

export async function payFee(
  userId: string,
  feeId: string,
  price: number
): Promise<boolean> {
  await init();

  if (!client || !db) {
    throw new Error('Database connection not initialized');
  }

  const session = await client.startSession();
  const database = client.db('school_form');

  try {
    await session.withTransaction(async () => {
      const usersCollection = database.collection('users');

      const updateResult = await usersCollection.updateOne(
        { _id: new ObjectId(userId) },
        {
          $addToSet: { purchasedfees: new ObjectId(feeId) },
        }
      );

      if (updateResult.matchedCount === 0) {
        throw new Error('User not found');
      }

      const user = await usersCollection.findOne({ _id: new ObjectId(userId) });
      if (!user) {
        throw new Error('User not found');
      }
    });

    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('ObjectId')) {
      throw new Error('Invalid ID format');
    }
    throw error;
  } finally {
    await session.endSession();
  }
}
