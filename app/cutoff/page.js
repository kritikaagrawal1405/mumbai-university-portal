"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function CutoffPage() {
  const [jeeMainCutoffs, setJeeMainCutoffs] = useState([])
  const [mhtCetCutoffs, setMhtCetCutoffs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [collegeFilter, setCollegeFilter] = useState("all")
  const [courseFilter, setCourseFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sortBy, setSortBy] = useState("cutoff")
  const [sortOrder, setSortOrder] = useState("desc")

  useEffect(() => {
    const fetchCutoffData = async () => {
      try {
        const [jeeResponse, mhtResponse] = await Promise.all([
          fetch('/api/cutoff?examType=jee-main'),
          fetch('/api/cutoff?examType=mht-cet')
        ])

        const jeeData = await jeeResponse.json()
        const mhtData = await mhtResponse.json()

        setJeeMainCutoffs(jeeData)
        setMhtCetCutoffs(mhtData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching cutoff data:', error)
        setLoading(false)
      }
    }

    fetchCutoffData()
  }, [])

  const filterData = (data) => {
    return data.filter((item) => {
      const matchesSearch =
        item.college.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.courseName.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCollege = collegeFilter === "all" || item.college === collegeFilter
      const matchesCourse = courseFilter === "all" || item.course === courseFilter
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter

      return matchesSearch && matchesCollege && matchesCourse && matchesCategory
    })
  }

  const sortData = (data) => {
    return [...data].sort((a, b) => {
      let aValue, bValue

      switch (sortBy) {
        case "cutoff":
          aValue = a.cutoff2023
          bValue = b.cutoff2023
          break
        case "college":
          aValue = a.college
          bValue = b.college
          break
        case "course":
          aValue = a.course
          bValue = b.course
          break
        default:
          aValue = a.cutoff2023
          bValue = b.cutoff2023
      }

      if (typeof aValue === "string") {
        return sortOrder === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      } else {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue
      }
    })
  }

  const colleges = [...new Set([...jeeMainCutoffs, ...mhtCetCutoffs].map((item) => item.college))]
  const courses = [...new Set([...jeeMainCutoffs, ...mhtCetCutoffs].map((item) => item.course))]

  const CutoffTable = ({ data, examType }) => {
    const filteredData = filterData(data)
    const sortedData = sortData(filteredData)

    return (
      <div className="space-y-4">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => {
                    if (sortBy === "college") {
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    } else {
                      setSortBy("college")
                      setSortOrder("asc")
                    }
                  }}
                >
                  College {sortBy === "college" && (sortOrder === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => {
                    if (sortBy === "course") {
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    } else {
                      setSortBy("course")
                      setSortOrder("asc")
                    }
                  }}
                >
                  Course {sortBy === "course" && (sortOrder === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead>Category</TableHead>
                <TableHead
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => {
                    if (sortBy === "cutoff") {
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    } else {
                      setSortBy("cutoff")
                      setSortOrder("desc")
                    }
                  }}
                >
                  2023 Cutoff {sortBy === "cutoff" && (sortOrder === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead>2022 Cutoff</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead>Seats</TableHead>
                <TableHead>Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.map((item, index) => {
                const trend = item.cutoff2023 - item.cutoff2022
                const trendPercentage = examType === "JEE Main" ? trend : ((trend / item.cutoff2022) * 100).toFixed(2)

                return (
                  <TableRow key={index} className="hover:bg-muted/50">
                    <TableCell>
                      <div>
                        <div className="font-medium">{item.college}</div>
                        <div className="text-sm text-muted-foreground">{item.collegeName}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{item.course}</div>
                        <div className="text-sm text-muted-foreground">{item.courseName}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold text-university-blue">
                        {examType === "JEE Main" ? item.cutoff2023 : `${item.cutoff2023}%`}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-muted-foreground">
                        {examType === "JEE Main" ? item.cutoff2022 : `${item.cutoff2022}%`}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div
                        className={`flex items-center ${
                          trend > 0 ? "text-red-600" : trend < 0 ? "text-green-600" : "text-gray-600"
                        }`}
                      >
                        {trend > 0 ? "↗" : trend < 0 ? "↘" : "→"}
                        <span className="ml-1 text-sm">
                          {examType === "JEE Main" ? Math.abs(trend) : `${Math.abs(trendPercentage)}%`}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{item.seats}</TableCell>
                    <TableCell>
                      <Badge variant={item.type === "Government" ? "default" : "secondary"}>{item.type}</Badge>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        {sortedData.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No data found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4 bg-transparent"
              onClick={() => {
                setSearchTerm("")
                setCollegeFilter("all")
                setCourseFilter("all")
                setCategoryFilter("all")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Loading cutoff data...</h1>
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cutoff Data</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Access comprehensive cutoff data for JEE Main and MHT-CET examinations. Compare previous years' trends to
            make informed decisions about your college preferences.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>Search & Filter</CardTitle>
              <CardDescription>Find specific cutoff data using the filters below</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <Input
                    placeholder="Search college or course..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div>
                  <Select value={collegeFilter} onValueChange={setCollegeFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Colleges" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Colleges</SelectItem>
                      {colleges.map((college) => (
                        <SelectItem key={college} value={college}>
                          {college}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Select value={courseFilter} onValueChange={setCourseFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Courses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Courses</SelectItem>
                      {courses.map((course) => (
                        <SelectItem key={course} value={course}>
                          {course}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="General">General</SelectItem>
                      <SelectItem value="OBC">OBC</SelectItem>
                      <SelectItem value="SC">SC</SelectItem>
                      <SelectItem value="ST">ST</SelectItem>
                      <SelectItem value="EWS">EWS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => {
                      setSearchTerm("")
                      setCollegeFilter("all")
                      setCourseFilter("all")
                      setCategoryFilter("all")
                    }}
                  >
                    Clear All
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Cutoff Tables */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="jee-main" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="jee-main">JEE Main Cutoffs</TabsTrigger>
              <TabsTrigger value="mht-cet">MHT-CET Cutoffs</TabsTrigger>
            </TabsList>

            <TabsContent value="jee-main" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>JEE Main Cutoff Data (2022-2023)</CardTitle>
                  <CardDescription>
                    Cutoff ranks for JEE Main qualified candidates. Lower rank indicates better performance.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CutoffTable data={jeeMainCutoffs} examType="JEE Main" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="mht-cet" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>MHT-CET Cutoff Data (2022-2023)</CardTitle>
                  <CardDescription>
                    Cutoff percentiles for MHT-CET qualified candidates. Higher percentile indicates better performance.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CutoffTable data={mhtCetCutoffs} examType="MHT-CET" />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Important Notes */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Important Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-university-navy mb-3">Understanding Cutoffs</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• JEE Main cutoffs are based on All India Rank (AIR)</li>
                    <li>• MHT-CET cutoffs are based on percentile scores</li>
                    <li>• Cutoffs vary by category (General, OBC, SC, ST, EWS)</li>
                    <li>• Government colleges typically have lower cutoffs</li>
                    <li>• Trends help predict future cutoff movements</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-university-navy mb-3">How to Use This Data</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Compare your rank/percentile with previous years</li>
                    <li>• Consider both 2022 and 2023 data for better prediction</li>
                    <li>• Use filters to find relevant college-course combinations</li>
                    <li>• Check trend arrows for cutoff movement patterns</li>
                    <li>• Plan your preferences based on realistic expectations</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}