import { NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'

// Dummy data for fallback
let dummyQueries = []

export async function POST(request) {
  try {
    const formData = await request.json()
    console.log('Received help query:', formData)
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.category || !formData.subject || !formData.message) {
      console.log('Validation failed:', {
        name: !!formData.name,
        email: !!formData.email,
        category: !!formData.category,
        subject: !!formData.subject,
        message: !!formData.message
      })
      return NextResponse.json({ 
        success: false, 
        error: 'All required fields must be filled.' 
      }, { status: 400 })
    }
    
    try {
      console.log('Connecting to database...')
      // Try to save to MongoDB
      const { db } = await connectToDatabase()
      console.log('Connected to database, inserting query...')
      
      const result = await db.collection('helpQueries').insertOne({
        ...formData,
        createdAt: new Date(),
        status: 'pending'
      })
      
      console.log('Query inserted successfully:', result.insertedId)
    } catch (dbError) {
      console.error('Database error, using dummy storage:', dbError)
      // Fallback to in-memory storage
      dummyQueries.push({
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date(),
        status: 'pending'
      })
    }
    
    // Return a success response
    return NextResponse.json({ 
      success: true, 
      message: 'Your query has been submitted successfully! We will get back to you within 24 hours.'
    })
  } catch (error) {
    console.error('Help query error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to submit query. Please try again.' 
    }, { status: 500 })
  }
}

export async function GET(request) {
  try {
    console.log('Fetching help queries...')
    
    try {
      // Try to fetch from MongoDB
      const { db } = await connectToDatabase()
      console.log('Connected to database, fetching queries...')
      
      const queries = await db.collection('helpQueries').find({}).sort({ createdAt: -1 }).toArray()
      
      console.log('Fetched queries from DB:', queries.length)
      return NextResponse.json(queries)
    } catch (dbError) {
      console.error('Database error, using dummy data:', dbError)
      // Fallback to dummy data
      return NextResponse.json(dummyQueries)
    }
  } catch (error) {
    console.error('Error fetching help queries:', error)
    // Fallback to dummy data even if there's a general error
    return NextResponse.json(dummyQueries)
  }
}