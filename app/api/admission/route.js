import { NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'

export async function POST(request) {
  try {
    const formData = await request.json()
    
    // Save to MongoDB
    const { db } = await connectToDatabase()
    const result = await db.collection('admissionApplications').insertOne({
      ...formData,
      createdAt: new Date(),
      status: 'pending'
    })
    
    // Return a success response
    return NextResponse.json({ 
      success: true, 
      message: 'Application submitted successfully! You will receive a confirmation email shortly.',
      applicationId: result.insertedId
    })
  } catch (error) {
    console.error('Admission application error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to submit application. Please try again.' 
    }, { status: 500 })
  }
}

export async function GET(request) {
  try {
    // Fetch from MongoDB
    const { db } = await connectToDatabase()
    const applications = await db.collection('admissionApplications').find({}).toArray()
    
    return NextResponse.json(applications)
  } catch (error) {
    console.error('Error fetching applications:', error)
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 })
  }
}