console.log('=== MongoDB Local Setup Instructions ===\n');

console.log('1. Download MongoDB Community Server:');
console.log('   Visit: https://www.mongodb.com/try/download/community');
console.log('   Select version 6.0 or later, Windows x64, MSI package\n');

console.log('2. Install MongoDB:');
console.log('   Run the downloaded MSI file');
console.log('   Choose "Complete" setup type');
console.log('   Select "Run service as Network Service user"');
console.log('   Choose default data directory or customize as needed\n');

console.log('3. Start MongoDB Service:');
console.log('   Open Command Prompt as Administrator');
console.log('   Run: net start MongoDB\n');

console.log('4. Verify Installation:');
console.log('   Open new Command Prompt (not as admin)');
console.log('   Run: mongo --version\n');

console.log('5. Test Connection:');
console.log('   Run: mongo');
console.log('   You should see "MongoDB shell version" and ">" prompt\n');

console.log('6. After MongoDB is running, test the connection again:');
console.log('   Run: pnpm test-db\n');

console.log('=== Alternative: Use MongoDB Docker Container ===\n');

console.log('If you prefer using Docker:');
console.log('1. Install Docker Desktop for Windows');
console.log('2. Run: docker run --name mongodb -p 27017:27017 -d mongo:latest');
console.log('3. Test connection with: pnpm test-db\n');

console.log('=== Need Help? ===\n');
console.log('If you continue having issues, please share:');
console.log('- Your Windows version');
console.log('- Whether you have MongoDB installed');
console.log('- Any error messages during MongoDB installation');