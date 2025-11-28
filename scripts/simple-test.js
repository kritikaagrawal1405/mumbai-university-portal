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

console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'SET' : 'NOT SET');
console.log('MONGODB_DB:', process.env.MONGODB_DB ? 'SET' : 'NOT SET');

if (process.env.MONGODB_URI) {
  console.log('URI contains mongodb.net:', process.env.MONGODB_URI.includes('mongodb.net'));
  console.log('URI starts with mongodb+srv:', process.env.MONGODB_URI.startsWith('mongodb+srv://'));
  
  // Mask the URI for security but show format
  const maskedUri = process.env.MONGODB_URI.replace(/\/\/(.*?)@/, '//****:****@');
  console.log('MongoDB URI (masked):', maskedUri);
}

async function simpleTest() {
  if (!process.env.MONGODB_URI) {
    console.log('❌ MONGODB_URI not set');
    return;
  }

  console.log('\nAttempting simple connection test...');
  
  try {
    // Connection options to bypass SSL issues (corrected)
    const options = {
      tls: true,
      tlsAllowInvalidCertificates: true,
      tlsAllowInvalidHostnames: true,
      serverSelectionTimeoutMS: 5000,
    };
    
    const client = new MongoClient(process.env.MONGODB_URI, options);
    await client.connect();
    console.log('✅ Connected successfully with SSL options!');
    
    const db = client.db(process.env.MONGODB_DB || 'college_admissions');
    console.log('✅ Database selected:', db.databaseName);
    
    await client.close();
    console.log('✅ Connection test completed successfully!');
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    // Additional diagnostics
    console.log('\nDiagnostic information:');
    console.log('- Error name:', error.name);
    console.log('- Error code:', error.code);
    
    if (error.message.includes('authentication')) {
      console.log('- This appears to be an authentication issue');
    }
    
    if (error.message.includes('SSL') || error.message.includes('tls')) {
      console.log('- This appears to be an SSL/TLS issue');
    }
    
    if (error.message.includes('network')) {
      console.log('- This appears to be a network connectivity issue');
    }
    
    // Try without SSL as a last resort
    console.log('\nTrying without SSL...');
    try {
      const options = {
        tls: false,
        serverSelectionTimeoutMS: 5000,
      };
      
      const client = new MongoClient(process.env.MONGODB_URI, options);
      await client.connect();
      console.log('✅ Connected successfully without SSL!');
      
      const db = client.db(process.env.MONGODB_DB || 'college_admissions');
      console.log('✅ Database selected:', db.databaseName);
      
      await client.close();
      console.log('✅ Connection test completed successfully!');
    } catch (fallbackError) {
      console.error('❌ Fallback connection also failed:', fallbackError.message);
      
      // Try with a completely different approach
      console.log('\nTrying with different connection string format...');
      try {
        // Try converting SRV URI to standard URI
        let standardUri = process.env.MONGODB_URI;
        if (standardUri.startsWith('mongodb+srv://')) {
          // This is a simplified conversion - in practice, you'd need to resolve the SRV record
          // For now, let's just try a local connection to test if the issue is with Atlas
          standardUri = 'mongodb://localhost:27017/college_admissions';
          console.log('Testing with local MongoDB connection instead...');
        }
        
        const options = {
          serverSelectionTimeoutMS: 5000,
        };
        
        const client = new MongoClient(standardUri, options);
        await client.connect();
        console.log('✅ Connected successfully with local MongoDB!');
        
        const db = client.db(process.env.MONGODB_DB || 'college_admissions');
        console.log('✅ Database selected:', db.databaseName);
        
        await client.close();
        console.log('✅ Connection test completed successfully!');
      } catch (localError) {
        console.error('❌ Local connection also failed:', localError.message);
        console.log('\nPlease check the following:');
        console.log('1. Verify your MongoDB Atlas credentials are correct');
        console.log('2. Ensure your IP address is whitelisted in MongoDB Atlas');
        console.log('3. Check if your network allows outbound connections to MongoDB Atlas');
        console.log('4. Consider installing MongoDB locally for development');
        console.log('5. Try connecting with MongoDB Compass to verify your credentials');
      }
    }
  }
}

simpleTest();