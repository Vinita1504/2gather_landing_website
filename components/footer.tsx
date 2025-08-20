import Link from 'next/link'
import { Sparkles, Instagram, Twitter, Youtube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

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
    <footer className="bg-tertiary sm:h-[90vh] text-white sm:pt-[16%] pt-[30%]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Image src="/logo/white-logo.png" alt="2gather" width={150} height={100} />
            </Link>
            <p className="text-white font-helveticaNeue mb-6 max-w-md">
              Your life, your vibe, your people. All in real life.
            </p>
            
            {/* Download App Button */}
            <Button 
              className="bg-surface-100 hover:bg-primary-600 text-primary px-6 py-3 rounded-full font-medium mb-6 transition-colors duration-200"
            >
              Download App
            </Button>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Features
            </h3>
            <ul className="space-y-3">
              {featureLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* Social Links */}
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-300 mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <Link 
                  href="#" 
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <Instagram className="w-4 h-4" />
                </Link>
                <Link 
                  href="#" 
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <Twitter className="w-4 h-4" />
                </Link>
                <Link 
                  href="#" 
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <Youtube className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-surface-100">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-surface-100 text-sm">
              © Copyright 2gather 2025
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center md:justify-end space-x-6">
              {legalLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-surface-100 hover:text-secondary transition-colors duration-200 text-sm"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                href="#"
                className="text-surface-100 hover:text-secondary transition-colors duration-200 text-sm"
              >
                Changelog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}