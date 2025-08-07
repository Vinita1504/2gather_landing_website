import Link from 'next/link'
import { Sparkles, Instagram, Twitter, Youtube } from 'lucide-react'

export function Footer() {
  const companyLinks = [
    { name: 'Our Mission', href: '#' },
    { name: 'Our Vision', href: '#' },
    { name: 'Our Story', href: '#' },
    { name: 'Meet Our Team', href: '#' }
  ]

  const featureLinks = [
    { name: 'Recommendations', href: '#' },
    { name: 'Community Interaction', href: '#' },
    { name: 'Business Partner', href: '#' }
  ]

  const resourceLinks = [
    { name: 'Blog', href: '#' },
    { name: 'Case Studies', href: '#' },
    { name: 'Whitepapers', href: '#' },
    { name: 'eBooks', href: '#' }
  ]

  const legalLinks = [
    { name: 'FAQ', href: '#' },
    { name: 'Terms of Condition', href: '#' },
    { name: 'Privacy Policy', href: '#' }
  ]

  return (
    <footer className="bg-surface dark:bg-surface-dark border-t border-surface-200 dark:border-surface-dark-200 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 via-secondary-500 to-tertiary-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-2xl font-bold text-surface-foreground dark:text-surface-dark-foreground">
                2gather
              </span>
            </Link>
            <p className="text-surface-600 dark:text-surface-dark-600 mb-6 max-w-md">
              Your life, your vibe, your people. All in real life.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <Link 
                href="#" 
                className="w-10 h-10 bg-surface-100 dark:bg-surface-dark-100 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link 
                href="#" 
                className="w-10 h-10 bg-surface-100 dark:bg-surface-dark-100 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors duration-200"
              >
                <Twitter className="w-5 h-5" />
              </Link>
              <Link 
                href="#" 
                className="w-10 h-10 bg-surface-100 dark:bg-surface-dark-100 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-colors duration-200"
              >
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-dark-900 mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-surface-600 dark:text-surface-dark-600 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features Links */}
          <div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-dark-900 mb-4">
              Features
            </h3>
            <ul className="space-y-3">
              {featureLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-surface-600 dark:text-surface-dark-600 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-dark-900 mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-surface-600 dark:text-surface-dark-600 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-surface-200 dark:border-surface-dark-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-surface-500 dark:text-surface-dark-500 text-sm">
              © Copyright 2gather 2025
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center md:justify-end space-x-6">
              {legalLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-surface-500 dark:text-surface-dark-500 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200 text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}