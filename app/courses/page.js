"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function CoursesPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('/api/courses')
        const data = await response.json()
        setCourses(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching courses:', error)
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Loading courses...</h1>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-university-blue to-university-dark-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Engineering Courses</h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Explore our comprehensive range of engineering programs designed to prepare you for the future of technology
            and innovation.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-university-navy mb-4">Available Programs</h2>
            <p className="text-lg text-dark">Choose from our diverse range of engineering disciplines</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses && courses.map((course) => (
              <Card key={course.id} className="hover-lift cursor-pointer bg-card-gradient border-0 shadow-lg h-full">
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 ${course.color} rounded-full flex items-center justify-center mx-auto mb-4 text-2xl`}
                  >
                    {course.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-university-navy mb-2">{course.name}</CardTitle>
                  <div className="flex justify-center gap-2 mb-2">
                    <Badge variant="secondary">{course.duration}</Badge>
                    <Badge variant="outline">{course.seats} Seats</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-medium leading-relaxed">{course.description}</CardDescription>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-university-navy">Eligibility:</p>
                    <p className="text-sm text-readable">{course.eligibility}</p>
                  </div>
                  <Button asChild className="w-full bg-university-blue hover:bg-university-dark-blue">
                    <Link href={`/courses/${course.id}`}>View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-university-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">8</div>
              <div className="text-white">Engineering Branches</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">480</div>
              <div className="text-white">Total Seats</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-white">Placement Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-white">Industry Partners</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}