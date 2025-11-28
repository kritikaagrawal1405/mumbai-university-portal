import { NextResponse } from 'next/server'
//import { connectToDatabase } from '@/lib/mongodb'

// Dummy data - in a real application, this would come from a database
const colleges = [
  {
    _id: "vjti",
    name: "Veermata Jijabai Technological Institute",
    shortName: "VJTI",
    location: "Matunga, Mumbai",
    type: "Government",
    established: 1887,
    rating: 4.8,
    courses: ["CSE", "IT", "EXTC", "MECH", "ELEC", "CIVIL", "CHEM", "PRINT"],
    totalSeats: 480,
    placementRate: 98,
    averagePackage: "12.5 LPA",
    highestPackage: "45 LPA",
    image: "/vjti-college-mumbai.jpg",
    description: "Premier engineering institute with excellent placement record and industry connections.",
  },
  {
    _id: "tsec",
    name: "Thadomal Shahani Engineering College",
    shortName: "TSEC",
    location: "Bandra, Mumbai",
    type: "Private",
    established: 1983,
    rating: 4.6,
    courses: ["CSE", "IT", "EXTC", "MECH", "ELEC"],
    totalSeats: 300,
    placementRate: 95,
    averagePackage: "10.2 LPA",
    highestPackage: "38 LPA",
    image: "/tsec-engineering-college-bandra-mumbai.jpg",
    description: "Well-established private engineering college with strong industry partnerships.",
  },
  {
    _id: "djsce",
    name: "Dwarkadas J. Sanghvi College of Engineering",
    shortName: "DJSCE",
    location: "Vile Parle, Mumbai",
    type: "Private",
    established: 1994,
    rating: 4.7,
    courses: ["CSE", "IT", "EXTC", "MECH", "ELEC", "CHEM"],
    totalSeats: 360,
    placementRate: 96,
    averagePackage: "11.8 LPA",
    highestPackage: "42 LPA",
    image: "/dj-sanghvi-college-mumbai.jpg",
    description: "Leading private engineering college known for innovation and research excellence.",
  },
  {
    _id: "spit",
    name: "Sardar Patel Institute of Technology",
    shortName: "SPIT",
    location: "Andheri, Mumbai",
    type: "Private",
    established: 1983,
    rating: 4.5,
    courses: ["CSE", "IT", "EXTC", "MECH", "ELEC", "CIVIL"],
    totalSeats: 360,
    placementRate: 94,
    averagePackage: "9.8 LPA",
    highestPackage: "35 LPA",
    image: "/spit-college-mumbai.jpg",
    description: "Reputed private engineering college with strong academic programs and placements.",
  },
  {
    _id: "kjsce",
    name: "K. J. Somaiya College of Engineering",
    shortName: "KJSCE",
    location: "Vidyanagar, Mumbai",
    type: "Private",
    established: 1983,
    rating: 4.4,
    courses: ["CSE", "IT", "EXTC", "MECH", "ELEC", "CHEM"],
    totalSeats: 300,
    placementRate: 92,
    averagePackage: "8.9 LPA",
    highestPackage: "32 LPA",
    image: "/kj-somaiya-college-mumbai.jpg",
    description: "Well-known private engineering college with experienced faculty and good infrastructure.",
  }
]

export async function GET(request) {
  try {
    // For now, always return dummy data since database connection is not working
    return NextResponse.json(colleges)
    
    /*
    // Fetch from MongoDB
    const { db } = await connectToDatabase()
    const colleges = await db.collection('colleges').find({}).toArray()
    
    return NextResponse.json(colleges)
    */
  } catch (error) {
    // Even if there's an error, return dummy data
    return NextResponse.json(colleges)
  }
}

export async function GET_BY_ID(request, { params }) {
  try {
    const { collegeId } = params
    
    // For now, find from dummy data since database connection is not working
    const college = colleges.find(c => c._id === collegeId)
    
    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 })
    }
    
    return NextResponse.json(college)
    
    /*
    // Fetch from MongoDB
    const { db } = await connectToDatabase()
    const college = await db.collection('colleges').findOne({ _id: collegeId })
    
    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 })
    }
    
    return NextResponse.json(college)
    */
  } catch (error) {
    // Even if there's an error, try to find from dummy data
    const { collegeId } = params
    const college = colleges.find(c => c._id === collegeId)
    
    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 })
    }
    
    return NextResponse.json(college)
  }
}