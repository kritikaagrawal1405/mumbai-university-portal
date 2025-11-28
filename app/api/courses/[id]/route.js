import { NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'

export async function GET(request, { params }) {
  try {
    const { id } = params
    
    // First try to fetch from MongoDB
    const { db } = await connectToDatabase()
    const dbCourse = await db.collection('courses').findOne({ _id: id })
    
    // If found in database, return it with proper field mapping
    if (dbCourse) {
      const mappedCourse = {
        id: dbCourse._id,
        name: dbCourse.name,
        shortName: dbCourse.shortName,
        duration: dbCourse.duration,
        seats: dbCourse.seats,
        description: dbCourse.description,
        eligibility: dbCourse.eligibility,
        icon: dbCourse.icon,
        color: dbCourse.color,
        overview: dbCourse.overview,
        curriculum: dbCourse.curriculum,
        careerOpportunities: dbCourse.careerOpportunities,
        vision: dbCourse.vision,
        mission: dbCourse.mission
      }
      return NextResponse.json(mappedCourse)
    }
    
    // Fallback to dummy data if not found in DB
    const courses = [
      {
        id: "cse",
        name: "Computer Science Engineering",
        shortName: "CSE",
        duration: "4 Years",
        seats: 120,
        description: "Comprehensive program covering software development, algorithms, data structures, and emerging technologies.",
        eligibility: "JEE Main qualified with Physics, Chemistry, Mathematics in 12th",
        icon: "💻",
        color: "bg-blue-500",
        overview: "Computer Science Engineering is a comprehensive program that combines theoretical foundations with practical applications in computing. Students learn programming languages, data structures, algorithms, software engineering, database systems, computer networks, artificial intelligence, and machine learning.",
        curriculum: [
          "Programming Fundamentals (C, C++, Java, Python)",
          "Data Structures and Algorithms",
          "Database Management Systems",
          "Computer Networks and Security",
          "Software Engineering and Project Management",
          "Artificial Intelligence and Machine Learning",
          "Web Development and Mobile App Development",
          "Cloud Computing and DevOps",
        ],
        careerOpportunities: [
          "Software Developer/Engineer",
          "Data Scientist/Analyst",
          "Cybersecurity Specialist",
          "AI/ML Engineer",
          "Full Stack Developer",
          "Cloud Architect",
          "Product Manager",
          "Research Scientist",
        ],
        vision: "To be a leading department in computer science education, producing innovative engineers who can solve complex technological challenges and contribute to the digital transformation of society.",
        mission: [
          "Provide comprehensive education in computer science fundamentals and emerging technologies",
          "Foster innovation and research in areas of artificial intelligence, machine learning, and software engineering",
          "Develop industry-ready professionals with strong technical and soft skills",
          "Promote ethical practices and social responsibility in technology development",
          "Establish strong industry partnerships for practical learning and placement opportunities",
        ]
      },
      {
        id: "it",
        name: "Information Technology",
        shortName: "IT",
        duration: "4 Years",
        seats: 60,
        description: "Focus on information systems, database management, networking, and software engineering.",
        eligibility: "JEE Main qualified with Physics, Chemistry, Mathematics in 12th",
        icon: "🌐",
        color: "bg-green-500",
        overview: "Information Technology focuses on the practical application of computing technologies in business and organizational contexts. The program emphasizes information systems, database management, networking, web technologies, and IT project management.",
        curriculum: [
          "Information Systems and Analysis",
          "Database Design and Management",
          "Network Administration and Security",
          "Web Technologies and E-commerce",
          "IT Project Management",
          "Enterprise Resource Planning (ERP)",
          "Mobile Computing and Applications",
          "Digital Marketing and Analytics",
        ],
        careerOpportunities: [
          "IT Consultant",
          "Systems Administrator",
          "Database Administrator",
          "Web Developer",
          "IT Project Manager",
          "Business Analyst",
          "Network Engineer",
          "Digital Marketing Specialist",
        ],
        vision: "To excel as a premier IT department that bridges technology and business, creating professionals who can leverage information technology for organizational success and societal benefit.",
        mission: [
          "Deliver quality education in information technology with focus on practical applications",
          "Develop expertise in emerging IT domains like cloud computing, IoT, and digital transformation",
          "Build strong analytical and problem-solving skills for complex business challenges",
          "Foster entrepreneurship and innovation in IT solutions",
          "Maintain industry relevance through continuous curriculum updates and industry collaboration",
        ]
      },
      {
        id: "extc",
        name: "Electronics & Telecommunication",
        shortName: "EXTC",
        duration: "4 Years",
        seats: 60,
        description: "Study of electronic devices, communication systems, signal processing, and wireless technologies.",
        eligibility: "JEE Main qualified with Physics, Chemistry, Mathematics in 12th",
        icon: "📡",
        color: "bg-purple-500",
        overview: "Electronics & Telecommunication Engineering deals with electronic devices, circuits, communication equipment, and systems. Students learn about analog and digital electronics, signal processing, wireless communication, and embedded systems.",
        curriculum: [
          "Analog and Digital Electronics",
          "Signal Processing and Communication",
          "Microprocessors and Embedded Systems",
          "Wireless Communication Technologies",
          "VLSI Design and Testing",
          "Optical Communication",
          "Satellite Communication",
          "IoT and Sensor Networks",
        ],
        careerOpportunities: [
          "Electronics Engineer",
          "Telecommunications Engineer",
          "Embedded Systems Developer",
          "VLSI Design Engineer",
          "RF Engineer",
          "Signal Processing Engineer",
          "IoT Developer",
          "Research and Development Engineer",
        ],
        vision: "To be recognized as a center of excellence in electronics and telecommunication engineering, fostering innovation in communication technologies and electronic systems.",
        mission: [
          "Provide comprehensive education in electronics and communication fundamentals",
          "Promote research and development in emerging communication technologies",
          "Develop skilled professionals for the electronics and telecom industry",
          "Foster innovation in IoT, embedded systems, and wireless technologies",
          "Build strong industry partnerships for practical exposure and career opportunities",
        ]
      }
    ]
    
    const dummyCourse = courses.find(c => c.id === id)
    if (!dummyCourse) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 })
    }
    return NextResponse.json(dummyCourse)
  } catch (error) {
    console.error('Error fetching course:', error)
    // Fallback to dummy data if DB connection fails
    const courses = [
      {
        id: "cse",
        name: "Computer Science Engineering",
        shortName: "CSE",
        duration: "4 Years",
        seats: 120,
        description: "Comprehensive program covering software development, algorithms, data structures, and emerging technologies.",
        eligibility: "JEE Main qualified with Physics, Chemistry, Mathematics in 12th",
        icon: "💻",
        color: "bg-blue-500",
        overview: "Computer Science Engineering is a comprehensive program that combines theoretical foundations with practical applications in computing. Students learn programming languages, data structures, algorithms, software engineering, database systems, computer networks, artificial intelligence, and machine learning.",
        curriculum: [
          "Programming Fundamentals (C, C++, Java, Python)",
          "Data Structures and Algorithms",
          "Database Management Systems",
          "Computer Networks and Security",
          "Software Engineering and Project Management",
          "Artificial Intelligence and Machine Learning",
          "Web Development and Mobile App Development",
          "Cloud Computing and DevOps",
        ],
        careerOpportunities: [
          "Software Developer/Engineer",
          "Data Scientist/Analyst",
          "Cybersecurity Specialist",
          "AI/ML Engineer",
          "Full Stack Developer",
          "Cloud Architect",
          "Product Manager",
          "Research Scientist",
        ],
        vision: "To be a leading department in computer science education, producing innovative engineers who can solve complex technological challenges and contribute to the digital transformation of society.",
        mission: [
          "Provide comprehensive education in computer science fundamentals and emerging technologies",
          "Foster innovation and research in areas of artificial intelligence, machine learning, and software engineering",
          "Develop industry-ready professionals with strong technical and soft skills",
          "Promote ethical practices and social responsibility in technology development",
          "Establish strong industry partnerships for practical learning and placement opportunities",
        ]
      },
      {
        id: "it",
        name: "Information Technology",
        shortName: "IT",
        duration: "4 Years",
        seats: 60,
        description: "Focus on information systems, database management, networking, and software engineering.",
        eligibility: "JEE Main qualified with Physics, Chemistry, Mathematics in 12th",
        icon: "🌐",
        color: "bg-green-500",
        overview: "Information Technology focuses on the practical application of computing technologies in business and organizational contexts. The program emphasizes information systems, database management, networking, web technologies, and IT project management.",
        curriculum: [
          "Information Systems and Analysis",
          "Database Design and Management",
          "Network Administration and Security",
          "Web Technologies and E-commerce",
          "IT Project Management",
          "Enterprise Resource Planning (ERP)",
          "Mobile Computing and Applications",
          "Digital Marketing and Analytics",
        ],
        careerOpportunities: [
          "IT Consultant",
          "Systems Administrator",
          "Database Administrator",
          "Web Developer",
          "IT Project Manager",
          "Business Analyst",
          "Network Engineer",
          "Digital Marketing Specialist",
        ],
        vision: "To excel as a premier IT department that bridges technology and business, creating professionals who can leverage information technology for organizational success and societal benefit.",
        mission: [
          "Deliver quality education in information technology with focus on practical applications",
          "Develop expertise in emerging IT domains like cloud computing, IoT, and digital transformation",
          "Build strong analytical and problem-solving skills for complex business challenges",
          "Foster entrepreneurship and innovation in IT solutions",
          "Maintain industry relevance through continuous curriculum updates and industry collaboration",
        ]
      },
      {
        id: "extc",
        name: "Electronics & Telecommunication",
        shortName: "EXTC",
        duration: "4 Years",
        seats: 60,
        description: "Study of electronic devices, communication systems, signal processing, and wireless technologies.",
        eligibility: "JEE Main qualified with Physics, Chemistry, Mathematics in 12th",
        icon: "📡",
        color: "bg-purple-500",
        overview: "Electronics & Telecommunication Engineering deals with electronic devices, circuits, communication equipment, and systems. Students learn about analog and digital electronics, signal processing, wireless communication, and embedded systems.",
        curriculum: [
          "Analog and Digital Electronics",
          "Signal Processing and Communication",
          "Microprocessors and Embedded Systems",
          "Wireless Communication Technologies",
          "VLSI Design and Testing",
          "Optical Communication",
          "Satellite Communication",
          "IoT and Sensor Networks",
        ],
        careerOpportunities: [
          "Electronics Engineer",
          "Telecommunications Engineer",
          "Embedded Systems Developer",
          "VLSI Design Engineer",
          "RF Engineer",
          "Signal Processing Engineer",
          "IoT Developer",
          "Research and Development Engineer",
        ],
        vision: "To be recognized as a center of excellence in electronics and telecommunication engineering, fostering innovation in communication technologies and electronic systems.",
        mission: [
          "Provide comprehensive education in electronics and communication fundamentals",
          "Promote research and development in emerging communication technologies",
          "Develop skilled professionals for the electronics and telecom industry",
          "Foster innovation in IoT, embedded systems, and wireless technologies",
          "Build strong industry partnerships for practical exposure and career opportunities",
        ]
      }
    ]
    
    const dummyCourse = courses.find(c => c.id === params.id)
    if (!dummyCourse) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 })
    }
    return NextResponse.json(dummyCourse)
  }
}