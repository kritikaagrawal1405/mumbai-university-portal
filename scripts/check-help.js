import { connectToDatabase } from '../lib/mongodb.js'

async function checkHelpQueries() {
  try {
    console.log('Checking help queries in MongoDB...')
    
    const { db } = await connectToDatabase()
    const queries = await db.collection('helpQueries').find({}).toArray()
    
    console.log(`Found ${queries.length} help query/queries:`)
    queries.forEach((query, index) => {
      console.log(`--- Query #${index + 1} ---`)
      console.log(`Name: ${query.name}`)
      console.log(`Email: ${query.email}`)
      console.log(`Subject: ${query.subject}`)
      console.log(`Category: ${query.category}`)
      console.log(`Status: ${query.status}`)
      console.log(`Created: ${query.createdAt}`)
      console.log('-------------------')
    })
  } catch (error) {
    console.error('Error checking help queries:', error)
  }
}

checkHelpQueries()