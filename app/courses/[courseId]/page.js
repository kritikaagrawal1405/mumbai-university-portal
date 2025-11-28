"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function CourseDetailPage({ params }) {
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")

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

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-university-blue to-university-dark-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <div className={`w-20 h-20 ${course.color} rounded-full flex items-center justify-center text-3xl mr-6`}>
              {course.icon}
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{course.name}</h1>
              <div className="flex gap-4">
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {course.duration}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {course.seats} Seats Available
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="careers">Careers</TabsTrigger>
              <TabsTrigger value="vision-mission">Vision & Mission</TabsTrigger>
              <TabsTrigger value="apply">Apply Now</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Course Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed mb-6">{course.overview}</p>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-university-navy mb-2">Eligibility Criteria</h4>
                          <p className="text-muted-foreground">{course.eligibility}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Facts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span className="font-medium">Duration:</span>
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Seats:</span>
                        <span>{course.seats}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Degree:</span>
                        <span>B.Tech</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Mode:</span>
                        <span>Full Time</span>
                      </div>
                      <Button asChild className="w-full bg-university-blue hover:bg-university-dark-blue mt-4">
                        <Link href="/admission">Apply Now</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="curriculum" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Curriculum Highlights</CardTitle>
                  <CardDescription>Key subjects and areas of study in this program</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {course.curriculum && course.curriculum.map((subject, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                        <div className="w-8 h-8 bg-university-blue text-white rounded-full flex items-center justify-center text-sm font-semibold">
                          {index + 1}
                        </div>
                        <span className="font-medium">{subject}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="careers" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Career Opportunities</CardTitle>
                  <CardDescription>Potential career paths after completing this program</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {course.careerOpportunities && course.careerOpportunities.map((career, index) => (
                      <div
                        key={index}
                        className="p-4 bg-gradient-to-br from-university-blue/10 to-university-light-blue/10 rounded-lg border"
                      >
                        <h4 className="font-semibold text-university-navy mb-2">{career}</h4>
                        <p className="text-sm text-muted-foreground">
                          Excellent opportunities in leading companies and organizations
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="vision-mission" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-university-navy">Vision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{course.vision}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-university-navy">Mission</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {course.mission && course.mission.map((item, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-6 h-6 bg-university-blue/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs text-university-blue">✓</span>
                          </div>
                          <span className="text-muted-foreground leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="apply" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Ready to Apply?</CardTitle>
                  <CardDescription>Start your journey in {course.name}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-gradient-to-r from-university-blue to-university-light-blue text-white p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-4">Application Process</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-xl">1</span>
                        </div>
                        <p className="text-sm">Create Account</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-xl">2</span>
                        </div>
                        <p className="text-sm">Fill Application</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-xl">3</span>
                        </div>
                        <p className="text-sm">Submit Documents</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button asChild size="lg" className="bg-university-blue hover:bg-university-dark-blue flex-1">
                      <Link href="/admission">Start Application</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="flex-1 bg-transparent">
                      <Link href="/help">Need Help?</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  )
}