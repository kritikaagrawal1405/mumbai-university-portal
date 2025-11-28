import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { connectToDatabase } from '../lib/mongodb.js';

async function checkApplications() {
  try {
    console.log('Checking admission applications in MongoDB...');
    const { db } = await connectToDatabase();
    
    // Fetch all admission applications
    const applications = await db.collection('admissionApplications').find({}).toArray();
    
    console.log(`Found ${applications.length} admission application(s):`);
    
    if (applications.length > 0) {
      applications.forEach((app, index) => {
        console.log(`\n--- Application #${index + 1} ---`);
        console.log(`ID: ${app._id}`);
        console.log(`Name: ${app.firstName} ${app.lastName}`);
        console.log(`Email: ${app.email}`);
        console.log(`Phone: ${app.phone}`);
        console.log(`Course: ${app.course}`);
        console.log(`Status: ${app.status}`);
        console.log(`Created: ${app.createdAt}`);
        // Log other fields if they exist
        Object.keys(app).forEach(key => {
          if (!['_id', 'firstName', 'lastName', 'email', 'phone', 'course', 'status', 'createdAt'].includes(key)) {
            console.log(`${key}: ${app[key]}`);
          }
        });
      });
    } else {
      console.log('No applications found in the database.');
    }
    
  } catch (error) {
    console.error('Error checking applications:', error.message);
  }
}

checkApplications();