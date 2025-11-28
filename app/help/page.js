"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import ChatBot from "@/components/chatbot"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function HelpPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError("")
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.category || !formData.subject || !formData.message) {
      setSubmitError("Please fill in all required fields.")
      setIsSubmitting(false)
      return
    }
    
    try {
      const response = await fetch('/api/help', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const result = await response.json()
      
      if (response.ok && result.success) {
        alert(result.message)
        setFormData({
          name: "",
          email: "",
          phone: "",
          category: "",
          subject: "",
          message: "",
        })
      } else {
        const errorMessage = result.error || 'Failed to submit query. Please try again.'
        setSubmitError(errorMessage)
        alert(errorMessage)
      }
    } catch (error) {
      console.error('Error submitting query:', error)
      const errorMessage = 'Failed to submit query. Please try again.'
      setSubmitError(errorMessage)
      alert(errorMessage)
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

  const faqs = [
    {
      question: "How do I apply for admission?",
      answer:
        "You can apply for admission through our online Admission Portal. First, create an account, then fill out the multi-step application form with your personal details, course preferences, JEE scores, and upload required documents.",
    },
    {
      question: "What are the eligibility criteria for engineering courses?",
      answer:
        "Candidates must have qualified JEE Main with Physics, Chemistry, and Mathematics as compulsory subjects in 12th standard with minimum 50% marks. Different courses may have specific requirements.",
    },
    {
      question: "When will the admission process start?",
      answer:
        "The admission process typically starts in June after the JEE Main results are declared. Keep checking our website and admission portal for the latest updates and important dates.",
    },
    {
      question: "How can I check the cutoff for different colleges?",
      answer:
        "Visit our Cutoff Data page where you can find comprehensive cutoff information for both JEE Main and MHT-CET. You can filter by college, course, and category to find relevant data.",
    },
    {
      question: "What documents are required for admission?",
      answer:
        "Required documents include: 10th and 12th standard marksheets, leaving certificate, JEE Main scorecard, gap certificate (if applicable), and passport-size photographs. All documents should be in PDF format.",
    },
    {
      question: "Can I change my course preference after submission?",
      answer:
        "Course preferences can be modified during the preference filling window. However, once the final submission is made and the window closes, changes may not be possible. Check the admission schedule for exact dates.",
    },
    {
      question: "What is the fee structure for different colleges?",
      answer:
        "Fee structure varies by college type and course. Government colleges generally have lower fees compared to private institutions. Detailed fee information will be provided during the counseling process.",
    },
    {
      question: "How does the counseling process work?",
      answer:
        "The counseling process follows the CAP (Centralized Admission Process) rounds. Based on your rank and preferences, seats are allotted. You'll need to report to the allotted college within the specified time frame.",
    },
    {
      question: "What if I don't get admission in the first round?",
      answer:
        "Don't worry! There are multiple counseling rounds. You can participate in subsequent rounds, and seats may become available due to cancellations or students not reporting to their allotted colleges.",
    },
    {
      question: "How can I contact specific colleges for more information?",
      answer:
        "You can find detailed contact information for each college on our College Search page. Each college has dedicated admission offices to help with specific queries about their programs and facilities.",
    },
  ]

  const contactMethods = [
    {
      title: "Phone Support",
      description: "Speak directly with our admission counselors",
      contact: "+91-22-2652-6895",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM",
      icon: "📞",
    },
    {
      title: "Email Support",
      description: "Send us your queries via email",
      contact: "admissions@mu.ac.in",
      hours: "Response within 24 hours",
      icon: "📧",
    },
    {
      title: "Visit Us",
      description: "Visit our admission office in person",
      contact: "Vidyanagari, Mumbai - 400098",
      hours: "Mon-Fri: 10:00 AM - 5:00 PM",
      icon: "📍",
    },
    {
      title: "WhatsApp Support",
      description: "Quick assistance via WhatsApp",
      contact: "+91-98765-43210",
      hours: "Mon-Sat: 9:00 AM - 8:00 PM",
      icon: "💬",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-university-blue to-university-dark-blue text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Help Desk</h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Get assistance with admissions, course information, and any other queries. Our support team is here to help
            you every step of the way.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-university-navy mb-4">Get in Touch</h2>
            <p className="text-lg text-dark">Choose your preferred way to reach us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="hover-lift bg-card-gradient border-0 shadow-lg text-center">
                <CardHeader className="pb-4">
                  <div className="text-4xl mb-4">{method.icon}</div>
                  <CardTitle className="text-lg text-university-navy">{method.title}</CardTitle>
                  <CardDescription className="text-medium">{method.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-semibold text-university-blue">{method.contact}</p>
                    <p className="text-sm text-readable">{method.hours}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and AI Chatbot Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Submit Your Query</CardTitle>
                <CardDescription className="text-medium">
                  Fill out the form below and we'll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {submitError && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-md">
                      {submitError}
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Query Category *</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admission">Admission Process</SelectItem>
                          <SelectItem value="courses">Course Information</SelectItem>
                          <SelectItem value="cutoff">Cutoff Data</SelectItem>
                          <SelectItem value="colleges">College Information</SelectItem>
                          <SelectItem value="fees">Fee Structure</SelectItem>
                          <SelectItem value="documents">Document Requirements</SelectItem>
                          <SelectItem value="technical">Technical Issues</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="Brief subject of your query"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your query in detail..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-university-blue hover:bg-university-dark-blue"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Query"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* AI Chatbot - Integrated with the existing chatbot */}
            <ChatBot />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-university-navy mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-dark">Find quick answers to common questions</p>
          </div>

          <Card>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left hover:text-university-blue">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-dark leading-relaxed">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <p className="text-dark mb-4">Can't find what you're looking for?</p>
            <Button asChild className="bg-university-blue hover:bg-university-dark-blue">
              <a href="#contact-form">Submit a Query</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-12 bg-university-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Need Urgent Help?</h3>
          <p className="text-blue-200 mb-6">For urgent admission-related queries, contact our emergency helpline</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center">
              <span className="text-2xl mr-2">📞</span>
              <div>
                <div className="font-semibold">Emergency Helpline</div>
                <div className="text-blue-200">+91-22-2652-6895</div>
              </div>
            </div>
            <div className="hidden sm:block text-blue-300">|</div>
            <div className="flex items-center">
              <span className="text-2xl mr-2">⏰</span>
              <div>
                <div className="font-semibold">Available</div>
                <div className="text-blue-200">24/7 during admission season</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}