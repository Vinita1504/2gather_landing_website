'use client'

import { Button } from '@/components/ui/button'
import { Sparkles } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative bg-surface dark:bg-surface-dark overflow-hidden transition-colors duration-300">
      
      <div className="relative mx-auto max-w-7xl px-4 pt-6 ">
        <div className="mx-auto max-w-4xl text-center">
          {/* Small tagline */}
          <div className="mb-8 inline-flex  border border-border rounded-full px-4 py-1 items-center space-x-2 text-surface-600 dark:text-surface-dark-600">
            <Sparkles className="w-4 h-4 text-secondary-500" />
            <span className="text-sm ">Where Vibes Belong</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl font-semibold font-lufga tracking-tight text-tertiary dark:text-surface-dark-900 sm:text-5xl lg:text-7xl">
            <span className="block pb-3">Your life, your vibe,</span>
            <span className="block">your people. All in real life.</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-3xl  font-helveticaNeue  text-lg text-gray dark:text-surface-dark-600 leading-relaxed">
          Explore a diverse range of podcasts, from insightful interviews to captivating stories.
          Dive deep into the topics that matter, discover perspectives, and fuel your curiosity
          </p>

          {/* CTA Button */}
          {/* <div className="mt-8 cursor-pointer"> */}
            <Button 
              size="lg"
              className=" mt-8  bg-primary-500 font-helveticaNeue font-medium hover:bg-tertiary cursor-pointer text-white px-8 py-7 rounded-full text-lg transition-all duration-200  hover:scale-105 shadow-lg shadow-primary-500/25"
            >
              Download App
            </Button>
          {/* </div> */}
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="relative lg:-mt-[80px]">
        <div className="mx-auto max-w-full ">
          <div className="relative w-full aspect-video overflow-hidden ">
              <Image
                src="/assets/hero-image.png"
                alt="Diverse group of people enjoying life together"
                fill
                className="object-cover"
                priority
              />
          </div>
        </div>
      </div>
    </section>
  )
}