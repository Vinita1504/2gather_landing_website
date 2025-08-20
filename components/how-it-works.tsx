import { Hash, RefreshCw, Calendar, Trash2, Image as ImageIcon, Instagram, Twitter, Youtube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export function HowItWorks() {
  const features = [
    {
      icon: Hash,
      title: 'Hashtag Recommendations',
       description: 'Find the perfect hashtags to enhance your social media strategy and connect with more users.',
      image: '/assets/hashtag.png'
    },
    {
      icon: RefreshCw,
      title: 'Content Recycling',
       description: 'Reuse high-impact content to maintain a consistent presence and drive continued engagement.',
      image: '/assets/recycling.png'
    },
    {
      icon: Calendar,
      title: 'Social Media Calendar',
       description: 'Plan your content strategy ahead of time with a clear and customizable social media calendar.',
      image: '/assets/social-media.png'
    }
  ]

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold font-lufga tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl mb-4">
            How it Works?
          </h2>
          <p className="mt-6 mx-auto max-w-2xl text-xl font-helveticaNeue text-gray-500 dark:text-gray-400">
            Explore a curated collection of engaging podcasts that spark your interest
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              {/* Icon and Title */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
              </div>

              {/* Image Asset */}
              <div className="mb-6 flex justify-center h-40">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  width={200}
                  height={120}
                  className="rounded-lg object-contain  w-full h-full"
                />
              </div>

              
              {/* Description */}
              <div className='border border-border rounded-2xl p-4 bg-gray-50 dark:bg-gray-800'>
              <p className="font-medium text-sm font-helveticaNeue text-gray-600 dark:text-gray-300 leading-relaxed">
                {feature.description}
              </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}