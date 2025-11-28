"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-emerald-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md">
              <span className="text-emerald-700 font-bold text-lg">MU</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white">Mumbai University</h1>
              <p className="text-xs text-emerald-100">Official Portal</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-emerald-200 transition-colors font-medium">
              Home
            </Link>
            <Link href="/admission" className="text-white hover:text-emerald-200 transition-colors font-medium">
              Admission Portal
            </Link>
            <Link href="/courses" className="text-white hover:text-emerald-200 transition-colors font-medium">
              Courses
            </Link>
            <Link href="/colleges" className="text-white hover:text-emerald-200 transition-colors font-medium">
              College Search
            </Link>
            <Link href="/cutoff" className="text-white hover:text-emerald-200 transition-colors font-medium">
              Cutoff Data
            </Link>
            <Link href="/help" className="text-white hover:text-emerald-200 transition-colors font-medium">
              Help Desk
            </Link>
            <Link href="/about" className="text-white hover:text-emerald-200 transition-colors font-medium">
              About Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:bg-emerald-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-emerald-800 border-t border-emerald-600">
              <Link
                href="/"
                className="block px-3 py-2 text-white hover:text-emerald-200 hover:bg-emerald-600 rounded-md transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="/admission"
                className="block px-3 py-2 text-white hover:text-emerald-200 hover:bg-emerald-600 rounded-md transition-colors font-medium"
              >
                Admission Portal
              </Link>
              <Link
                href="/courses"
                className="block px-3 py-2 text-white hover:text-emerald-200 hover:bg-emerald-600 rounded-md transition-colors font-medium"
              >
                Courses
              </Link>
              <Link
                href="/colleges"
                className="block px-3 py-2 text-white hover:text-emerald-200 hover:bg-emerald-600 rounded-md transition-colors font-medium"
              >
                College Search
              </Link>
              <Link
                href="/cutoff"
                className="block px-3 py-2 text-white hover:text-emerald-200 hover:bg-emerald-600 rounded-md transition-colors font-medium"
              >
                Cutoff Data
              </Link>
              <Link
                href="/help"
                className="block px-3 py-2 text-white hover:text-emerald-200 hover:bg-emerald-600 rounded-md transition-colors font-medium"
              >
                Help Desk
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-white hover:text-emerald-200 hover:bg-emerald-600 rounded-md transition-colors font-medium"
              >
                About Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
