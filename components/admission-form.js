"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"

export default function AdmissionForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Personal Details
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    category: "",
    address: "",
    city: "",
    state: "",
    pincode: "",

    // Course Selection
    preferredCourse: "",
    secondChoice: "",
    thirdChoice: "",

    // JEE Score
    jeeScore: "",
    jeeRank: "",
    jeeRollNumber: "",

    // College Preferences
    collegePreferences: [],

    // Documents
    documents: {},
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [agreedToConsent, setAgreedToConsent] = useState(false)

  const totalSteps = 6
  const progress = (currentStep / totalSteps) * 100

  // Helper function to create URL-safe slugs
  const createSlug = (str) => {
    return str
      .toLowerCase()
      .replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with -
      .replace(/-+/g, '-') // Replace multiple - with single -
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing -
  }

  const courses = [
    "Computer Science Engineering",
    "Information Technology",
    "Electronics & Telecommunication",
    "Mechanical Engineering",
    "Electrical Engineering",
    "Chemical Engineering",
    "Printing Engineering",
    "Civil Engineering",
  ]

  const colleges = [
    "Veermata Jijabai Technological Institute (VJTI)",
    "Thadomal Shahani Engineering College (TSEC)",
    "Dwarkadas J. Sanghvi College of Engineering",
    "Thakur College of Engineering and Technology (TCET)",
    "Atharva College of Engineering",
    "K.J. Somaiya College of Engineering",
    "Sardar Patel Institute of Technology (SPIT)",
    "Fr. Conceicao Rodrigues College of Engineering (CRCE)",
  ]

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (!agreedToTerms || !agreedToConsent) {
      alert("Please agree to both declarations before submitting.")
      return
    }

    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/admission', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const result = await response.json()
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit application')
      }
      
      if (result.success) {
        alert(result.message)
        // Reset form or redirect to success page
        setCurrentStep(1)
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          dateOfBirth: "",
          gender: "",
          category: "",
          address: "",
          city: "",
          state: "",
          pincode: "",
          preferredCourse: "",
          secondChoice: "",
          thirdChoice: "",
          jeeScore: "",
          jeeRank: "",
          jeeRollNumber: "",
          collegePreferences: [],
          documents: {},
        })
        setAgreedToTerms(false)
        setAgreedToConsent(false)
      } else {
        alert(result.error || 'Failed to submit application. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting application:', error)
      alert('Failed to submit application. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCollegePreferenceChange = (index, checked) => {
    const updatedPreferences = [...formData.collegePreferences]
    if (checked) {
      updatedPreferences.push(colleges[index])
    } else {
      const collegeIndex = updatedPreferences.indexOf(colleges[index])
      if (collegeIndex > -1) {
        updatedPreferences.splice(collegeIndex, 1)
      }
    }
    setFormData((prev) => ({
      ...prev,
      collegePreferences: updatedPreferences,
    }))
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Personal Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input 
                  id="firstName" 
                  placeholder="Enter first name" 
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input 
                  id="lastName" 
                  placeholder="Enter last name" 
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Enter email address" 
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="Enter phone number" 
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth *</Label>
                <Input 
                  id="dob" 
                  type="date" 
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="obc">OBC</SelectItem>
                    <SelectItem value="sc">SC</SelectItem>
                    <SelectItem value="st">ST</SelectItem>
                    <SelectItem value="ews">EWS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Textarea 
                id="address" 
                placeholder="Enter complete address" 
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                required 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input 
                  id="city" 
                  placeholder="Enter city" 
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Input 
                  id="state" 
                  placeholder="Enter state" 
                  value={formData.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pincode">Pincode *</Label>
                <Input 
                  id="pincode" 
                  placeholder="Enter pincode" 
                  value={formData.pincode}
                  onChange={(e) => handleInputChange("pincode", e.target.value)}
                  required 
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Preferred Course Selection</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="course1">First Choice *</Label>
                <Select value={formData.preferredCourse} onValueChange={(value) => handleInputChange("preferredCourse", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your first choice">
                      {formData.preferredCourse && courses.find(course => createSlug(course) === formData.preferredCourse)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course} value={createSlug(course)}>
                        {course}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="course2">Second Choice</Label>
                <Select value={formData.secondChoice} onValueChange={(value) => handleInputChange("secondChoice", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your second choice">
                      {formData.secondChoice && courses.find(course => createSlug(course) === formData.secondChoice)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course} value={createSlug(course)}>
                        {course}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="course3">Third Choice</Label>
                <Select value={formData.thirdChoice} onValueChange={(value) => handleInputChange("thirdChoice", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your third choice">
                      {formData.thirdChoice && courses.find(course => createSlug(course) === formData.thirdChoice)}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course} value={createSlug(course)}>
                        {course}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">JEE Main Score</h3>
            <p className="text-muted-foreground mb-4">
              Please provide your JEE Main examination details (required for engineering courses)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="jeeScore">JEE Main Score *</Label>
                <Input 
                  id="jeeScore" 
                  type="number" 
                  placeholder="Enter your JEE Main score" 
                  value={formData.jeeScore}
                  onChange={(e) => handleInputChange("jeeScore", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jeeRank">JEE Main Rank *</Label>
                <Input 
                  id="jeeRank" 
                  type="number" 
                  placeholder="Enter your JEE Main rank" 
                  value={formData.jeeRank}
                  onChange={(e) => handleInputChange("jeeRank", e.target.value)}
                  required 
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="jeeRoll">JEE Main Roll Number *</Label>
                <Input 
                  id="jeeRoll" 
                  placeholder="Enter your JEE Main roll number" 
                  value={formData.jeeRollNumber}
                  onChange={(e) => handleInputChange("jeeRollNumber", e.target.value)}
                  required 
                />
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">College Preferences</h3>
            <p className="text-muted-foreground mb-4">
              Rank your preferred colleges in order of preference (similar to MHT-CET CAP round)
            </p>
            <div className="space-y-3">
              {colleges.map((college, index) => (
                <div key={college} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <div className="w-8 h-8 bg-university-green text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{college}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id={`college-${index}`} 
                      checked={formData.collegePreferences.includes(college)}
                      onCheckedChange={(checked) => handleCollegePreferenceChange(index, checked)}
                    />
                    <Label htmlFor={`college-${index}`} className="text-sm">
                      Select
                    </Label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Document Upload</h3>
            <p className="text-muted-foreground mb-4">
              Please upload the following required documents (PDF format, max 2MB each)
            </p>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="class10">10th Standard Marksheet *</Label>
                <Input id="class10" type="file" accept=".pdf" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="class12">12th Standard Marksheet *</Label>
                <Input id="class12" type="file" accept=".pdf" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leaving">Leaving Certificate *</Label>
                <Input id="leaving" type="file" accept=".pdf" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jeeCard">JEE Main Scorecard *</Label>
                <Input id="jeeCard" type="file" accept=".pdf" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gapCert">Gap Certificate (if applicable)</Label>
                <Input id="gapCert" type="file" accept=".pdf" />
                <p className="text-sm text-muted-foreground">
                  Required only if there is a gap year after 12th standard
                </p>
              </div>
            </div>
          </div>
        )

      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Review & Submit</h3>
            <div className="bg-muted/50 p-6 rounded-lg space-y-4">
              <h4 className="font-semibold">Application Summary</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p>
                    <strong>Name:</strong> {formData.firstName} {formData.lastName}
                  </p>
                  <p>
                    <strong>Email:</strong> {formData.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {formData.phone}
                  </p>
                </div>
                <div>
                  <p>
                    <strong>First Choice:</strong> {formData.preferredCourse}
                  </p>
                  <p>
                    <strong>JEE Score:</strong> {formData.jeeScore}
                  </p>
                  <p>
                    <strong>JEE Rank:</strong> {formData.jeeRank}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox 
                id="terms" 
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked)}
              />
              <Label htmlFor="terms" className="text-sm leading-relaxed">
                I hereby declare that all the information provided is true and correct to the best of my knowledge. I
                understand that any false information may lead to cancellation of my admission.
              </Label>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox 
                id="consent" 
                checked={agreedToConsent}
                onCheckedChange={(checked) => setAgreedToConsent(checked)}
              />
              <Label htmlFor="consent" className="text-sm leading-relaxed">
                I consent to the processing of my personal data for admission purposes and agree to the university's
                terms and conditions.
              </Label>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <section className="py-16 bg-muted/30 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-university-navy">Admission Application</h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle>
              Step {currentStep}:{" "}
              {currentStep === 1
                ? "Personal Details"
                : currentStep === 2
                  ? "Course Selection"
                  : currentStep === 3
                    ? "JEE Main Score"
                    : currentStep === 4
                      ? "College Preferences"
                      : currentStep === 5
                        ? "Document Upload"
                        : "Review & Submit"}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Please provide your personal information"}
              {currentStep === 2 && "Select your preferred courses in order of preference"}
              {currentStep === 3 && "Enter your JEE Main examination details"}
              {currentStep === 4 && "Choose and rank your preferred colleges"}
              {currentStep === 5 && "Upload all required documents"}
              {currentStep === 6 && "Review your application and submit"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {renderStep()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                Previous
              </Button>

              {currentStep < totalSteps ? (
                <Button onClick={handleNext} className="bg-university-green hover:bg-university-dark-green">
                  Next Step
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  className="bg-emerald-accent hover:bg-university-emerald"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}