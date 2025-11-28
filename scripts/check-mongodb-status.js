import { exec } from 'child_process';
import { createRequire } from 'module';

// For network checking
import { createConnection } from 'net';

console.log('Checking MongoDB service status...\n');

// Check if MongoDB service is running on Windows
exec('sc query MongoDB', (error, stdout, stderr) => {
  if (error) {
    console.log('MongoDB service not found or not installed.');
    console.log('Please install MongoDB Community Server first.');
    console.log('\nTo install MongoDB:');
    console.log('1. Download from: https://www.mongodb.com/try/download/community');
    console.log('2. Run the installer with default settings');
    return;
  }
  
  if (stdout.includes('RUNNING')) {
    console.log('✅ MongoDB service is running!');
    console.log('\nNow you can test the database connection with:');
    console.log('pnpm test-db');
  } else if (stdout.includes('STOPPED')) {
    console.log('⚠️ MongoDB service is installed but not running.');
    console.log('\nTo start MongoDB service:');
    console.log('1. Open Command Prompt as Administrator');
    console.log('2. Run: net start MongoDB');
  } else {
    console.log('MongoDB service status:');
    console.log(stdout);
  }
});

// Also check if we can connect to the default port
console.log('\nChecking if MongoDB is listening on port 27017...\n');

const client = createConnection({ port: 27017, host: '127.0.0.1' }, () => {
  console.log('✅ MongoDB is listening on port 27017!');
  console.log('You should now be able to connect to your local database.');
  client.end();
});

client.on('error', (err) => {
  console.log('❌ Cannot connect to MongoDB on port 27017');
  console.log('This could mean MongoDB is not running or not installed.');
  console.log('\nTroubleshooting steps:');
  console.log('1. Make sure MongoDB is installed');
  console.log('2. Start MongoDB service: net start MongoDB (as Administrator)');
  console.log('3. Check if any firewall is blocking port 27017');
  client.end();
});

client.setTimeout(3000);
client.on('timeout', () => {
  console.log('❌ Connection to MongoDB timed out');
  console.log('MongoDB might not be running or responding slowly.');
  client.end();
});