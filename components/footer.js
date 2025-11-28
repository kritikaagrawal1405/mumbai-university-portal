import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-university-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* University Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-university-blue to-emerald-accent rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">MU</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Mumbai University</h3>
                <p className="text-sm text-blue-200">Official Portal</p>
              </div>
            </div>
            <p className="text-white mb-4 leading-relaxed">
              Empowering students with quality education and innovative learning opportunities. Your gateway to academic
              excellence and professional success.
            </p>
            <div className="text-sm text-gray-300 space-y-1">
              <p className="font-medium text-white">University of Mumbai</p>
              <p>Vidyanagari, Mumbai - 400098</p>
              <p>Phone: +91-22-2652-6895</p>
              <p>Email: info@mu.ac.in</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/admission" className="text-gray-300 hover:text-emerald-light transition-colors">
                  Admission Portal
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-gray-300 hover:text-emerald-light transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/colleges" className="text-gray-300 hover:text-emerald-light transition-colors">
                  College Search
                </Link>
              </li>
              <li>
                <Link href="/cutoff" className="text-gray-300 hover:text-emerald-light transition-colors">
                  Cutoff Data
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-gray-300 hover:text-emerald-light transition-colors">
                  Help Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Academic</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-green-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/about#vision" className="text-gray-300 hover:text-green-light transition-colors">
                  Vision & Mission
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-green-light transition-colors">
                  Academic Calendar
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-green-light transition-colors">
                  Examination
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-300 hover:text-green-light transition-colors">
                  Results
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            &copy; 2025 Mumbai University. All rights reserved. | Designed for academic excellence.
          </p>
        </div>
      </div>
    </footer>
  )
}
