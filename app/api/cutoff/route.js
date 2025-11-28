import { NextResponse } from 'next/server'
//import { connectToDatabase } from '@/lib/mongodb'

// Dummy cutoff data for JEE Main
const jeeMainCutoffs = [
  {
    college: "VJTI",
    collegeName: "Veermata Jijabai Technological Institute",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 1245,
    cutoff2022: 1389,
    seats: 60,
    type: "Government",
  },
  {
    college: "VJTI",
    collegeName: "Veermata Jijabai Technological Institute",
    course: "IT",
    courseName: "Information Technology",
    category: "General",
    cutoff2023: 1456,
    cutoff2022: 1598,
    seats: 60,
    type: "Government",
  },
  {
    college: "TSEC",
    collegeName: "Thadomal Shahani Engineering College",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 3245,
    cutoff2022: 3456,
    seats: 60,
    type: "Private",
  },
  {
    college: "SPIT",
    collegeName: "Sardar Patel Institute of Technology",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 2156,
    cutoff2022: 2345,
    seats: 60,
    type: "Private",
  },
  {
    college: "DJSCE",
    collegeName: "Dwarkadas J. Sanghvi College of Engineering",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 2876,
    cutoff2022: 3123,
    seats: 60,
    type: "Private",
  }
]

// Dummy cutoff data for MHT-CET
const mhtCetCutoffs = [
  {
    college: "VJTI",
    collegeName: "Veermata Jijabai Technological Institute",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 99.85,
    cutoff2022: 99.78,
    seats: 60,
    type: "Government",
  },
  {
    college: "VJTI",
    collegeName: "Veermata Jijabai Technological Institute",
    course: "IT",
    courseName: "Information Technology",
    category: "General",
    cutoff2023: 99.72,
    cutoff2022: 99.65,
    seats: 60,
    type: "Government",
  },
  {
    college: "TSEC",
    collegeName: "Thadomal Shahani Engineering College",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 98.85,
    cutoff2022: 98.72,
    seats: 60,
    type: "Private",
  },
  {
    college: "SPIT",
    collegeName: "Sardar Patel Institute of Technology",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 99.25,
    cutoff2022: 99.18,
    seats: 60,
    type: "Private",
  },
  {
    college: "DJSCE",
    collegeName: "Dwarkadas J. Sanghvi College of Engineering",
    course: "CSE",
    courseName: "Computer Science Engineering",
    category: "General",
    cutoff2023: 98.95,
    cutoff2022: 98.82,
    seats: 60,
    type: "Private",
  }
]

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const examType = searchParams.get('examType') || 'jee-main'
    
    // For now, always return dummy data since database connection is not working
    const fallbackCutoffs = examType === 'mht-cet' ? mhtCetCutoffs : jeeMainCutoffs
    return NextResponse.json(fallbackCutoffs)
    
    /*
    // Fetch from MongoDB based on filters
    const { db } = await connectToDatabase()
    const cutoffs = await db.collection('cutoffs').find({ examType }).toArray()
    
    // If no data in DB, fallback to dummy data
    if (cutoffs.length === 0) {
      const fallbackCutoffs = examType === 'mht-cet' ? mhtCetCutoffs : jeeMainCutoffs
      return NextResponse.json(fallbackCutoffs)
    }
    
    return NextResponse.json(cutoffs)
    */
  } catch (error) {
    // Even if there's an error, return dummy data
    const { searchParams } = new URL(request.url)
    const examType = searchParams.get('examType') || 'jee-main'
    const fallbackCutoffs = examType === 'mht-cet' ? mhtCetCutoffs : jeeMainCutoffs
    return NextResponse.json(fallbackCutoffs)
  }
}