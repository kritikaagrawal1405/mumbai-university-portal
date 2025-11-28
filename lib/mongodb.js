import { MongoClient } from 'mongodb'
import dotenv from 'dotenv'
import { resolve } from 'path'
import { existsSync } from 'fs'

// Load environment variables from .env.local
const envPath = resolve('.env.local')
if (existsSync(envPath)) {
  dotenv.config({ path: envPath })
}

const uri = process.env.MONGODB_URI
const isLocalUri = typeof process.env.MONGODB_URI === 'string' && process.env.MONGODB_URI.startsWith('mongodb://') && process.env.MONGODB_URI.includes('localhost')
const options = {
  // Connection options
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  // Only explicitly disable TLS when connecting to a local MongoDB instance.
  // Atlas (mongodb+srv) requires TLS, so don't force `tls: false` globally.
  ...(isLocalUri ? { tls: false } : {}),
}

let client
let clientPromise

if (!process.env.MONGODB_URI) {
  throw new Error('Please add your Mongo URI to .env.local')
}

// Simple sanity check: if the URI contains angle brackets it's likely still a placeholder
if (process.env.MONGODB_URI.includes('<') || process.env.MONGODB_URI.includes('>')) {
  console.warn('Warning: MONGODB_URI contains angle brackets (< >). Replace placeholders with your real credentials and URL-encode any special characters in the password.')
}

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the MongoClient instance
  // is not created multiple times
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  // In production mode, it's best to not use a global variable
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise

export async function connectToDatabase() {
  const client = await clientPromise
  const db = client.db(process.env.MONGODB_DB)
  return { client, db }
}