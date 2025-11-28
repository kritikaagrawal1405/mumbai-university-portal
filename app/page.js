import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function HomePage() {
  const quickNavCards = [
    {
      title: "Admission Portal",
      description: "Apply for undergraduate and postgraduate programs",
      icon: "🎓",
      href: "/admission",
      color: "bg-emerald-500",
    },
    {
      title: "Explore Courses",
      description: "Browse all engineering and academic programs",
      icon: "📚",
      href: "/courses",
      color: "bg-teal-500",
    },
    {
      title: "Cutoff Data",
      description: "View previous years cutoff marks and trends",
      icon: "📊",
      href: "/cutoff",
      color: "bg-green-600",
    },
    {
      title: "College Search",
      description: "Find colleges and their placement statistics",
      icon: "🏛️",
      href: "/colleges",
      color: "bg-emerald-600",
    },
    {
      title: "Help Desk",
      description: "Get assistance and support for your queries",
      icon: "💬",
      href: "/help",
      color: "bg-green-500",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 to-emerald-800 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Excellence in Education,
              <br />
              Excellence in Life
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto text-pretty">
              Discover your potential at Mumbai University - where innovation meets tradition, and dreams become
              achievements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-gray-100 font-semibold">
                <Link href="/admission">Apply for Admission</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-emerald-700 bg-transparent font-semibold"
              >
                <Link href="/help">Get Help & Support</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-emerald-400">5,420+</div>
              <div className="text-gray-300">Students Enrolled</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-emerald-400">45+</div>
              <div className="text-gray-300">Courses Offered</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-emerald-400">94%</div>
              <div className="text-gray-300">Placement Rate</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-emerald-400">180+</div>
              <div className="text-gray-300">Expert Faculty</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Quick Access Portal</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Navigate through our comprehensive academic services and resources
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickNavCards.map((card, index) => (
              <Link key={card.title} href={card.href}>
                <Card className="hover-lift cursor-pointer bg-white border-0 shadow-lg h-full hover:shadow-xl transition-all duration-300">
                  <CardHeader className="text-center pb-4">
                    <div
                      className={`w-16 h-16 ${card.color} rounded-full flex items-center justify-center mx-auto mb-4 text-2xl shadow-lg`}
                    >
                      {card.icon}
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-gray-600">{card.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* University Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Mumbai University</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                The University of Mumbai is one of India's premier educational institutions, committed to providing
                world-class education and fostering innovation. With a rich legacy of academic excellence, we have been
                shaping the future of countless students for decades.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Our comprehensive range of undergraduate and postgraduate programs, state-of-the-art facilities, and
                experienced faculty ensure that our students receive the best possible education and are well-prepared
                for their professional careers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
                  <Link href="/about">About Us</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 bg-transparent"
                >
                  <Link href="/about#vision">Vision & Mission</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-8 text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-6">Why Choose Mumbai University?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-sm">✓</span>
                    </div>
                    <span>Premier educational institution with rich academic legacy</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-sm">✓</span>
                    </div>
                    <span>Comprehensive range of engineering and academic programs</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-sm">✓</span>
                    </div>
                    <span>State-of-the-art facilities and experienced faculty</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-sm">✓</span>
                    </div>
                    <span>Excellent placement opportunities and industry connections</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
