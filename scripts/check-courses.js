import { connectToDatabase } from '../lib/mongodb.js'

async function checkCourses() {
  try {
    console.log('Checking courses in MongoDB...')
    
    const { db } = await connectToDatabase()
    const courses = await db.collection('courses').find({}).toArray()
    
    console.log(`Found ${courses.length} course(s):`)
    courses.forEach((course, index) => {
      console.log(`--- Course #${index + 1} ---`)
      console.log(`ID: ${course._id || course.id}`)
      console.log(`Name: ${course.name}`)
      console.log(`Duration: ${course.duration}`)
      console.log(`Seats: ${course.seats}`)
      console.log('-------------------')
    })
  } catch (error) {
    console.error('Error checking courses:', error)
  }
}

checkCourses()