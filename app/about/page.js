import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function AboutPage() {
  const achievements = [
    {
      year: "1857",
      title: "Foundation",
      description: "Established as one of the first three universities in India",
    },
    {
      year: "1887",
      title: "VJTI Founded",
      description: "Veermata Jijabai Technological Institute established as premier engineering college",
    },
    {
      year: "1950",
      title: "Post-Independence Growth",
      description: "Rapid expansion of affiliated colleges and academic programs",
    },
    {
      year: "1990s",
      title: "Technology Integration",
      description: "Introduction of computer science and information technology programs",
    },
    {
      year: "2000s",
      title: "Research Excellence",
      description: "Establishment of research centers and innovation hubs",
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Complete digitization of admission processes and online learning platforms",
    },
  ]

  const leadership = [
    {
      name: "Dr. Suhas Pednekar",
      position: "Vice-Chancellor",
      image: "/university-vice-chancellor-portrait.jpg",
      description:
        "Leading the university with over 25 years of academic and administrative experience in higher education.",
      qualifications: "Ph.D. in Engineering, M.Tech, B.Tech",
    },
    {
      name: "Prof. Ravindra Gaikwad",
      position: "Pro Vice-Chancellor",
      image: "/university-pro-vice-chancellor-portrait.jpg",
      description: "Overseeing academic affairs and research initiatives with expertise in engineering education.",
      qualifications: "Ph.D. in Mechanical Engineering, M.E., B.E.",
    },
    {
      name: "Dr. Madhuri Joshi",
      position: "Registrar",
      image: "/university-registrar-portrait.jpg",
      description: "Managing university administration and student affairs with focus on academic excellence.",
      qualifications: "Ph.D. in Computer Science, M.C.A., B.Sc.",
    },
    {
      name: "Prof. Amit Sharma",
      position: "Dean of Engineering",
      image: "/university-dean-engineering-portrait.jpg",
      description: "Leading engineering education initiatives and industry partnerships across all departments.",
      qualifications: "Ph.D. in Electronics Engineering, M.Tech, B.Tech",
    },
  ]

  const values = [
    {
      title: "Academic Excellence",
      description: "Commitment to highest standards of education and research",
      icon: "🎓",
    },
    {
      title: "Innovation",
      description: "Fostering creativity and technological advancement",
      icon: "💡",
    },
    {
      title: "Integrity",
      description: "Upholding ethical values and transparent practices",
      icon: "🤝",
    },
    {
      title: "Inclusivity",
      description: "Providing equal opportunities for all students",
      icon: "🌍",
    },
    {
      title: "Industry Partnership",
      description: "Strong collaboration with leading companies and organizations",
      icon: "🏢",
    },
    {
      title: "Social Responsibility",
      description: "Contributing to society through education and research",
      icon: "❤️",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-university-blue to-university-dark-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Mumbai University</h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Discover our rich heritage, academic excellence, and commitment to shaping the future of education in India.
            Learn about our journey from 1857 to becoming one of the premier universities in the country.
          </p>
        </div>
      </section>

      {/* University Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-university-navy mb-6">Our Legacy</h2>
              <p className="text-lg text-dark mb-6 leading-relaxed">
                The University of Mumbai, established in 1857, stands as one of India's oldest and most prestigious
                institutions of higher learning. Originally known as the University of Bombay, it has been at the
                forefront of educational innovation and academic excellence for over 165 years.
              </p>
              <p className="text-lg text-dark mb-6 leading-relaxed">
                Today, we serve over 100,000 students across 50+ affiliated colleges, offering a comprehensive range of
                undergraduate, postgraduate, and doctoral programs. Our commitment to quality education, research
                excellence, and industry partnerships has made us a preferred destination for students from across India
                and abroad.
              </p>
              <p className="text-lg text-dark mb-8 leading-relaxed">
                With a strong emphasis on engineering and technology education, we have produced thousands of engineers,
                scientists, and leaders who have made significant contributions to India's growth and development.
              </p>
              <Button asChild className="bg-university-blue hover:bg-university-dark-blue">
                <Link href="#vision-mission">Our Vision & Mission</Link>
              </Button>
            </div>

            <div className="relative">
              <img
                src="/vjti-college-mumbai.jpg"
                alt="Mumbai University Historic Building - VJTI Campus"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 bg-university-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Mumbai University by Numbers</h2>
            <p className="text-white">Our impact in education and research</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">165+</div>
              <div className="text-white">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">100K+</div>
              <div className="text-white">Students Enrolled</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <div className="text-white">Affiliated Colleges</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-white">Faculty Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-university-navy mb-4">Our Journey Through Time</h2>
            <p className="text-lg text-dark">Key milestones in our educational legacy</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-university-blue/20"></div>
            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="hover-lift bg-card-gradient border-0 shadow-lg">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="bg-university-blue text-white">
                            {achievement.year}
                          </Badge>
                        </div>
                        <CardTitle className="text-university-navy">{achievement.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-dark">{achievement.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-university-blue rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision-mission" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-university-navy mb-4">Vision & Mission</h2>
            <p className="text-lg text-dark">Guiding principles that drive our educational excellence</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card className="bg-gradient-to-br from-university-blue to-university-dark-blue text-white">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <span className="mr-3">🎯</span>
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-white">
                  To be a globally recognized university that fosters innovation, excellence, and social responsibility
                  in education, research, and community service, while preparing students to become leaders and
                  contributors to society's advancement.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-accent to-green-600 text-white">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center">
                  <span className="mr-3">🚀</span>
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-white">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Provide world-class education and research opportunities
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Foster innovation and entrepreneurship among students
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Build strong industry partnerships and collaborations
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Promote inclusive and sustainable development
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Core Values */}
          <div>
            <h3 className="text-2xl font-bold text-university-navy mb-8 text-center">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="hover-lift bg-card-gradient border-0 shadow-lg text-center">
                  <CardHeader>
                    <div className="text-4xl mb-4">{value.icon}</div>
                    <CardTitle className="text-lg text-university-navy">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-dark">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-university-navy mb-4">Leadership Team</h2>
            <p className="text-lg text-dark">Meet the visionary leaders guiding our university</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <Card key={index} className="hover-lift bg-card-gradient border-0 shadow-lg text-center">
                <CardHeader className="pb-4">
                  <img
                    src={leader.image || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <CardTitle className="text-lg text-university-navy">{leader.name}</CardTitle>
                  <CardDescription className="font-medium text-university-blue">{leader.position}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-dark leading-relaxed">{leader.description}</p>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-readable font-medium">{leader.qualifications}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-university-blue to-university-light-blue text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Legacy</h2>
          <p className="text-xl text-white mb-8 leading-relaxed">
            Be part of Mumbai University's continuing journey of excellence. Start your academic journey with us and
            become the next generation of leaders, innovators, and change-makers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-university-blue hover:bg-gray-100">
              <Link href="/admission">Apply for Admission</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-university-blue bg-transparent"
            >
              <Link href="/courses">Explore Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
