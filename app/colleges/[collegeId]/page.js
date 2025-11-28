"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function CollegeDetailPage({ params }) {
  const [college, setCollege] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const response = await fetch(`/api/colleges/${params.collegeId}`)
        const data = await response.json()
        
        if (data.error) {
          setCollege(null)
        } else {
          setCollege(data)
        }
        setLoading(false)
      } catch (error) {
        console.error('Error fetching college:', error)
        setLoading(false)
      }
    }

    fetchCollege()
  }, [params.collegeId])

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Loading college details...</h1>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!college) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">College Not Found</h1>
            <Button asChild>
              <Link href="/colleges">Back to Colleges</Link>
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
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{college.name}</h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              {college.description}
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white">
                {college.type} College
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white">
                Est. {college.established}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* College Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* College Image */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-4">
                  <img
                    src={college.image || "/placeholder.svg"}
                    alt={college.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="font-medium">Rating:</span>
                    <span className="font-semibold text-university-blue">⭐ {college.rating}/5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Total Seats:</span>
                    <span className="font-semibold">{college.totalSeats}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Placement Rate:</span>
                    <span className="font-semibold text-green-600">{college.placementRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Avg Package:</span>
                    <span className="font-semibold text-emerald-600">{college.averagePackage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Highest Package:</span>
                    <span className="font-semibold text-emerald-600">{college.highestPackage}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* College Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>College Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {college.description}
                  </p>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-university-navy mb-2">Location</h4>
                      <p className="text-muted-foreground">📍 {college.location}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-university-navy mb-2">Type</h4>
                      <p className="text-muted-foreground">{college.type} Institution</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Courses Offered */}
              <Card>
                <CardHeader>
                  <CardTitle>Courses Offered</CardTitle>
                  <CardDescription>Engineering programs available at this college</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {college.courses.map((course, index) => (
                      <Badge key={index} variant="secondary" className="text-sm">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Placement Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle>Placement Statistics</CardTitle>
                  <CardDescription>Recent placement performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-3xl font-bold text-university-blue">{college.placementRate}%</div>
                      <div className="text-muted-foreground">Placement Rate</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-3xl font-bold text-emerald-600">{college.averagePackage}</div>
                      <div className="text-muted-foreground">Average Package</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-3xl font-bold text-emerald-600">{college.highestPackage}</div>
                      <div className="text-muted-foreground">Highest Package</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-university-blue hover:bg-university-dark-blue flex-1">
                  <Link href="/admission">Apply Now</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="flex-1 bg-transparent">
                  <Link href="/help">Contact College</Link>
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
