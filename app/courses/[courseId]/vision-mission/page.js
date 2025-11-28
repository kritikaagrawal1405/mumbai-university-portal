"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function VisionMissionPage({ params }) {
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`/api/courses/${params.courseId}`)
        const data = await response.json()
        
        if (data.error) {
          setCourse(null)
        } else {
          setCourse(data)
        }
        setLoading(false)
      } catch (error) {
        console.error('Error fetching course:', error)
        setLoading(false)
      }
    }

    fetchCourse()
  }, [params.courseId])

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Loading course details...</h1>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
            <Button asChild>
              <Link href="/courses">Back to Courses</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // Extract vision and mission data
  const vision = course.vision || "Vision not available"
  const mission = course.mission || []
  const objectives = course.objectives || []

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-university-blue to-university-dark-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className={`w-16 h-16 ${course.color} rounded-full flex items-center justify-center text-2xl mr-4`}>
              {course.icon}
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{course.name}</h1>
              <p className="text-xl text-blue-100">Vision & Mission</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Vision */}
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl text-university-navy flex items-center">
                  <span className="mr-3">🎯</span>
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground leading-relaxed">{vision}</p>
              </CardContent>
            </Card>

            {/* Mission */}
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl text-university-navy flex items-center">
                  <span className="mr-3">🚀</span>
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {mission.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-university-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-xs text-white">✓</span>
                      </div>
                      <span className="text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Objectives */}
          {objectives.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-university-navy flex items-center">
                  <span className="mr-3">📋</span>
                  Department Objectives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {objectives.map((objective, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gradient-to-br from-university-blue/5 to-university-light-blue/5 rounded-lg border"
                    >
                      <h4 className="font-semibold text-university-navy mb-2">{objective.split(":")[0]}</h4>
                      <p className="text-sm text-muted-foreground">{objective.split(":")[1]}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Call to Action */}
          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-university-blue to-university-light-blue text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Join Our Department</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Be part of our mission to create the next generation of technology leaders. Start your journey with us
                today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-university-blue hover:bg-gray-100">
                  <Link href="/admission">Apply Now</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-university-blue bg-transparent"
                >
                  <Link href={`/courses/${params.courseId}`}>Back to Course Details</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}