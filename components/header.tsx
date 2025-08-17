'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SimpleThemeToggle } from '@/components/simple-theme-toggle'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import { useTheme } from 'next-themes'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme } = useTheme()

  const navigation = [
    { name: 'Home', href: '#', current: true },
    { name: 'About us', href: '#' },
    { name: 'For Business', href: '#' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full  ">
      
      <nav className="relative mx-auto max-w-7xl px-4  lg:px-8  py-4" aria-label="Top">
        {/* Glassmorphism header container */}
        <div className="relative w-full  backdrop-blur-xl  rounded-full px-4 py-6 ">
          {/* Subtle inner gradient for depth */}
          <div className="absolute inset-0  rounded-full " />
          
          <div className="relative flex w-full items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative">
                  <Image
                    src={theme === 'dark' ?"/logo/light-logo.png":"/logo/dark-logo.png"}
                    alt="2gather Logo"
                    width={150}
                    height={10}
                  />
                </div>
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-10">
              {navigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-base font-medium transition-colors duration-200 ${
                    link.current
                      ? 'text-primary font-semibold relative'
                      : 'text-foreground hover:text-primary'
                  }`}
                >
                  {link.name}
                  {link.current && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex lg:items-center lg:space-x-4">
              <SimpleThemeToggle />
              <Button 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-full font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                Download App
              </Button>
              <Button 
                variant="outline"
                className="bg-background hover:bg-accent text-foreground border-border px-6 py-2.5 rounded-full font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                Contact us
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <SimpleThemeToggle />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-foreground"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4">
            <div className="bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl p-4 space-y-2">
              {navigation.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200 ${
                    link.current
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-primary hover:bg-accent/50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="space-y-2 pt-2">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium">
                  Download App
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full bg-background hover:bg-accent text-foreground border-border rounded-full font-medium"
                >
                  Contact us
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}