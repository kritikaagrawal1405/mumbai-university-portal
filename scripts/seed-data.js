import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { connectToDatabase } from '../lib/mongodb.js';

// Sample colleges data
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
  }
];

// Sample courses data
const courses = [
  {
    _id: "cse",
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
    _id: "it",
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
    _id: "extc",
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
];

// Sample cutoff data
const cutoffs = [
  // JEE Main cutoffs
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
    examType: "jee-main"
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
    examType: "jee-main"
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
    examType: "jee-main"
  },
  // MHT-CET cutoffs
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
    examType: "mht-cet"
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
    examType: "mht-cet"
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
    examType: "mht-cet"
  }
];

async function seedDatabase() {
  try {
    console.log('Seeding database...');
    const { db } = await connectToDatabase();
    
    // Clear existing data
    await db.collection('colleges').deleteMany({});
    await db.collection('courses').deleteMany({});
    await db.collection('cutoffs').deleteMany({});
    
    // Insert colleges
    if (colleges.length > 0) {
      await db.collection('colleges').insertMany(colleges);
      console.log(`✅ Inserted ${colleges.length} colleges`);
    }
    
    // Insert courses
    if (courses.length > 0) {
      await db.collection('courses').insertMany(courses);
      console.log(`✅ Inserted ${courses.length} courses`);
    }
    
    // Insert cutoffs
    if (cutoffs.length > 0) {
      await db.collection('cutoffs').insertMany(cutoffs);
      console.log(`✅ Inserted ${cutoffs.length} cutoff records`);
    }
    
    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
  }
}

seedDatabase();