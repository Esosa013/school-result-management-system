import { MongoClient, Db, Collection, ObjectId } from 'mongodb';
import clientPromise from './index';
import { Result } from '@/types';

let client: MongoClient | undefined;
let db: Db | undefined;
let results: Collection<Result> | undefined;

async function init(): Promise<void> {
  if (db) return;
  try {
    client = await clientPromise;
    db = client.db('school_form');
    results = db.collection('results');
  } catch (error) {
    throw new Error('Failed to establish connection to database');
  }
}

export async function getResultById(id: string): Promise<Result | null> {
  if (!results) await init();

  if (!results) {
    throw new Error('Collection "results" is not initialized');
  }

  const result = await results.findOne({ _id: new ObjectId(id) });

  if (!result) return null;

  return { ...result, _id: result._id.toString() };
}

export async function getAllResults(): Promise<Result[]> {
  if (!results) await init();

  if (!results) {
    throw new Error('Database connection not initialized');
  }

  return results.find({}).toArray();
}

export async function getResultsByQuery(query: Record<string, any> = {}): Promise<{
  results?: Result[];
  error?: string;
}> {
  try {
    if (!results) await init();

    if (!results) {
      throw new Error('Collection "results" is not initialized');
    }

    const queryObject: Record<string, any> = {};

    for (const [key, value] of Object.entries(query)) {
      if (key === '_id' && value) {
        queryObject[key] = new ObjectId(value);
      } else if (value) {
        queryObject[key] = value;
      }
    }

    const result = await results.find(queryObject).toArray();

    return {
      results: result.map((res) => ({ ...res, _id: res._id.toString() })),
    };
  } catch (error) {
    return { error: 'Failed to fetch results' };
  }
}