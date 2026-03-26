import { MongoClient } from 'mongodb'

declare global {
  // This allows the property to exist on 'global'
  var _mongoClientPromise: Promise<MongoClient> | undefined
}
