"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { PricingModal } from "./pricing-modal"
import { ThemeToggle } from "./theme-toggle"
import { Menu, X, ChevronDown } from "lucide-react"
import { StyledImage } from "./styled-image"

export function StickyHero() {
  const [isOpen, setIsOpen] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Sticky Navigation Bar */}
      <header
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white dark:bg-gray-950 shadow-lg border-b border-gray-200 dark:border-gray-800 py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0 z-10">
              <Image
                src="/images/pordozy.jpg"
                alt="Pordozy Logo"
                width={50}
                height={50}
                className={`transition-all duration-300 rounded-full ${scrolled ? "h-10 w-10" : "h-12 w-12"}`}
              />
              <span className={`font-bold transition-all duration-300 ${
                scrolled
                  ? "text-gray-900 dark:text-white text-lg"
                  : "text-white text-xl"
              }`}>DOZY MMOBUOSI</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/"
                className={`transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                About
              </Link>
              <Link
                href="/author"
                className={`transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Author Bio
              </Link>

              {/* Resources Dropdown */}
              <div className="relative group">
                <button
                  className={`flex items-center gap-1 transition font-medium ${
                    scrolled
                      ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      : "text-white hover:text-gray-200"
                  }`}
                >
                  Resources
                  <ChevronDown size={16} />
                </button>
                <div
                  className={`absolute left-0 mt-0 w-48 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition border ${
                    scrolled
                      ? "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
                      : "bg-gray-900 dark:bg-gray-800 border-gray-700"
                  }`}
                >
                  <Link
                    href="/testimonials"
                    className={`block px-4 py-3 transition ${
                      scrolled
                        ? "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        : "text-gray-100 hover:bg-gray-800 dark:hover:bg-gray-700"
                    }`}
                  >
                    Testimonials
                  </Link>
                  <Link
                    href="/faq"
                    className={`block px-4 py-3 rounded-b-lg transition ${
                      scrolled
                        ? "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                        : "text-gray-100 hover:bg-gray-800 dark:hover:bg-gray-700"
                    }`}
                  >
                    FAQs
                  </Link>
                </div>
              </div>

              <Link
                href="/contact"
                className={`transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowModal(true)}
                className={`px-6 py-2 rounded-lg font-medium transition whitespace-nowrap ${
                  scrolled
                    ? "bg-red-600 text-white hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700"
                    : "bg-white text-red-600 hover:bg-red-50"
                }`}
              >
                Buy Book
              </button>

              <ThemeToggle />

              {/* Mobile Menu Button */}
              <button
                className={`lg:hidden transition ${scrolled ? "text-gray-900 dark:text-white" : "text-white"}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <nav
              className={`lg:hidden mt-4 pb-4 space-y-3 ${
                scrolled
                  ? "bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-800"
                  : "bg-black/20 p-4 rounded-lg backdrop-blur"
              }`}
            >
              <Link
                href="/"
                className={`block transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`block transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                About
              </Link>
              <Link
                href="/author"
                className={`block transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Author Bio
              </Link>
              <Link
                href="/testimonials"
                className={`block transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Testimonials
              </Link>
              <Link
                href="/faq"
                className={`block transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                FAQs
              </Link>
              <Link
                href="/contact"
                className={`block transition font-medium ${
                  scrolled
                    ? "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Contact
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section - Below Navigation */}
      <section className="relative w-full h-screen min-h-[600px] overflow-hidden pt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/sharp.jpeg"
            alt="Against The Odds Book Cover"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50 dark:bg-black/60"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center justify-start md:justify-between">
          <div className="flex flex-col justify-center max-w-2xl">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 text-white text-balance leading-tight">
              AGAINST THE ODDS
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 text-balance font-light">
              My Journey Through Storms and Triumphs
            </p>
            <p className="text-xl sm:text-2xl text-white mb-12 font-semibold">by Dozy Mmobuosi</p>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <button
                onClick={() => setShowModal(true)}
                className="bg-white text-red-600 hover:bg-red-50 px-8 py-4 rounded-lg transition font-semibold text-lg w-fit"
              >
                Buy Now
              </button>
              */}
            </div>
          </div>

          {/* Right Side - Book Cover on Desktop */}
          
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Pricing Modal */}
      <PricingModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}
