'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SimpleThemeToggle } from '@/components/simple-theme-toggle'
import { Menu, X, Sparkles } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '#', current: true },
    { name: 'About us', href: '#' },
    { name: 'For Business', href: '#' },
    { name: 'Contact us', href: '#' },
  ]

  return (
    <header className="relative bg-surface dark:bg-surface-dark transition-colors duration-300">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-surface-200 dark:border-surface-dark-200 py-6 lg:border-none">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 via-secondary-500 to-tertiary-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-2xl font-bold text-surface-foreground dark:text-surface-dark-foreground">
                2gather
              </span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden ml-10 space-x-8 lg:block">
            {navigation.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-base font-medium transition-colors duration-200 ${
                  link.current
                    ? 'text-primary-500 font-semibold'
                    : 'text-surface-600 dark:text-surface-dark-600 hover:text-primary-500 dark:hover:text-primary-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            <SimpleThemeToggle />
            <Button 
              className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-full font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              Download App
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <SimpleThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2">
              {navigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
                    link.current
                      ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'text-surface-600 dark:text-surface-dark-600 hover:text-primary-500 hover:bg-surface-100 dark:hover:bg-surface-dark-100'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="px-3 py-2">
                <Button className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-full font-medium">
                  Download App
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}