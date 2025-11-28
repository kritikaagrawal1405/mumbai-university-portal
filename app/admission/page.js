"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import AdmissionForm from "@/components/admission-form"

export default function AdmissionPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [captcha, setCaptcha] = useState(generateCaptcha())
  const [captchaInput, setCaptchaInput] = useState("")

  function generateCaptcha() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let result = ""
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (captchaInput.toUpperCase() === captcha) {
      setIsLoggedIn(true)
    } else {
      alert("Invalid captcha. Please try again.")
      setCaptcha(generateCaptcha())
      setCaptchaInput("")
    }
  }

  const handleSignup = (e) => {
    e.preventDefault()
    if (captchaInput.toUpperCase() === captcha) {
      setIsLoggedIn(true)
    } else {
      alert("Invalid captcha. Please try again.")
      setCaptcha(generateCaptcha())
      setCaptchaInput("")
    }
  }

  if (isLoggedIn) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <AdmissionForm />
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-university-blue to-university-dark-blue text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admission Portal</h1>
          <p className="text-xl text-white mb-8">
            Begin your journey towards academic excellence. Login or create an account to start your application.
          </p>
        </div>
      </section>

      {/* Login/Signup Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
              <TabsTrigger
                value="login"
                className="text-university-navy data-[state=active]:bg-university-blue data-[state=active]:text-white"
              >
                Login
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="text-university-navy data-[state=active]:bg-university-blue data-[state=active]:text-white"
              >
                Sign Up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <Card className="shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-university-blue to-university-navy text-white rounded-t-lg">
                  <CardTitle className="text-white">Login to Your Account</CardTitle>
                  <CardDescription className="text-white">
                    Enter your credentials to access the admission portal
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-university-navy font-medium">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="border-2 focus:border-university-blue"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-university-navy font-medium">
                        Password
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        required
                        className="border-2 focus:border-university-blue"
                      />
                    </div>

                    {/* Captcha */}
                    <div className="space-y-2">
                      <Label htmlFor="captcha" className="text-university-navy font-medium">
                        Captcha
                      </Label>
                      <div className="flex items-center space-x-4">
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2 rounded border-2 border-university-blue border-dashed font-mono text-lg tracking-wider text-university-navy font-bold">
                          {captcha}
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setCaptcha(generateCaptcha())}
                          className="border-university-blue text-university-blue hover:bg-university-blue hover:text-white"
                        >
                          Refresh
                        </Button>
                      </div>
                      <Input
                        id="captcha"
                        type="text"
                        placeholder="Enter captcha"
                        value={captchaInput}
                        onChange={(e) => setCaptchaInput(e.target.value)}
                        required
                        className="border-2 focus:border-university-blue"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-university-blue to-university-navy hover:from-university-navy hover:to-university-blue text-white font-medium py-2.5"
                    >
                      Login
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="signup">
              <Card className="shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-emerald-accent to-purple-accent text-white rounded-t-lg">
                  <CardTitle className="text-white">Create New Account</CardTitle>
                  <CardDescription className="text-white">
                    Register for a new account to start your admission process
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-university-navy font-medium">
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          placeholder="First name"
                          required
                          className="border-2 focus:border-emerald-accent"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-university-navy font-medium">
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          placeholder="Last name"
                          required
                          className="border-2 focus:border-emerald-accent"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signupEmail" className="text-university-navy font-medium">
                        Email
                      </Label>
                      <Input
                        id="signupEmail"
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="border-2 focus:border-emerald-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-university-navy font-medium">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        required
                        className="border-2 focus:border-emerald-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signupPassword" className="text-university-navy font-medium">
                        Password
                      </Label>
                      <Input
                        id="signupPassword"
                        type="password"
                        placeholder="Create a password"
                        required
                        className="border-2 focus:border-emerald-accent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-university-navy font-medium">
                        Confirm Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        required
                        className="border-2 focus:border-emerald-accent"
                      />
                    </div>

                    {/* Captcha */}
                    <div className="space-y-2">
                      <Label htmlFor="signupCaptcha" className="text-university-navy font-medium">
                        Captcha
                      </Label>
                      <div className="flex items-center space-x-4">
                        <div className="bg-gradient-to-r from-emerald-50 to-purple-50 px-4 py-2 rounded border-2 border-emerald-accent border-dashed font-mono text-lg tracking-wider text-university-navy font-bold">
                          {captcha}
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setCaptcha(generateCaptcha())}
                          className="border-emerald-accent text-emerald-accent hover:bg-emerald-accent hover:text-white"
                        >
                          Refresh
                        </Button>
                      </div>
                      <Input
                        id="signupCaptcha"
                        type="text"
                        placeholder="Enter captcha"
                        value={captchaInput}
                        onChange={(e) => setCaptchaInput(e.target.value)}
                        required
                        className="border-2 focus:border-emerald-accent"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-emerald-accent to-purple-accent hover:from-purple-accent hover:to-emerald-accent text-white font-medium py-2.5"
                    >
                      Create Account
                    </Button>
                  </form>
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
