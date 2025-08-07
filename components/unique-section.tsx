import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'

export function UniqueSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface dark:bg-surface-dark transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-surface-900 dark:text-surface-dark-900 sm:text-4xl lg:text-5xl mb-4">
            Discover What{' '}
            <span className="block">Makes Us Truly Unique</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-surface-600 dark:text-surface-dark-600">
            Experience a platform thoughtfully designed with you in mind
          </p>
        </div>

        {/* Content */}
        <div className="relative">
          <div className="flex justify-center">
            {/* Phone Mockup */}
            <div className="relative">
              {/* Phone Frame */}
              <div className="relative w-80 h-[600px] bg-black rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center px-6 pt-3 pb-2">
                    <div className="flex items-center space-x-1">
                      <div className="w-1 h-1 bg-black rounded-full"></div>
                      <div className="w-1 h-1 bg-black rounded-full"></div>
                      <div className="w-1 h-1 bg-black rounded-full"></div>
                      <div className="w-1 h-1 bg-black rounded-full"></div>
                      <span className="text-xs font-medium ml-1">📶</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs">📶</span>
                      <span className="text-xs">📶</span>
                      <span className="text-xs">🔋</span>
                    </div>
                  </div>

                  {/* App Content */}
                  <div className="px-4 space-y-4">
                    {/* Location Header */}
                    <div className="flex items-center space-x-2 bg-primary-100 p-3 rounded-lg">
                      <div className="w-6 h-6 bg-primary-500 rounded flex items-center justify-center">
                        <span className="text-white text-xs">📍</span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-primary-700">Major Arterial Road</div>
                        <div className="text-xs text-primary-600">9th Newtown, West Bengal...</div>
                      </div>
                      <div className="ml-auto flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">🌙</span>
                        </div>
                        <div className="w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">🔔</span>
                        </div>
                      </div>
                    </div>

                    {/* Search Bar */}
                    <div className="relative">
                      <div className="bg-gray-100 rounded-full p-3 flex items-center space-x-3">
                        <span className="text-gray-500">🔍</span>
                        <span className="text-gray-500 text-sm">Discover new activities</span>
                        <div className="ml-auto">
                          <span className="text-gray-500">⚙️</span>
                        </div>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="text-sm font-medium text-gray-800">All category</div>

                    {/* Category Icons */}
                    <div className="grid grid-cols-4 gap-3">
                      <div className="bg-blue-100 p-3 rounded-lg text-center">
                        <div className="text-blue-500 text-lg mb-1">🎵</div>
                      </div>
                      <div className="bg-green-100 p-3 rounded-lg text-center">
                        <div className="text-green-500 text-lg mb-1">🏃</div>
                      </div>
                      <div className="bg-pink-100 p-3 rounded-lg text-center">
                        <div className="text-pink-500 text-lg mb-1">❤️</div>
                      </div>
                      <div className="bg-orange-100 p-3 rounded-lg text-center">
                        <div className="text-orange-500 text-lg mb-1">🍕</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Curated Content Badge */}
              <div className="absolute -right-8 top-1/2 transform -translate-y-1/2">
                <div className="bg-secondary-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Curated Content</span>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -left-16 top-20 w-24 h-24 bg-primary-100 dark:bg-primary-900/20 rounded-full opacity-60" />
              <div className="absolute -right-12 bottom-20 w-16 h-16 bg-tertiary-100 dark:bg-tertiary-900/20 rounded-full opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}