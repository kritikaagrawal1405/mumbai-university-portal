import { spawn } from 'child_process';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('Starting both servers...');

// Start the main Next.js application
const nextApp = spawn('npm', ['run', 'dev'], {
  cwd: join(__dirname, '..'),
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PORT: '3008' } // Use port 3008
});

// Start the chatbot backend with a different port
const chatbotBackend = spawn('npm', ['run', 'dev'], {
  cwd: join(__dirname, '..', 'mpr_chatbot'),
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PORT: '5005' } // Use port 5005
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\nShutting down servers...');
  nextApp.kill();
  chatbotBackend.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nShutting down servers...');
  nextApp.kill();
  chatbotBackend.kill();
  process.exit(0);
});

// Handle errors
nextApp.on('error', (error) => {
  console.error('Error starting Next.js app:', error);
});

chatbotBackend.on('error', (error) => {
  console.error('Error starting chatbot backend:', error);
});

console.log('Both servers are starting...');
console.log('Next.js app will be available at http://localhost:3008');
console.log('Chatbot backend will be available at http://localhost:5005');