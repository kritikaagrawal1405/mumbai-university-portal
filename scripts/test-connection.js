import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';
import { resolve } from 'path';
import { existsSync } from 'fs';

// Load environment variables from .env.local
const envPath = resolve('.env.local');
if (existsSync(envPath)) {
  dotenv.config({ path: envPath });
  console.log('Loaded environment variables from .env.local');
} else {
  console.log('⚠️  .env.local file not found');
}

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    
    // Check if MONGODB_URI is set
    if (!process.env.MONGODB_URI) {
      console.log('❌ MONGODB_URI not found in environment variables');
      console.log('Please create a .env.local file with your MongoDB connection string.');
      return;
    }
    
    // Check if the URI contains placeholder values
    if (process.env.MONGODB_URI.includes('<username>') || process.env.MONGODB_URI.includes('<password>')) {
      console.log('⚠️  MongoDB URI not configured properly in .env.local');
      console.log('Please update your .env.local file with a valid MongoDB connection string.');
      console.log('\nFor MongoDB Atlas, your URI should look like:');
      console.log('MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/college_admissions?retryWrites=true&w=majority');
      console.log('\nFor local MongoDB, your URI should look like:');
      console.log('MONGODB_URI=mongodb://localhost:27017/college_admissions');
      return;
    }
    
    console.log('Attempting to connect to MongoDB...');
    
    // Parse the URI to check if it's a MongoDB Atlas URI
    const isAtlas = process.env.MONGODB_URI.includes('mongodb.net');
    const isSrvUri = process.env.MONGODB_URI.startsWith('mongodb+srv://');
    
    // Configure options based on the type of MongoDB deployment
    const options = isAtlas ? {
      tls: true,
      tlsAllowInvalidCertificates: true,
      tlsAllowInvalidHostnames: true,
      serverSelectionTimeoutMS: 5000,
    } : {
      serverSelectionTimeoutMS: 5000,
    };
    
    // Try primary connection
    console.log('Trying primary connection method...');
    let client = new MongoClient(process.env.MONGODB_URI, options);
    
    try {
      await client.connect();
      console.log('✅ Connected successfully to MongoDB (primary method)');
    } catch (primaryError) {
      console.log('Primary connection failed, trying fallback method...');
      
      // Fallback options - different approach for SRV vs standard URI
      let fallbackOptions;
      if (isSrvUri) {
        // For SRV URIs, don't use directConnection
        fallbackOptions = {
          tls: false,
          tlsAllowInvalidCertificates: true,
          tlsAllowInvalidHostnames: true,
          serverSelectionTimeoutMS: 5000,
        };
      } else {
        // For standard URIs, we can use directConnection
        fallbackOptions = {
          tls: false,
          tlsAllowInvalidCertificates: true,
          tlsAllowInvalidHostnames: true,
          directConnection: true,
          serverSelectionTimeoutMS: 5000,
        };
      }
      
      try {
        client = new MongoClient(process.env.MONGODB_URI, fallbackOptions);
        await client.connect();
        console.log('✅ Connected successfully to MongoDB (fallback method)');
      } catch (fallbackError) {
        console.error('❌ Both connection methods failed');
        console.error('Primary error:', primaryError.message);
        console.error('Fallback error:', fallbackError.message);
        throw fallbackError;
      }
    }
    
    const db = client.db(process.env.MONGODB_DB || 'college_admissions');
    
    // Test a simple operation
    const collections = await db.listCollections().toArray();
    console.log('📚 Available collections:', collections.map(c => c.name));
    
    await client.close();
    console.log('✅ Connection test completed successfully!');
  } catch (error) {
    console.error('❌ MongoDB connection test failed:', error.message);
    console.log('\nTroubleshooting tips:');
    console.log('1. Check if your MongoDB URI is correct in .env.local');
    console.log('2. Ensure your IP is whitelisted if using MongoDB Atlas');
    console.log('3. Verify your username and password');
    console.log('4. Make sure MongoDB is running (for local installation)');
    console.log('5. Try connecting with MongoDB Compass to verify credentials');
    console.log('6. If using MongoDB Atlas, check your network access settings');
    console.log('7. Consider using a local MongoDB instance for development');
    
    // Log additional error details
    if (error.name) {
      console.log('\nError name:', error.name);
    }
    if (error.code) {
      console.log('Error code:', error.code);
    }
    if (error.stack) {
      console.log('\nFull error details:');
      console.log(error.stack);
    }
  }
}

testConnection();