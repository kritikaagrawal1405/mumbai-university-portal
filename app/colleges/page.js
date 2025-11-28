"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function CollegesPage() {
  const [colleges, setColleges] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const response = await fetch('/api/colleges')
        const data = await response.json()
        setColleges(data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching colleges:', error)
        setLoading(false)
      }
    }

    fetchColleges()
  }, [])

  const filteredColleges = colleges.filter((college) => {
    const matchesSearch =
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesLocation =
      locationFilter === "all" || college.location.toLowerCase().includes(locationFilter.toLowerCase())

    const matchesType = typeFilter === "all" || college.type.toLowerCase() === typeFilter.toLowerCase()

    return matchesSearch && matchesLocation && matchesType
  })

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Loading colleges...</h1>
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">College Search</h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Discover the best engineering colleges affiliated with Mumbai University. Compare placement statistics,
            courses offered, and find your perfect match.
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <Input
                placeholder="Search colleges by name, location, or abbreviation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-4">
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="bandra">Bandra</SelectItem>
                  <SelectItem value="andheri">Andheri</SelectItem>
                  <SelectItem value="malad">Malad</SelectItem>
                  <SelectItem value="kandivali">Kandivali</SelectItem>
                  <SelectItem value="matunga">Matunga</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="government">Government</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4 text-sm text-dark">
            Showing {filteredColleges.length} of {colleges.length} colleges
          </div>
        </div>
      </section>

      {/* Colleges Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredColleges.map((college) => (
              <Card key={college._id} className="hover-lift cursor-pointer bg-card-gradient border-0 shadow-lg h-full">
                <div className="relative">
                  <img
                    src={college.image || "/placeholder.svg"}
                    alt={college.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-university-navy">
                      {college.type}
                    </Badge>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-university-blue text-white px-2 py-1 rounded text-sm font-semibold">
                      ⭐ {college.rating}
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold text-university-navy line-clamp-2">
                    {college.name}
                  </CardTitle>
                  <CardDescription className="flex items-center text-medium">
                    📍 {college.location} • Est. {college.established}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-dark line-clamp-2">{college.description}</p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-university-navy">Placement Rate:</span>
                      <div className="text-green-600 font-semibold">{college.placementRate}%</div>
                    </div>
                    <div>
                      <span className="font-medium text-university-navy">Avg Package:</span>
                      <div className="text-emerald-600 font-semibold">{college.averagePackage}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {college.courses.slice(0, 4).map((course) => (
                      <Badge key={course} variant="outline" className="text-xs">
                        {course}
                      </Badge>
                    ))}
                    {college.courses.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{college.courses.length - 4} more
                      </Badge>
                    )}
                  </div>

                  <Button asChild className="w-full bg-university-blue hover:bg-university-dark-blue">
                    <Link href={`/colleges/${college._id}`}>View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredColleges.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-university-navy mb-2">No colleges found</h3>
              <p className="text-dark mb-4">Try adjusting your search criteria or filters to find more results.</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setLocationFilter("all")
                  setTypeFilter("all")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}