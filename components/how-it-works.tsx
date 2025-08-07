import { Hash, RefreshCw, Calendar, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HowItWorks() {
  const features = [
    {
      icon: Hash,
      title: 'Hashtag Recommendations',
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm text-surface-600 dark:text-surface-dark-600">
              #BehindTheScenes
            </div>
            <div className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-medium inline-flex items-center space-x-2">
              <span>#ThrowbackThursday</span>
              <span className="text-xs bg-white/20 px-1 py-0.5 rounded">📅</span>
            </div>
            <div className="text-xs text-primary-500 font-medium">
              1,289 people have used this hashtag
            </div>
            <div className="text-xs text-surface-500 dark:text-surface-dark-500">
              518 people have used this hashtag
            </div>
          </div>
        </div>
      ),
      description: 'Find the perfect hashtags to enhance your social media strategy and connect with more users.'
    },
    {
      icon: RefreshCw,
      title: 'Content Recycling',
      content: (
        <div className="bg-surface-100 dark:bg-surface-dark-100 p-6 rounded-lg">
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-12 bg-surface-200 dark:bg-surface-dark-200 rounded-lg flex items-center justify-center">
              <span className="text-red-500">❤️</span>
              <span className="text-xs">999+</span>
            </div>
            <RefreshCw className="w-6 h-6 text-surface-500 dark:text-surface-dark-500" />
            <div className="w-12 h-12 bg-surface-200 dark:bg-surface-dark-200 rounded-lg" />
          </div>
        </div>
      ),
      description: 'Reuse high-impact content to maintain a consistent presence and drive continued engagement.'
    },
    {
      icon: Calendar,
      title: 'Social Media Calendar',
      content: (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-surface-500 dark:text-surface-dark-500" />
              <span className="text-sm text-surface-600 dark:text-surface-dark-600">
                Scheduled on Sep 1 at 6 PM
              </span>
            </div>
            <Button variant="ghost" size="sm">
              <Trash2 className="w-4 h-4 text-red-500" />
            </Button>
          </div>
          <div className="text-sm text-surface-700 dark:text-surface-dark-700">
            Midday meals are the best kind of t...
          </div>
          <div className="text-xs text-primary-500 font-medium">
            See more
          </div>
        </div>
      ),
      description: 'Plan your content strategy ahead of time with a clear and customizable social media calendar.'
    }
  ]

  return (
    <section className="py-16 lg:py-24 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-surface-900 dark:text-surface-dark-900 sm:text-4xl lg:text-5xl mb-4">
            How it Works?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-surface-600 dark:text-surface-dark-600">
            Explore a curated collection of engaging podcasts that spark your interest
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-surface-dark-50 p-6 rounded-2xl shadow-sm border border-surface-200 dark:border-surface-dark-200 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              {/* Icon and Title */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-dark-900">
                  {feature.title}
                </h3>
              </div>

              {/* Content Preview */}
              <div className="mb-6">
                {feature.content}
              </div>

              {/* Description */}
              <p className="text-sm text-surface-600 dark:text-surface-dark-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}