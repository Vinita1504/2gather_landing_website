'use client'

import { Button } from '@/components/ui/button'
import { Sparkles } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative bg-surface dark:bg-surface-dark overflow-hidden transition-colors duration-300">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-primary-100 dark:bg-primary-500/20 rounded-full opacity-50 animate-float" />
        <div className="absolute top-20 -left-40 w-60 h-60 bg-secondary-100 dark:bg-secondary-500/20 rounded-full opacity-50" />
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gray-200 dark:bg-gray-500/20 rounded-full opacity-50 animate-float" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          {/* Small tagline */}
          <div className="mb-8 inline-flex items-center space-x-2 text-surface-600 dark:text-surface-dark-600">
            <Sparkles className="w-4 h-4 text-secondary-500" />
            <span className="text-sm font-medium">Where Vibes Belong</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl font-bold tracking-tight text-surface-900 dark:text-surface-dark-900 sm:text-5xl lg:text-6xl">
            <span className="block">Your life, your vibe,</span>
            <span className="block">your people. All in</span>
            <span className="block text-primary-500">real life.</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-lg text-surface-600 dark:text-surface-dark-600 leading-relaxed">
            Explore a diverse range of podcasts, from insightful interviews to captivating stories.
            Dive deep into the topics that matter, discover perspectives, and fuel your curiosity
          </p>

          {/* CTA Button */}
          <div className="mt-10">
            <Button 
              size="lg"
              className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
            >
              Download App
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Colorful Background Sections */}
            <div className="flex h-64 sm:h-80 lg:h-96 overflow-hidden rounded-t-3xl">
              {/* Person 1 - Cornflower Blue */}
              <div className="relative flex-1 bg-primary-500 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600" />
                <img
                  src="https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Happy person"
                  className="relative w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 w-16 h-16 border-4 border-secondary-400 rounded-full opacity-80" />
              </div>

              {/* Person 2 - Electric Orange */}
              <div className="relative flex-1 bg-secondary-500 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary-400 to-secondary-600" />
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Happy person"
                  className="relative w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 w-20 h-20 border-4 border-primary-400 rounded-full opacity-80" />
              </div>

              {/* Person 3 - Midnight Blue */}
              <div className="relative flex-1 bg-tertiary-500 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-tertiary-400 to-tertiary-600" />
                <img
                  src="https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Happy person"
                  className="relative w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 w-14 h-14 border-4 border-secondary-400 rounded-full opacity-80" />
              </div>

              {/* Person 4 - Gray gradient */}
              <div className="relative flex-1 bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Happy person"
                  className="relative w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 w-12 h-12 border-4 border-primary-400 rounded-full opacity-80" />
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -bottom-8 left-8 w-16 h-16 bg-primary-500 rounded-full opacity-60 animate-float" />
            <div className="absolute -bottom-12 right-8 w-20 h-20 bg-gray-500 rounded-full opacity-60" />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-secondary-500 rounded-full opacity-60 animate-float" />
          </div>
        </div>
      </div>
    </section>
  )
}